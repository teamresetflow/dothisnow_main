const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '..', 'test-data', 'dothisnow.db');
const db = new sqlite3.Database(dbPath);

console.log('📊 Database Status Check\n');

db.serialize(() => {
  // Check habits
  db.all('SELECT * FROM habits', [], (err, rows) => {
    if (err) {
      console.error('Error reading habits:', err);
    } else {
      console.log(`✅ Habits: ${rows.length} records`);
      if (rows.length > 0) {
        console.log('   Latest habits:');
        rows.slice(0, 3).forEach(h => {
          console.log(`   - ${h.name} (ID: ${h.id}, Active: ${h.active})`);
        });
      }
    }
  });

  // Check health logs
  db.all('SELECT * FROM health_logs', [], (err, rows) => {
    if (err) {
      console.error('Error reading health_logs:', err);
    } else {
      console.log(`\n✅ Health Logs: ${rows.length} records`);
      if (rows.length > 0) {
        console.log('   Latest logs:');
        rows.slice(0, 3).forEach(h => {
          console.log(`   - Date: ${h.date}, Mood: ${h.mood_score}, Energy: ${h.energy_level}`);
        });
      }
    }
  });

  // Check hydration
  db.all('SELECT * FROM hydration', [], (err, rows) => {
    if (err) {
      console.error('Error reading hydration:', err);
    } else {
      console.log(`\n✅ Hydration: ${rows.length} records`);
      if (rows.length > 0) {
        console.log('   Latest entries:');
        rows.slice(0, 3).forEach(h => {
          console.log(`   - Date: ${h.date}, Cups: ${h.cups}/${h.target}`);
        });
      }
    }
  });

  // Check goals
  db.all('SELECT * FROM goals', [], (err, rows) => {
    if (err) {
      console.error('Error reading goals:', err);
    } else {
      console.log(`\n✅ Goals: ${rows.length} records`);
    }
  });

  // Check sessions
  db.all('SELECT * FROM sessions', [], (err, rows) => {
    if (err) {
      console.error('Error reading sessions:', err);
    } else {
      console.log(`\n✅ Sessions: ${rows.length} records`);
    }
  });

  // Check breaks
  db.all('SELECT * FROM breaks', [], (err, rows) => {
    if (err) {
      console.error('Error reading breaks:', err);
    } else {
      console.log(`\n✅ Breaks: ${rows.length} records`);
      setTimeout(() => {
        db.close();
        console.log('\n✅ Database check complete!');
      }, 100);
    }
  });
});
