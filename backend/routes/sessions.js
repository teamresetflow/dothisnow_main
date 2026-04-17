const express = require('express');
const router = express.Router();

module.exports = (db) => {
  // Get all sessions
  router.get('/', (req, res) => {
    const { start, end, type } = req.query;
    let query = 'SELECT * FROM sessions WHERE user_id = 1';
    const params = [];

    if (start && end) {
      query += ' AND date(start_time) BETWEEN ? AND ?';
      params.push(start, end);
    }

    if (type) {
      query += ' AND type = ?';
      params.push(type);
    }

    query += ' ORDER BY start_time DESC';

    db.all(query, params, (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    });
  });

  // Create session
  router.post('/', (req, res) => {
    const { type, duration, start_time, end_time, notes } = req.body;
    db.run(
      'INSERT INTO sessions (type, duration, start_time, end_time, notes, user_id) VALUES (?, ?, ?, ?, ?, 1)',
      [type, duration, start_time, end_time, notes],
      function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id: this.lastID, success: true });
      }
    );
  });

  // Get session stats
  router.get('/stats', (req, res) => {
    const { start, end } = req.query;
    db.all(
      `SELECT 
        type,
        COUNT(*) as count,
        SUM(duration) as total_duration,
        AVG(duration) as avg_duration
       FROM sessions 
       WHERE date(start_time) BETWEEN ? AND ? AND user_id = 1
       GROUP BY type`,
      [start, end],
      (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
      }
    );
  });

  return router;
};
