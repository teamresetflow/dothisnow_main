// Habit Tracking System
export const habitTypes = [
  { id: "hydration", name: "Drink Water", icon: "💦", target: 8, unit: "cups" },
  { id: "stretch", name: "Stretch", icon: "🤸‍♂️", target: 5, unit: "times" },
  { id: "standup", name: "Stand Up", icon: "🧍‍♂️", target: 10, unit: "times" },
  { id: "eyerest", name: "Eye Rest", icon: "👀", target: 6, unit: "times" },
  { id: "meditation", name: "Meditation", icon: "🧘‍♀️", target: 1, unit: "session" },
  { id: "posture", name: "Posture Check", icon: "🪑", target: 8, unit: "checks" },
];

export function calculateStreak(habitHistory) {
  let streak = 0;
  const today = new Date();
  
  for (let i = 0; i < habitHistory.length; i++) {
    const date = new Date(habitHistory[i].date);
    const daysDiff = Math.floor((today - date) / (1000 * 60 * 60 * 24));
    
    if (daysDiff === i && habitHistory[i].completed) {
      streak++;
    } else {
      break;
    }
  }
  
  return streak;
}

export function getHabitCompletion(habit, today) {
  const completed = today.count || 0;
  const target = habit.target;
  const percentage = Math.min((completed / target) * 100, 100);
  
  return {
    completed,
    target,
    percentage: Math.round(percentage),
    remaining: Math.max(target - completed, 0),
  };
}

export function getWeeklyConsistency(habitHistory) {
  const last7Days = habitHistory.slice(0, 7);
  const completedDays = last7Days.filter(day => day.completed).length;
  return Math.round((completedDays / 7) * 100);
}
