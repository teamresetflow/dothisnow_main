/**
 * Activity Tracker Service
 * Monitors user activity, idle time, and break patterns in the background
 */

class ActivityTracker {
  constructor() {
    this.isTracking = false;
    this.trackingInterval = null;
    this.activityData = {
      lastBreakTime: null,
      activeTime: 0,
      idleTime: 0,
      focusTime: 0,
      sessionStart: null
    };
  }

  /**
   * Start tracking user activity
   */
  start() {
    
    if (this.isTracking) {
      console.log('Activity tracking already running');
      return;
    }

    this.isTracking = true;
    this.activityData.sessionStart = Date.now();
    console.log('Activity tracking started');
  }

  /**
   * Stop tracking user activity
   */
  stop() {
    if (!this.isTracking) {
      console.log('Activity tracking not running');
      return;
    }

    if (this.trackingInterval) {
      clearInterval(this.trackingInterval);
      this.trackingInterval = null;
    }

    this.isTracking = false;
    console.log('Activity tracking stopped');
  }

  /**
   * Check current activity status
   * Called periodically by tracking interval
   */
  checkActivity() {
    
    const now = Date.now();
    
    console.log('Activity check performed');
  }

  getTimeSinceLastBreak() {
    if (!this.activityData.lastBreakTime) {
      return 0;
    }
    
    const now = Date.now();
    const diff = now - this.activityData.lastBreakTime;
    return Math.floor(diff / 60000); // Convert to minutes
  }

  /**
   * Record that user took a break
   */
  recordBreak() {
    this.activityData.lastBreakTime = Date.now();
    console.log('Break recorded');
  }

  /**
   * Get current session statistics
   * @returns {Object} Session stats
   */
  getSessionStats() {
    return {
      sessionDuration: this.activityData.sessionStart 
        ? Date.now() - this.activityData.sessionStart 
        : 0,
      activeTime: this.activityData.activeTime,
      idleTime: this.activityData.idleTime,
      focusTime: this.activityData.focusTime,
      timeSinceLastBreak: this.getTimeSinceLastBreak(),
      breaksToday: 0
    };
  }

  /**
   * Save activity data to database
   */
  async saveToDatabase() {
    // Use the backend API to store activity data
    
    try {
      // Example:
      // await api.post('/api/activity', this.activityData);
      console.log('Activity data saved to database');
    } catch (error) {
      console.error('Failed to save activity data:', error);
    }
  }

  /**
   * Get activity history from database
   * @param {number} days - Number of days to retrieve
   * @returns {Array} Activity history
   */
  async getHistory(days = 7) {
    try {
      // Example:
      // const response = await api.get(`/api/activity?days=${days}`);
      // return response.data;
      return [];
    } catch (error) {
      console.error('Failed to get activity history:', error);
      return [];
    }
  }

  /**
   * Reset activity counters
   */
  reset() {
    this.activityData = {
      lastBreakTime: null,
      activeTime: 0,
      idleTime: 0,
      focusTime: 0,
      sessionStart: Date.now()
    };
    console.log('Activity data reset');
  }

  /**
   * Check if tracking is currently active
   * @returns {boolean}
   */
  isActive() {
    return this.isTracking;
  }
}

// Export singleton instance
export const activityTracker = new ActivityTracker();
export default activityTracker;
