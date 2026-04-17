const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

let db;
let appDataPath;

function setAppDataPath(userDataPath) {
  appDataPath = userDataPath;
}

function initDatabase() {
  // Ensure directory exists
  if (!fs.existsSync(appDataPath)) {
    fs.mkdirSync(appDataPath, { recursive: true });
  }
  
  const dbPath = path.join(appDataPath, 'dothisnow.db');
  db = new sqlite3.Database(dbPath);

  db.serialize(() => {
    // Users table
    db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT UNIQUE,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Health logs
    db.run(`CREATE TABLE IF NOT EXISTS health_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER DEFAULT 1,
      date DATE,
      sitting_minutes INTEGER DEFAULT 0,
      movement_minutes INTEGER DEFAULT 0,
      screen_time_minutes INTEGER DEFAULT 0,
      posture_score INTEGER DEFAULT 0,
      mood_score INTEGER DEFAULT 0,
      energy_level INTEGER DEFAULT 0,
      stress_level INTEGER DEFAULT 0,
      sleep_quality INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )`);

    // Hydration tracking
    db.run(`CREATE TABLE IF NOT EXISTS hydration (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER DEFAULT 1,
      date DATE,
      cups INTEGER DEFAULT 0,
      target INTEGER DEFAULT 8,
      timestamps TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )`);

    // Breaks tracking
    db.run(`CREATE TABLE IF NOT EXISTS breaks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER DEFAULT 1,
      date DATE,
      type TEXT,
      duration INTEGER,
      completed BOOLEAN DEFAULT 1,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )`);

    // Habits
    db.run(`CREATE TABLE IF NOT EXISTS habits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER DEFAULT 1,
      name TEXT NOT NULL,
      description TEXT,
      frequency TEXT,
      target_count INTEGER,
      icon TEXT,
      color TEXT,
      active BOOLEAN DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )`);

    // Habit completions
    db.run(`CREATE TABLE IF NOT EXISTS habit_completions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      habit_id INTEGER,
      date DATE,
      completed BOOLEAN DEFAULT 1,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (habit_id) REFERENCES habits(id)
    )`);

    // Goals
    db.run(`CREATE TABLE IF NOT EXISTS goals (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER DEFAULT 1,
      title TEXT NOT NULL,
      description TEXT,
      category TEXT,
      target_value INTEGER,
      current_value INTEGER DEFAULT 0,
      unit TEXT,
      deadline DATE,
      status TEXT DEFAULT 'active',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )`);

    // Gamification
    db.run(`CREATE TABLE IF NOT EXISTS user_stats (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER DEFAULT 1,
      level INTEGER DEFAULT 1,
      xp INTEGER DEFAULT 0,
      total_xp INTEGER DEFAULT 0,
      streak_days INTEGER DEFAULT 0,
      achievements TEXT,
      badges TEXT,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )`);

    // Sessions (focus/work sessions)
    db.run(`CREATE TABLE IF NOT EXISTS sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER DEFAULT 1,
      type TEXT,
      duration INTEGER,
      start_time DATETIME,
      end_time DATETIME,
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )`);

    console.log('Database initialized successfully');
  });

  return db;
}

function getDatabase() {
  if (!db) {
    throw new Error('Database not initialized');
  }
  return db;
}

module.exports = { initDatabase, getDatabase, setAppDataPath };
