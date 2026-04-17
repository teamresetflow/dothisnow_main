const express = require('express');
const router = express.Router();

/**
 * User Profile API
 * 
 * Endpoints:
 * - GET /api/profile - Get current user's profile
 * - PUT /api/profile - Update user's profile
 * 
 * Profile fields:
 * - name (string)
 * - email (string)
 * - daily_water_goal (integer, default 8)
 * - preferred_break_duration (integer, default 5)
 * - timezone (string, default 'UTC')
 * 
 * Note: Currently uses user_id = 1 (auth system pending)
 */

module.exports = (db) => {
  // Database table structure:
  // CREATE TABLE profiles (
  //   user_id INTEGER PRIMARY KEY,
  //   name TEXT,
  //   email TEXT,
  //   daily_water_goal INTEGER DEFAULT 8,
  //   preferred_break_duration INTEGER DEFAULT 5,
  //   timezone TEXT DEFAULT 'UTC',
  //   updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  // );

  /**
   * GET /api/profile
   * Get current user's profile
   */
  router.get('/', (req, res) => {
    // Implementation needed:
    // 1. Query database for user_id = 1
    // 2. If no profile exists, return default values
    // 3. Return profile data
    
    res.status(501).json({ error: 'Not implemented yet' });
  });

  /**
   * PUT /api/profile
   * Update current user's profile
   */
  router.put('/', (req, res) => {
    // Implementation needed:
    // 1. Get data from req.body
    // 2. Validate data (name, email, etc.)
    // 3. Update or insert profile in database
    // 4. Return updated profile
    
    res.status(501).json({ error: 'Not implemented yet' });
  });

  return router;
};

/**
 * Testing with curl:
 * 
 * # Get profile
 * curl http://localhost:3001/api/profile
 * 
 * # Update profile
 * curl -X PUT http://localhost:3001/api/profile \
 *   -H "Content-Type: application/json" \
 *   -d '{"name":"John Doe","email":"john@example.com","daily_water_goal":10}'
 */
