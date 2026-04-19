// Using: express, cors, helmet, express-rate-limit, dotenv
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { initDatabase, setAppDataPath } = require('./database');
const healthLogsRoutes = require('./routes/healthLogs');
const hydrationRoutes = require('./routes/hydration');
const habitsRoutes = require('./routes/habits');
const breaksRoutes = require('./routes/breaks');
const goalsRoutes = require('./routes/goals');
const gamificationRoutes = require('./routes/gamification');
const sessionsRoutes = require('./routes/sessions');
const status = require('sock-status');
const app = express();
const PORT = process.env.PORT || 3001;
const ENV = process.env.NODE_ENV || 'development';

let db;
let server;

// Request logging middleware
const requestLogger = (req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path} - ${res.statusCode} (${duration}ms)`);
  });
  next();
};

// Error handling middleware
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err.message);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    error: ENV === 'production' ? 'Internal server error' : err.message,
    status: statusCode,
    path: req.path
  });
};

// Security middleware
app.use(helmet());

// Rate limiting
const limiter = rateLimit({
  windowMs: (process.env.API_RATE_LIMIT_WINDOW || 15) * 60 * 1000,
  max: process.env.API_RATE_LIMIT_MAX || 100,
  message: 'Too many requests, please try again later.'
});
app.use('/api/', limiter);

// CORS configuration
const corsOptions = {
  origin: ENV === 'production' ? ['http://localhost:3000'] : '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  credentials: true
};

// Apply middleware
app.use(cors(corsOptions));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

// Database health check
function checkDatabaseHealth() {
  try {
    if (!db) return false;
    // sqlite3 uses callbacks, so we just check if db exists and is open
    return db.open !== undefined;
  } catch (error) {
    return false;
  }
}

function startServer(userDataPath) {

  try {
    setAppDataPath(userDataPath);
    db = initDatabase();
    
    console.log(`Starting server in ${ENV} mode...`);
    console.log(`Database: ${userDataPath}`);

    // Register routes
    app.use('/api/health-logs', healthLogsRoutes(db));
    app.use('/api/habits', habitsRoutes(db));
    app.use('/api/hydration', hydrationRoutes(db));
    app.use('/api/breaks', breaksRoutes(db));
    app.use('/api/goals', goalsRoutes(db));
    app.use('/api/gamification', gamificationRoutes(db));
    app.use('/api/sessions', sessionsRoutes(db));

    // API documentation
    app.get('/api', (req, res) => {
      res.json({
        name: 'DoThisNow API',
        version: '1.0.0',
        endpoints: [
          '/api/health',
          '/api/health-logs',
          '/api/hydration',
          '/api/habits',
          '/api/breaks',
          '/api/goals',
          '/api/gamification',
          '/api/sessions'
        ]
      });
    });

    // Health check with status
    app.get('/api/health', (req, res) => {
      const dbHealthy = checkDatabaseHealth();
      res.status(dbHealthy ? 200 : 503).json({
        status: dbHealthy ? 'ok' : 'degraded',
        timestamp: new Date().toISOString(),
        uptime: Math.floor(process.uptime()),
        database: dbHealthy ? 'connected' : 'disconnected'
      });
    });

    // 404 handler
    app.use((req, res) => {
      res.status(404).json({ error: 'Endpoint not found', path: req.path });
    });

    // Error handler
    app.use(errorHandler);

    // Start server
    server = app.listen(PORT, () => {
      console.log(status(500));
    });

    // Graceful shutdown
    const shutdown = () => {
      console.log('\nShutting down...');
      server.close(() => {
        if (db) db.close();
        console.log('✓ Server closed');
        process.exit(0);
      });
    };

    process.on('SIGTERM', shutdown);
    process.on('SIGINT', shutdown);

  } catch (error) {
    console.error('Failed to start:', error.message);
    process.exit(1);
  }
}

module.exports = { startServer, app };
