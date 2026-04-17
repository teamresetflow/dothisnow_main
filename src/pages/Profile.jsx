import React, { useState, useEffect } from 'react';
import api from '../services/api';

/**
 * User Profile Settings Page
 * 
 * Features:
 * - Display and edit user profile information
 * - Update preferences (water goal, break duration, timezone)
 * - Form validation and error handling
 */

function Profile() {
  // State management
  // const [profile, setProfile] = useState({
  //   name: '',
  //   email: '',
  //   daily_water_goal: 8,
  //   preferred_break_duration: 5,
  //   timezone: 'UTC'
  // });
  
  // const [loading, setLoading] = useState(false);
  // const [error, setError] = useState('');
  // const [success, setSuccess] = useState('');

  // Load profile data on mount
  useEffect(() => {
    // loadProfile();
  }, []);

  const loadProfile = async () => {
    // Fetch current profile from API
    // Handle loading states and errors
  };

  const handleChange = (e) => {
    // Update form state when inputs change
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Save profile changes to API
    // Show success/error feedback
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Profile Settings</h1>

      {/* Error and success messages */}
      
      {/* Profile form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name input */}
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input
            type="text"
            name="name"
            className="w-full px-3 py-2 border rounded"
            placeholder="Your name"
          />
        </div>

        {/* Email input */}
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            className="w-full px-3 py-2 border rounded"
            placeholder="your@email.com"
          />
        </div>

        {/* Daily water goal */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Daily Water Goal (cups)
          </label>
          <input
            type="number"
            name="daily_water_goal"
            min="1"
            max="20"
            className="w-full px-3 py-2 border rounded"
          />
        </div>

        {/* Preferred break duration */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Preferred Break Duration (minutes)
          </label>
          <input
            type="number"
            name="preferred_break_duration"
            min="1"
            max="30"
            className="w-full px-3 py-2 border rounded"
          />
        </div>

        {/* Timezone */}
        <div>
          <label className="block text-sm font-medium mb-1">Timezone</label>
          <select
            name="timezone"
            className="w-full px-3 py-2 border rounded [&>option]:bg-gray-900 [&>option]:text-white"
          >
            <option value="UTC">UTC</option>
            <option value="America/New_York">Eastern Time</option>
            <option value="America/Chicago">Central Time</option>
            <option value="America/Denver">Mountain Time</option>
            <option value="America/Los_Angeles">Pacific Time</option>
          </select>
        </div>

        {/* Submit button */}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
        >
          Save Profile
        </button>
      </form>
    </div>
  );
}

export default Profile;
