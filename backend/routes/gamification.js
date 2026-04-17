const express = require('express');
const router = express.Router();

module.exports = (db) => {
  // Get user stats
  router.get('/stats', (req, res) => {
    db.get(
      'SELECT * FROM user_stats WHERE user_id = 1',
      (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        if (row) {
          if (row.achievements) row.achievements = JSON.parse(row.achievements);
          if (row.badges) row.badges = JSON.parse(row.badges);
        }
        res.json(row || { level: 1, xp: 0, total_xp: 0, streak_days: 0, achievements: [], badges: [] });
      }
    );
  });

  // Add XP
  router.post('/xp', (req, res) => {
    const { amount, reason } = req.body;

    db.get('SELECT * FROM user_stats WHERE user_id = 1', (err, row) => {
      if (err) return res.status(500).json({ error: err.message });

      if (row) {
        const newXp = row.xp + amount;
        const newTotalXp = row.total_xp + amount;
        const xpForNextLevel = row.level * 100;
        let newLevel = row.level;

        if (newXp >= xpForNextLevel) {
          newLevel++;
        }

        db.run(
          'UPDATE user_stats SET xp = ?, total_xp = ?, level = ? WHERE user_id = 1',
          [newXp % xpForNextLevel, newTotalXp, newLevel],
          function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ 
              xp: newXp % xpForNextLevel, 
              level: newLevel, 
              leveledUp: newLevel > row.level,
              success: true 
            });
          }
        );
      } else {
        db.run(
          'INSERT INTO user_stats (user_id, xp, total_xp) VALUES (1, ?, ?)',
          [amount, amount],
          function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ xp: amount, level: 1, success: true });
          }
        );
      }
    });
  });

  // Update streak
  router.post('/streak', (req, res) => {
    const { increment } = req.body;

    db.run(
      `INSERT INTO user_stats (user_id, streak_days) VALUES (1, ?)
       ON CONFLICT(user_id) DO UPDATE SET streak_days = streak_days + ?`,
      [increment ? 1 : 0, increment ? 1 : 0],
      function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true });
      }
    );
  });

  // Add achievement
  router.post('/achievement', (req, res) => {
    const { achievement } = req.body;

    db.get('SELECT achievements FROM user_stats WHERE user_id = 1', (err, row) => {
      if (err) return res.status(500).json({ error: err.message });

      const achievements = row && row.achievements ? JSON.parse(row.achievements) : [];
      if (!achievements.includes(achievement)) {
        achievements.push(achievement);
      }

      db.run(
        `INSERT INTO user_stats (user_id, achievements) VALUES (1, ?)
         ON CONFLICT(user_id) DO UPDATE SET achievements = ?`,
        [JSON.stringify(achievements), JSON.stringify(achievements)],
        function(err) {
          if (err) return res.status(500).json({ error: err.message });
          res.json({ success: true, achievements });
        }
      );
    });
  });

  return router;
};
