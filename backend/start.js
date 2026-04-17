const path = require('path');
const { startServer } = require('./server');

// Use test-data directory for development
const userDataPath = path.join(__dirname, '..', 'test-data');

console.log('Starting backend server...');
console.log('Database location:', userDataPath);

startServer(userDataPath);
