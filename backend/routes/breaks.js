const express = require('express');
const router = express.Router();

module.exports = (db) => {
  // Get today's breaks
  router.get('/today', (req, res) => {
    const today = new Date().toISOString().split('T')[0];
    db.all(
      'SELECT * FROM breaks WHERE date(timestamp) = ? AND user_id = 1 ORDER BY timestamp DESC',
      [today],
      (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
      }
    );
  });

  // Log a break
  router.post('/', (req, res) => {
    const { type, duration, completed } = req.body;
    const today = new Date().toISOString().split('T')[0];

    db.run(
      'INSERT INTO breaks (date, type, duration, completed, user_id) VALUES (?, ?, ?, ?, 1)',
      [today, type, duration, completed ? 1 : 0],
      function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id: this.lastID, success: true });
      }
    );
  });

  // Get break stats
  router.get('/stats', (req, res) => {
    const { start, end } = req.query;
    db.all(
      `SELECT 
        date,
        COUNT(*) as total_breaks,
        SUM(CASE WHEN completed = 1 THEN 1 ELSE 0 END) as completed_breaks,
        SUM(duration) as total_duration
       FROM breaks 
       WHERE date BETWEEN ? AND ? AND user_id = 1
       GROUP BY date
       ORDER BY date DESC`,
      [start, end],
      (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
      }
    );
  });

  return router;
};
