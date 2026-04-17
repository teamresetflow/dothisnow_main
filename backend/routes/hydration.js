const express = require('express');
const router = express.Router();

module.exports = (db) => {
  // Get today's hydration
  router.get('/today', (req, res) => {
    const today = new Date().toISOString().split('T')[0];
    db.get(
      'SELECT * FROM hydration WHERE date = ? AND user_id = 1',
      [today],
      (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        if (row && row.timestamps) {
          row.timestamps = JSON.parse(row.timestamps);
        }
        res.json(row || { cups: 0, target: 8, timestamps: [] });
      }
    );
  });

  // Add water cup
  router.post('/add', (req, res) => {
    const today = new Date().toISOString().split('T')[0];
    const timestamp = new Date().toISOString();

    db.get(
      'SELECT * FROM hydration WHERE date = ? AND user_id = 1',
      [today],
      (err, row) => {
        if (err) return res.status(500).json({ error: err.message });

        if (row) {
          const timestamps = JSON.parse(row.timestamps || '[]');
          timestamps.push(timestamp);
          db.run(
            'UPDATE hydration SET cups = cups + 1, timestamps = ? WHERE date = ? AND user_id = 1',
            [JSON.stringify(timestamps), today],
            function(err) {
              if (err) return res.status(500).json({ error: err.message });
              res.json({ cups: row.cups + 1, success: true });
            }
          );
        } else {
          db.run(
            'INSERT INTO hydration (date, cups, timestamps, user_id) VALUES (?, 1, ?, 1)',
            [today, JSON.stringify([timestamp])],
            function(err) {
              if (err) return res.status(500).json({ error: err.message });
              res.json({ cups: 1, success: true });
            }
          );
        }
      }
    );
  });

  // Set target
  router.post('/target', (req, res) => {
    const { target } = req.body;
    const today = new Date().toISOString().split('T')[0];

    db.run(
      `INSERT INTO hydration (date, target, user_id) VALUES (?, ?, 1)
       ON CONFLICT(date) DO UPDATE SET target = excluded.target`,
      [today, target],
      function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true });
      }
    );
  });

  return router;
};
