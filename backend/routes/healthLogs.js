const express = require('express');
const router = express.Router();

module.exports = (db) => {
  // Get today's health log
  router.get('/today', (req, res) => {
    const today = new Date().toISOString().split('T')[0];
    db.get(
      'SELECT * FROM health_logs WHERE date = ? AND user_id = 1',
      [today],
      (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(row || {});
      }
    );
  });

  // Get health logs by date range
  router.get('/range', (req, res) => {
    const { start, end } = req.query;
    db.all(
      'SELECT * FROM health_logs WHERE date BETWEEN ? AND ? AND user_id = 1 ORDER BY date DESC',
      [start, end],
      (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
      }
    );
  });

  // Create or update health log
  router.post('/', (req, res) => {
    const { date, ...data } = req.body;
    
    // First check if record exists
    db.get(
      'SELECT id FROM health_logs WHERE date = ? AND user_id = 1',
      [date],
      (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        
        if (row) {
          // Update existing record
          const setClause = Object.keys(data).map(k => `${k} = ?`).join(', ');
          const values = [...Object.values(data), date];
          
          db.run(
            `UPDATE health_logs SET ${setClause} WHERE date = ? AND user_id = 1`,
            values,
            function(err) {
              if (err) return res.status(500).json({ error: err.message });
              res.json({ id: row.id, updated: true, success: true });
            }
          );
        } else {
          // Insert new record
          const fields = Object.keys(data).join(', ');
          const placeholders = Object.keys(data).map(() => '?').join(', ');
          const values = Object.values(data);
          
          db.run(
            `INSERT INTO health_logs (date, ${fields}, user_id) VALUES (?, ${placeholders}, 1)`,
            [date, ...values],
            function(err) {
              if (err) return res.status(500).json({ error: err.message });
              res.json({ id: this.lastID, created: true, success: true });
            }
          );
        }
      }
    );
  });

  // Update specific field
  router.patch('/:date', (req, res) => {
    const { date } = req.params;
    const updates = req.body;
    const setClause = Object.keys(updates).map(k => `${k} = ?`).join(', ');
    const values = [...Object.values(updates), date];

    db.run(
      `UPDATE health_logs SET ${setClause} WHERE date = ? AND user_id = 1`,
      values,
      function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ changes: this.changes, success: true });
      }
    );
  });

  return router;
};
