const express = require('express');
const router = express.Router();

module.exports = (db) => {
  // Get all habits with today's progress and streak
  router.get('/', (req, res) => {
    const today = new Date().toISOString().split('T')[0];
    
    db.all(
      `SELECT 
        h.*,
        (SELECT COUNT(*) FROM habit_completions WHERE habit_id = h.id AND date = ?) as current_value,
        (SELECT COUNT(DISTINCT date) FROM habit_completions WHERE habit_id = h.id) as streak
      FROM habits h
      WHERE h.user_id = 1 AND h.active = 1 
      ORDER BY h.created_at DESC`,
      [today],
      (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
      }
    );
  });

  // Create habit
  router.post('/', (req, res) => {
    const { name, description, frequency, target_count, icon, color } = req.body;
    db.run(
      'INSERT INTO habits (name, description, frequency, target_count, icon, color, user_id) VALUES (?, ?, ?, ?, ?, ?, 1)',
      [name, description, frequency, target_count, icon, color],
      function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id: this.lastID, success: true });
      }
    );
  });

  // Update habit
  router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { name, description, frequency, target_count, icon, color } = req.body;
    db.run(
      'UPDATE habits SET name = ?, description = ?, frequency = ?, target_count = ?, icon = ?, color = ? WHERE id = ? AND user_id = 1',
      [name, description, frequency, target_count, icon, color, id],
      function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ changes: this.changes, success: true });
      }
    );
  });

  // Delete habit
  router.delete('/:id', (req, res) => {
    const { id } = req.params;
    db.run(
      'UPDATE habits SET active = 0 WHERE id = ? AND user_id = 1',
      [id],
      function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true });
      }
    );
  });

  // Mark habit complete
  router.post('/:id/complete', (req, res) => {
    const { id } = req.params;
    const today = new Date().toISOString().split('T')[0];

    db.run(
      'INSERT INTO habit_completions (habit_id, date) VALUES (?, ?)',
      [id, today],
      function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true });
      }
    );
  });

  // Get habit completions
  router.get('/:id/completions', (req, res) => {
    const { id } = req.params;
    const { start, end } = req.query;
    db.all(
      'SELECT * FROM habit_completions WHERE habit_id = ? AND date BETWEEN ? AND ? ORDER BY date DESC',
      [id, start, end],
      (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
      }
    );
  });

  // Delete one habit completion (decrement)
  router.delete('/:id/completions/:date', (req, res) => {
    const { id, date } = req.params;
    
    // Delete the most recent completion for this habit on this date
    db.run(
      `DELETE FROM habit_completions 
       WHERE id = (
         SELECT id FROM habit_completions 
         WHERE habit_id = ? AND date = ? 
         ORDER BY timestamp DESC 
         LIMIT 1
       )`,
      [id, date],
      function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true, changes: this.changes });
      }
    );
  });

  // Reset habit (delete all completions for a date)
  router.delete('/:id/reset/:date', (req, res) => {
    const { id, date } = req.params;
    
    db.run(
      'DELETE FROM habit_completions WHERE habit_id = ? AND date = ?',
      [id, date],
      function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true, changes: this.changes });
      }
    );
  });

  return router;
};
