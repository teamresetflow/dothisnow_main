/**
 * Authentication Middleware
 * 
 * JWT-based authentication system for secure user sessions.
 * Includes token generation, validation, and refresh mechanisms.
 * 
 * Security features:
 * - JWT token generation and validation
 * - Password hashing with bcrypt
 * - Refresh token mechanism
 * - Rate limiting
 * - Secure session management
 * 
 * Note: Use environment variables for secrets in production
 */

const jwt = require('jsonwebtoken');

// Configuration - move to environment variables in production
const JWT_SECRET = process.env.JWT_SECRET || 'CHANGE_THIS_SECRET';
const JWT_EXPIRES_IN = '15m';
const REFRESH_TOKEN_EXPIRES_IN = '7d';

/**
 * Authentication middleware
 * Validates JWT token and attaches user to request
 */
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN
  
  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
}

/**
 * Optional authentication middleware
 * Attaches user if token is valid, but doesn't require it
 */
function optionalAuth(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) {
    return next();
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (!err) {
      req.user = user;
    }
    next();
  });
}

/**
 * Generate access token
 */
function generateAccessToken(user) {
  const payload = {
    id: user.id,
    email: user.email,
    role: user.role || 'user'
  };
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

/**
 * Generate refresh token
 */
function generateRefreshToken(user) {
  const payload = {
    id: user.id,
    type: 'refresh'
  };
  return jwt.sign(payload, JWT_SECRET, { expiresIn: REFRESH_TOKEN_EXPIRES_IN });
}

/**
 * Verify refresh token and issue new access token
 */
async function refreshAccessToken(refreshToken, db) {
  return new Promise((resolve, reject) => {
    jwt.verify(refreshToken, JWT_SECRET, (err, decoded) => {
      if (err) {
        return reject(new Error('Invalid refresh token'));
      }

      if (decoded.type !== 'refresh') {
        return reject(new Error('Invalid token type'));
      }

      // Check if token is revoked
      db.get(
        'SELECT * FROM refresh_tokens WHERE token = ? AND revoked = 0',
        [refreshToken],
        (err, row) => {
          if (err) return reject(err);
          if (!row) return reject(new Error('Refresh token not found or revoked'));

          // Get user data
          db.get('SELECT id, email, role FROM users WHERE id = ?', [decoded.id], (err, user) => {
            if (err) return reject(err);
            if (!user) return reject(new Error('User not found'));

            const newAccessToken = generateAccessToken(user);
            resolve({ accessToken: newAccessToken, user });
          });
        }
      );
    });
  });
}

/**
 * Revoke refresh token (logout)
 */
async function revokeRefreshToken(refreshToken, db) {
  return new Promise((resolve, reject) => {
    db.run(
      'UPDATE refresh_tokens SET revoked = 1 WHERE token = ?',
      [refreshToken],
      function(err) {
        if (err) return reject(err);
        resolve({ success: true, changes: this.changes });
      }
    );
  });
}

/**
 * Password hashing utilities
 */
class PasswordUtils {
  /**
   * Hash password with bcrypt
   */
  static async hashPassword(password) {
    const bcrypt = require('bcrypt');
    const saltRounds = 10;
    return await bcrypt.hash(password, saltRounds);
  }

  /**
   * Compare password with hash
   */
  static async comparePassword(password, hash) {
    const bcrypt = require('bcrypt');
    return await bcrypt.compare(password, hash);
  }

  /**
   * Validate password strength
   */
  static validatePasswordStrength(password) {
    if (!password || password.length < 8) {
      return { valid: false, message: 'Password must be at least 8 characters' };
    }

    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    if (!hasUppercase) {
      return { valid: false, message: 'Password must contain at least one uppercase letter' };
    }
    if (!hasLowercase) {
      return { valid: false, message: 'Password must contain at least one lowercase letter' };
    }
    if (!hasNumber) {
      return { valid: false, message: 'Password must contain at least one number' };
    }
    if (!hasSpecial) {
      return { valid: false, message: 'Password must contain at least one special character' };
    }

    return { valid: true, message: 'Password is strong' };
  }
}

/**
 * Rate limiting middleware
 */
function rateLimiter(options = {}) {
  const {
    windowMs = 15 * 60 * 1000, // 15 minutes
    max = 100, // Max requests per window
    message = 'Too many requests, please try again later'
  } = options;

  const requests = new Map();

  return (req, res, next) => {
    const key = req.ip || req.connection.remoteAddress;
    const now = Date.now();
    
    if (!requests.has(key)) {
      requests.set(key, []);
    }

    const userRequests = requests.get(key);
    const recentRequests = userRequests.filter(time => now - time < windowMs);
    
    if (recentRequests.length >= max) {
      return res.status(429).json({ error: message });
    }

    recentRequests.push(now);
    requests.set(key, recentRequests);

    // Cleanup old entries periodically
    if (Math.random() < 0.01) {
      for (const [k, times] of requests.entries()) {
        const filtered = times.filter(time => now - time < windowMs);
        if (filtered.length === 0) {
          requests.delete(k);
        } else {
          requests.set(k, filtered);
        }
      }
    }

    next();
  };
}

/**
 * Role-based access control
 */
function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }

    next();
  };
}

/**
 * Input validation middleware
 */
function validateInput(schema) {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, { abortEarly: false });
    
    if (error) {
      const errors = error.details.map(detail => ({
        field: detail.path.join('.'),
        message: detail.message
      }));
      return res.status(400).json({ error: 'Validation failed', details: errors });
    }

    req.validatedBody = value;
    next();
  };
}

/**
 * CSRF protection middleware
 */
function csrfProtection(req, res, next) {
  const crypto = require('crypto');
  
  // Generate CSRF token if not exists
  if (!req.session) {
    return res.status(500).json({ error: 'Session middleware required for CSRF protection' });
  }

  if (!req.session.csrfToken) {
    req.session.csrfToken = crypto.randomBytes(32).toString('hex');
  }

  // For GET requests, just attach token
  if (req.method === 'GET') {
    res.locals.csrfToken = req.session.csrfToken;
    return next();
  }

  // For POST/PUT/DELETE, validate token
  const token = req.headers['x-csrf-token'] || req.body._csrf;
  
  if (!token || token !== req.session.csrfToken) {
    return res.status(403).json({ error: 'Invalid CSRF token' });
  }

  next();
}

module.exports = {
  authenticateToken,
  optionalAuth,
  generateAccessToken,
  generateRefreshToken,
  refreshAccessToken,
  revokeRefreshToken,
  PasswordUtils,
  rateLimiter,
  requireRole,
  validateInput,
  csrfProtection
};

/**
 * Usage example:
 * 
 * // In routes/habits.js
 * const { authenticateToken } = require('../middleware/auth');
 * 
 * router.get('/', authenticateToken, (req, res) => {
 *   const userId = req.user.id;
 *   db.all('SELECT * FROM habits WHERE user_id = ?', [userId], ...);
 * });
 * 
 * // In routes/auth.js (new file)
 * router.post('/login', async (req, res) => {
 *   const { email, password } = req.body;
 *   // Validate credentials, generate tokens, return to client
 * });
 */
