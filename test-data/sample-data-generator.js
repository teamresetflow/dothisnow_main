#!/usr/bin/env node

const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const DB_PATH = path.join(__dirname, 'dothisnow.db');

console.log('🎲 Generating sample data for DoThisNow...\n');

// Ensure test-data directory exists
if (!fs.existsSync(__dirname)) {
  fs.mkdirSync(__dirname, { recursive: true });
}

const db = new sqlite3.Database(DB_PATH);

// Helper: Random number between min and max
function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Helper: Random choice from array
function choice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Helper: Get date N days ago
function daysAgo(days) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString().split('T')[0];
}

// Helper: Random boolean with probability
function randomBool(probability = 0.5) {
  return Math.random() < probability;
}

function generateHealthLogs() {
  console.log('Generating health logs (90 days)...');
  
  const stmt = db.prepare(`
    INSERT INTO health_logs (
      user_id, date, sitting_minutes, movement_minutes, screen_time_minutes,
      posture_score, mood_score, energy_level, stress_level, sleep_quality
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  
  for (let i = 0; i < 90; i++) {
    const date = daysAgo(i);
    const isWeekend = new Date(date).getDay() % 6 === 0;
    
    // Weekends have different patterns
    const sittingMinutes = isWeekend ? random(120, 300) : random(300, 480);
    const movementMinutes = isWeekend ? random(60, 120) : random(20, 60);
    const screenTimeMinutes = isWeekend ? random(180, 360) : random(360, 540);
    const postureScore = random(60, 95);
    const moodScore = random(4, 9);
    const energyLevel = random(4, 9);
    const stressLevel = isWeekend ? random(2, 5) : random(4, 8);
    const sleepQuality = random(50, 90);
    
    stmt.run(1, date, sittingMinutes, movementMinutes, screenTimeMinutes,
             postureScore, moodScore, energyLevel, stressLevel, sleepQuality);
  }
  
  stmt.finalize();
  console.log('✓ Health logs generated');
}

function generateHydration() {
  console.log('Generating hydration data (90 days)...');
  
  const stmt = db.prepare(`
    INSERT INTO hydration (user_id, date, cups, target, timestamps)
    VALUES (?, ?, ?, ?, ?)
  `);
  
  for (let i = 0; i < 90; i++) {
    const date = daysAgo(i);
    const target = 8;
    const cups = random(4, 10);
    
    // Generate realistic timestamps throughout the day
    const timestamps = [];
    for (let j = 0; j < cups; j++) {
      const hour = random(7, 21);
      const minute = random(0, 59);
      timestamps.push(`${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`);
    }
    
    stmt.run(1, date, cups, target, JSON.stringify(timestamps.sort()));
  }
  
  stmt.finalize();
  console.log('✓ Hydration data generated');
}

function generateHabits() {
  console.log('Generating habits...');
  
  const habits = [
    { name: 'Morning Stretch', description: 'Start day with stretching', frequency: 'daily', target: 1, icon: '🧘', color: '#8B7BFF' },
    { name: 'Drink Water', description: 'Stay hydrated', frequency: 'daily', target: 8, icon: '💧', color: '#42D5FF' },
    { name: 'Eye Rest', description: '20-20-20 rule', frequency: 'daily', target: 6, icon: '👁️', color: '#4ADE80' },
    { name: 'Posture Check', description: 'Check sitting posture', frequency: 'daily', target: 8, icon: '🪑', color: '#FB923C' },
    { name: 'Stand Up', description: 'Stand and move', frequency: 'daily', target: 10, icon: '🚶', color: '#F87171' },
    { name: 'Deep Breathing', description: 'Breathing exercises', frequency: 'daily', target: 3, icon: '🌬️', color: '#A78BFA' }
  ];
  
  const habitStmt = db.prepare(`
    INSERT INTO habits (user_id, name, description, frequency, target_count, icon, color)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  
  const habitIds = [];
  habits.forEach(habit => {
    habitStmt.run(1, habit.name, habit.description, habit.frequency, 
                  habit.target, habit.icon, habit.color, function() {
      habitIds.push(this.lastID);
    });
  });
  
  habitStmt.finalize(() => {
    // Generate completions for each habit
    const completionStmt = db.prepare(`
      INSERT INTO habit_completions (habit_id, date, completed)
      VALUES (?, ?, ?)
    `);
    
    habitIds.forEach(habitId => {
      for (let i = 0; i < 90; i++) {
        const date = daysAgo(i);
        // 70-85% completion rate with some variation
        const completed = randomBool(0.75);
        
        if (completed) {
          completionStmt.run(habitId, date, 1);
        }
      }
    });
    
    completionStmt.finalize();
    console.log('✓ Habits and completions generated');
  });
}

function generateBreaks() {
  console.log('Generating break records (90 days)...');
  
  const breakTypes = ['stretch', 'walk', 'eye-rest', 'breathing', 'posture'];
  const stmt = db.prepare(`
    INSERT INTO breaks (user_id, date, type, duration, completed, timestamp)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  
  for (let i = 0; i < 90; i++) {
    const date = daysAgo(i);
    const numBreaks = random(5, 12);
    
    for (let j = 0; j < numBreaks; j++) {
      const type = choice(breakTypes);
      const duration = type === 'walk' ? random(5, 15) : random(2, 5);
      const completed = randomBool(0.8);
      const hour = random(8, 18);
      const minute = random(0, 59);
      const timestamp = `${date} ${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}:00`;
      
      stmt.run(1, date, type, duration, completed ? 1 : 0, timestamp);
    }
  }
  
  stmt.finalize();
  console.log('✓ Break records generated');
}

function generateGoals() {
  console.log('Generating goals...');
  
  const goals = [
    {
      title: 'Improve Posture Score',
      description: 'Maintain 90+ posture score for 30 days',
      category: 'health',
      target: 30,
      current: 18,
      unit: 'days',
      deadline: daysAgo(-30),
      status: 'active'
    },
    {
      title: 'Daily Hydration Goal',
      description: 'Drink 8 cups of water every day',
      category: 'health',
      target: 60,
      current: 45,
      unit: 'days',
      deadline: daysAgo(-15),
      status: 'active'
    },
    {
      title: 'Reduce Screen Time',
      description: 'Keep screen time under 6 hours',
      category: 'wellness',
      target: 30,
      current: 22,
      unit: 'days',
      deadline: daysAgo(-8),
      status: 'active'
    },
    {
      title: 'Morning Exercise Streak',
      description: 'Exercise every morning for 21 days',
      category: 'fitness',
      target: 21,
      current: 21,
      unit: 'days',
      deadline: daysAgo(5),
      status: 'completed'
    }
  ];
  
  const stmt = db.prepare(`
    INSERT INTO goals (user_id, title, description, category, target_value, 
                       current_value, unit, deadline, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  
  goals.forEach(goal => {
    stmt.run(1, goal.title, goal.description, goal.category, goal.target,
             goal.current, goal.unit, goal.deadline, goal.status);
  });
  
  stmt.finalize();
  console.log('✓ Goals generated');
}

function generateGamification() {
  console.log('Generating gamification data...');
  
  const achievements = [
    'first_habit',
    'week_streak',
    'hydration_master',
    'posture_pro',
    'break_champion'
  ];
  
  const badges = [
    'early_bird',
    'consistency_king',
    'wellness_warrior'
  ];
  
  db.run(`
    INSERT INTO user_stats (user_id, level, xp, total_xp, streak_days, achievements, badges)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `, [1, 7, 450, 3450, 12, JSON.stringify(achievements), JSON.stringify(badges)]);
  
  console.log('✓ Gamification data generated');
}

function generateSessions() {
  console.log('Generating focus sessions (90 days)...');
  
  const sessionTypes = ['focus', 'deep-work', 'pomodoro', 'break'];
  const stmt = db.prepare(`
    INSERT INTO sessions (user_id, type, duration, start_time, end_time, notes)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  
  for (let i = 0; i < 90; i++) {
    const date = daysAgo(i);
    const numSessions = random(3, 8);
    
    for (let j = 0; j < numSessions; j++) {
      const type = choice(sessionTypes);
      const duration = type === 'break' ? random(5, 15) : random(25, 90);
      const startHour = random(8, 17);
      const startTime = `${date} ${startHour.toString().padStart(2, '0')}:00:00`;
      const endTime = `${date} ${(startHour + Math.floor(duration / 60)).toString().padStart(2, '0')}:${(duration % 60).toString().padStart(2, '0')}:00`;
      const notes = type === 'focus' ? 'Productive session' : '';
      
      stmt.run(1, type, duration, startTime, endTime, notes);
    }
  }
  
  stmt.finalize();
  console.log('✓ Focus sessions generated');
}

// Initialize database and generate data
db.serialize(() => {
  // First, ensure tables exist (they should from database.js, but just in case)
  console.log('Checking database schema...');
  
  // Clear existing data
  console.log('\nClearing existing data...');
  db.run('DELETE FROM health_logs WHERE user_id = 1');
  db.run('DELETE FROM hydration WHERE user_id = 1');
  db.run('DELETE FROM habit_completions');
  db.run('DELETE FROM habits WHERE user_id = 1');
  db.run('DELETE FROM breaks WHERE user_id = 1');
  db.run('DELETE FROM goals WHERE user_id = 1');
  db.run('DELETE FROM user_stats WHERE user_id = 1');
  db.run('DELETE FROM sessions WHERE user_id = 1');
  
  console.log('✓ Existing data cleared\n');
  
  // Generate new data
  generateHealthLogs();
  generateHydration();
  generateHabits();
  generateBreaks();
  generateGoals();
  generateGamification();
  generateSessions();
  
  console.log('\n✅ Sample data generation complete!');
  console.log(`📁 Database location: ${DB_PATH}`);
  console.log('\nYou can now start the application with: npm run electron:dev\n');
});

db.close();
