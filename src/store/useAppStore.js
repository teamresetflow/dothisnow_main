// Using: zustand for state management
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAppStore = create(
  persist(
    (set) => ({
      // User state
      user: null,
      isAuthenticated: false,
      
      // Health data
      todayHealthLog: null,
      hydrationData: null,
      habits: [],
      
      // Settings
      settings: {
        activityDetection: true,
        meetingDetection: true,
        intensityAdjustment: false,
        desktopNotifications: true,
        soundAlerts: true,
        theme: 'dark'
      },
      
      // UI state
      notifications: [],
      isLoading: false,
  
  // Actions
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  
  setTodayHealthLog: (log) => set({ todayHealthLog: log }),
  
  setHydrationData: (data) => set({ hydrationData: data }),
  
  setHabits: (habits) => set({ habits }),
  
  addHabit: (habit) => set((state) => ({ 
    habits: [...state.habits, habit] 
  })),
  
  updateHabit: (id, updates) => set((state) => ({
    habits: state.habits.map(h => h.id === id ? { ...h, ...updates } : h)
  })),
  
  deleteHabit: (id) => set((state) => ({
    habits: state.habits.filter(h => h.id !== id)
  })),
  
  addNotification: (notification) => set((state) => ({
    notifications: [...state.notifications, { id: Date.now(), ...notification }]
  })),
  
  removeNotification: (id) => set((state) => ({
    notifications: state.notifications.filter(n => n.id !== id)
  })),
  
  setLoading: (isLoading) => set({ isLoading }),
  
  updateSettings: (updates) => set((state) => ({
    settings: { ...state.settings, ...updates }
  })),
  
  toggleSetting: (key) => set((state) => ({
    settings: { ...state.settings, [key]: !state.settings[key] }
  })),
    }),
    {
      name: 'dothisnow-storage',
      partialize: (state) => ({
        settings: state.settings,
        user: state.user,
        isAuthenticated: state.isAuthenticated
      })
    }
  )
);

export default useAppStore;
