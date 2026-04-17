/**
 * AI-powered recommendation engine
 * Generates personalized health and productivity recommendations based on user context
 */
//
// Requirements:
// - Consider time of day, recent activities, historical patterns
// - Implement ranking algorithm for recommendations
// - Add personalization based on user preferences
// - Avoid repetitive suggestions
// - Include unit tests

// AI Recommendation Engine
export function getSmartRecommendations(userData) {
  const recommendations = [];
  const now = new Date();
  const currentHour = now.getHours();

  // Sitting time check
  if (userData.sittingMinutes > 60) {
    recommendations.push({
      id: "sitting-alert",
      type: "urgent",
      icon: "🪑",
      title: "You've been sitting for 88 minutes",
      message: "Take a 2-minute stretch break now",
      action: "Start Stretch",
      priority: "high",
    });
  }

  // Hydration check
  if (userData.hydrationCups < userData.hydrationTarget && currentHour > 10) {
    const remaining = userData.hydrationTarget - userData.hydrationCups;
    recommendations.push({
      id: "hydration-reminder",
      type: "reminder",
      icon: "💦",
      title: `${remaining} cups remaining`,
      message: "Stay hydrated! Drink water now.",
      action: "Log Water",
      priority: "medium",
    });
  }

  // Stress/mood check
  if (userData.stressLevel > 7) {
    recommendations.push({
      id: "stress-alert",
      type: "suggestion",
      icon: "🧘‍♀️",
      title: "High stress detected",
      message: "Try a 5-minute breathing exercise",
      action: "Start Breathing",
      priority: "high",
    });
  }

  // Poor sleep recovery
  if (userData.sleepQuality < 60) {
    recommendations.push({
      id: "sleep-recovery",
      type: "suggestion",
      icon: "😴",
      title: "Poor sleep detected",
      message: "Reduce intensity today. Take more breaks.",
      action: "View Sleep Tips",
      priority: "medium",
    });
  }

  // Afternoon posture dip
  if (currentHour >= 14 && userData.postureScore < 70) {
    recommendations.push({
      id: "posture-afternoon",
      type: "reminder",
      icon: "⚠️",
      title: "Afternoon posture dip",
      message: "Your posture score is lower this afternoon",
      action: "Posture Check",
      priority: "medium",
    });
  }

  // Eye strain (long screen time)
  if (userData.screenTimeMinutes > 120 && userData.lastEyeBreak > 20) {
    recommendations.push({
      id: "eye-strain",
      type: "urgent",
      icon: "👀",
      title: "Eye rest needed",
      message: "Follow 20-20-20 rule: Look 20 feet away for 20 seconds",
      action: "Start Eye Rest",
      priority: "high",
    });
  }

  // Achievement unlocked
  if (userData.breaksCompleted === userData.breaksTarget) {
    recommendations.push({
      id: "achievement-breaks",
      type: "achievement",
      icon: "🎊",
      title: "Perfect break day!",
      message: "You completed all breaks today. Great job!",
      action: "View Stats",
      priority: "low",
    });
  }

  return recommendations.sort((a, b) => {
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });
}

export function getPatternInsights(historicalData) {
  const insights = [];

  // Pattern: Skip breaks after meetings
  if (historicalData.breakSkipPattern === "after-meetings") {
    insights.push({
      pattern: "You tend to skip breaks after meetings",
      suggestion: "Set a 5-minute buffer after meetings",
      impact: "medium",
    });
  }

  // Pattern: Posture drops in afternoon
  if (historicalData.postureDropTime === "afternoon") {
    insights.push({
      pattern: "Your posture drops after 3 PM",
      suggestion: "Take a standing break at 2:30 PM",
      impact: "high",
    });
  }

  // Pattern: Low hydration on busy days
  if (historicalData.hydrationPattern === "low-on-busy") {
    insights.push({
      pattern: "You drink less water on busy days",
      suggestion: "Set hourly hydration reminders",
      impact: "medium",
    });
  }

  return insights;
}
