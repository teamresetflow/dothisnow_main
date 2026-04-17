const express = require('express');
const router = express.Router();

module.exports = (db) => {
  // Get all goals
  router.get('/', (req, res) => {
    const { status } = req.query;
    let query = 'SELECT * FROM goals WHERE user_id = 1';
    const params = [];

    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }

    query += ' ORDER BY created_at DESC';

    db.all(query, params, (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    });
  });

  // Create goal
  router.post('/', (req, res) => {
    const { title, description, category, target_value, unit, deadline } = req.body;
    db.run(
      'INSERT INTO goals (title, description, category, target_value, unit, deadline, user_id) VALUES (?, ?, ?, ?, ?, ?, 1)',
      [title, description, category, target_value, unit, deadline],
      function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id: this.lastID, success: true });
      }
    );
  });

  // Update goal progress
  router.patch('/:id/progress', (req, res) => {
    const { id } = req.params;
    const { current_value } = req.body;

    db.run(
      'UPDATE goals SET current_value = ? WHERE id = ? AND user_id = 1',
      [current_value, id],
      function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ changes: this.changes, success: true });
      }
    );
  });

  // Update goal status
  router.patch('/:id/status', (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    db.run(
      'UPDATE goals SET status = ? WHERE id = ? AND user_id = 1',
      [status, id],
      function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ changes: this.changes, success: true });
      }
    );
  });

  // Delete goal
  router.delete('/:id', (req, res) => {
    const { id } = req.params;
    db.run(
      'DELETE FROM goals WHERE id = ? AND user_id = 1',
      [id],
      function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true });
      }
    );
  });

  return router;
};
