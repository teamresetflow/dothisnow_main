// Health Score Calculation System
export function calculateHealthScore(data) {
  const weights = {
    posture: 0.20,
    hydration: 0.15,
    breaks: 0.20,
    sleep: 0.15,
    mood: 0.15,
    movement: 0.15,
  };

  const scores = {
    posture: data.postureScore || 0,
    hydration: (data.hydrationCups / data.hydrationTarget) * 100,
    breaks: (data.breaksCompleted / data.breaksTarget) * 100,
    sleep: data.sleepQuality || 0,
    mood: (data.moodScore / 10) * 100,
    movement: (data.movementMinutes / data.movementTarget) * 100,
  };

  let totalScore = 0;
  Object.keys(weights).forEach((key) => {
    totalScore += scores[key] * weights[key];
  });

  return {
    overall: Math.round(totalScore),
    breakdown: {
      posture: Math.round(scores.posture),
      hydration: Math.round(scores.hydration),
      breaks: Math.round(scores.breaks),
      sleep: Math.round(scores.sleep),
      mood: Math.round(scores.mood),
      movement: Math.round(scores.movement),
    },
  };
}

export function getHealthScoreColor(score) {
  if (score >= 80) return { color: "#4ADE80", label: "Excellent" };
  if (score >= 60) return { color: "#FCD34D", label: "Good" };
  if (score >= 40) return { color: "#FB923C", label: "Fair" };
  return { color: "#F87171", label: "Needs Attention" };
}

export function getHealthScoreRecommendations(breakdown) {
  const recommendations = [];
  
  if (breakdown.posture < 70) {
    recommendations.push({
      type: "posture",
      priority: "high",
      message: "Your posture needs attention. Try sitting up straight.",
      action: "Start Posture Session",
    });
  }
  
  if (breakdown.hydration < 70) {
    recommendations.push({
      type: "hydration",
      priority: "medium",
      message: "You're behind on hydration. Drink water now.",
      action: "Log Water",
    });
  }
  
  if (breakdown.breaks < 60) {
    recommendations.push({
      type: "breaks",
      priority: "high",
      message: "You've missed several breaks. Take a 5-minute break.",
      action: "Start Break",
    });
  }
  
  if (breakdown.movement < 50) {
    recommendations.push({
      type: "movement",
      priority: "high",
      message: "Low movement today. Stand up and stretch.",
      action: "Start Stretch",
    });
  }
  
  return recommendations;
}
