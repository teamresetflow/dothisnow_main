import axios from 'axios';
import toast from 'react-hot-toast';

const API_BASE_URL = 'http://localhost:3001/api';

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      toast.error('Session expired. Please login again.');
    } else if (error.response?.data?.error) {
      toast.error(error.response.data.error);
    } else if (error.request) {
      toast.error('Cannot connect to server');
    }
    return Promise.reject(error);
  }
);

class ApiService {
  // Health Logs
  async getTodayHealthLog() {
    return apiClient.get('/health-logs/today');
  }

  async getHealthLogs(startDate, endDate) {
    return apiClient.get(`/health-logs/range?start=${startDate}&end=${endDate}`);
  }

  async updateHealthLog(date, data) {
    return apiClient.post('/health-logs', { date, ...data });
  }

  async patchHealthLog(date, data) {
    return apiClient.patch(`/health-logs/${date}`, data);
  }

  // Hydration
  async getTodayHydration() {
    return apiClient.get('/hydration/today');
  }

  async addWaterCup() {
    return apiClient.post('/hydration/add');
  }

  async setHydrationTarget(target) {
    return apiClient.post('/hydration/target', { target });
  }

  // Habits
  async getHabits() {
    return apiClient.get('/habits');
  }

  async createHabit(habit) {
    return apiClient.post('/habits', habit);
  }

  async updateHabit(id, habit) {
    return apiClient.put(`/habits/${id}`, habit);
  }

  async deleteHabit(id) {
    return apiClient.delete(`/habits/${id}`);
  }

  async completeHabit(id) {
    return apiClient.post(`/habits/${id}/complete`);
  }

  async getHabitCompletions(id, startDate, endDate) {
    return apiClient.get(`/habits/${id}/completions?start=${startDate}&end=${endDate}`);
  }

  async deleteHabitCompletion(id, date) {
    return apiClient.delete(`/habits/${id}/completions/${date}`);
  }

  async resetHabitToday(id, date) {
    return apiClient.delete(`/habits/${id}/reset/${date}`);
  }

  // Breaks
  async getTodayBreaks() {
    return apiClient.get('/breaks/today');
  }

  async logBreak(breakData) {
    return apiClient.post('/breaks', breakData);
  }

  async getBreakStats(startDate, endDate) {
    return apiClient.get(`/breaks/stats?start=${startDate}&end=${endDate}`);
  }

  // Goals
  async getGoals(status = null) {
    const url = status ? `/goals?status=${status}` : '/goals';
    return apiClient.get(url);
  }

  async createGoal(goal) {
    return apiClient.post('/goals', goal);
  }

  async updateGoalProgress(id, currentValue) {
    return apiClient.patch(`/goals/${id}/progress`, { current_value: currentValue });
  }

  async updateGoalStatus(id, status) {
    return apiClient.patch(`/goals/${id}/status`, { status });
  }

  async deleteGoal(id) {
    return apiClient.delete(`/goals/${id}`);
  }

  // Gamification
  async getUserStats() {
    return apiClient.get('/gamification/stats');
  }

  async addXP(amount, reason) {
    return apiClient.post('/gamification/xp', { amount, reason });
  }

  async updateStreak(increment) {
    return apiClient.post('/gamification/streak', { increment });
  }

  async addAchievement(achievement) {
    return apiClient.post('/gamification/achievement', { achievement });
  }

  // Sessions
  async getSessions(startDate, endDate, type = null) {
    let url = `/sessions?start=${startDate}&end=${endDate}`;
    if (type) url += `&type=${type}`;
    return apiClient.get(url);
  }

  async createSession(session) {
    return apiClient.post('/sessions', session);
  }

  async getSessionStats(startDate, endDate) {
    return apiClient.get(`/sessions/stats?start=${startDate}&end=${endDate}`);
  }

  // Profile
  async getProfile() {
    return apiClient.get('/profile');
  }

  async updateProfile(profile) {
    return apiClient.put('/profile', profile);
  }
}

const apiService = new ApiService();
export default apiService;
