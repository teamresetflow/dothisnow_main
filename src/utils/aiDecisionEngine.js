// AI Decision Engine - "Do This Now" Core Logic
// Converts stress signals into immediate, actionable steps

// Action database with context-aware interventions
const ACTIONS = {
  breathing: [
    {
      id: 'box-breathing',
      title: 'Box Breathing',
      instruction: 'Breathe in 4 seconds, hold 4, out 4, hold 4. Repeat 4 times.',
      duration: 2,
      stressLevel: ['medium', 'high', 'critical'],
      timeOfDay: ['morning', 'afternoon', 'evening', 'night'],
      emoji: '🌬️',
      type: 'breathing'
    },
    {
      id: 'quick-calm',
      title: 'Quick Calm Breath',
      instruction: 'Take 3 deep breaths. In through nose (4s), out through mouth (6s).',
      duration: 1,
      stressLevel: ['low', 'medium'],
      timeOfDay: ['morning', 'afternoon', 'evening', 'night'],
      emoji: '😌',
      type: 'breathing'
    },
    {
      id: 'emergency-breathing',
      title: 'Emergency Calm',
      instruction: '4-7-8 breathing: Inhale 4s, hold 7s, exhale 8s. Do this 3 times NOW.',
      duration: 2,
      stressLevel: ['critical'],
      timeOfDay: ['morning', 'afternoon', 'evening', 'night'],
      emoji: '🚨',
      type: 'breathing'
    }
  ],
  
  movement: [
    {
      id: 'desk-stretch',
      title: 'Desk Stretch',
      instruction: 'Stand up. Reach arms overhead. Stretch left, then right. Roll shoulders.',
      duration: 2,
      stressLevel: ['low', 'medium'],
      timeOfDay: ['morning', 'afternoon'],
      emoji: '🙆‍♂️',
      type: 'movement'
    },
    {
      id: 'walk-break',
      title: 'Walk Break',
      instruction: 'Walk around for 3 minutes. Outside if possible. No phone.',
      duration: 3,
      stressLevel: ['medium', 'high'],
      timeOfDay: ['morning', 'afternoon', 'evening'],
      emoji: '🚶‍♂️',
      type: 'movement'
    },
    {
      id: 'energy-boost',
      title: 'Energy Boost',
      instruction: '10 jumping jacks, 10 desk push-ups. Get your blood flowing NOW.',
      duration: 2,
      stressLevel: ['low'],
      timeOfDay: ['morning', 'afternoon'],
      emoji: '⚡',
      type: 'movement'
    }
  ],
  
  mental: [
    {
      id: 'brain-dump',
      title: 'Brain Dump',
      instruction: 'Write down everything in your head for 2 minutes. No filter. Just dump it.',
      duration: 2,
      stressLevel: ['high', 'critical'],
      timeOfDay: ['morning', 'afternoon', 'evening', 'night'],
      emoji: '📝',
      type: 'mental'
    },
    {
      id: 'gratitude-moment',
      title: 'Gratitude Moment',
      instruction: 'Name 3 things you\'re grateful for right now. Say them out loud.',
      duration: 1,
      stressLevel: ['low', 'medium'],
      timeOfDay: ['morning', 'evening'],
      emoji: '🙏',
      type: 'mental'
    },
    {
      id: 'perspective-shift',
      title: 'Perspective Shift',
      instruction: 'Ask yourself: Will this matter in 5 years? Take a deep breath.',
      duration: 1,
      stressLevel: ['medium', 'high'],
      timeOfDay: ['afternoon', 'evening'],
      emoji: '🔄',
      type: 'mental'
    }
  ],
  
  sensory: [
    {
      id: 'cold-water',
      title: 'Cold Water Reset',
      instruction: 'Splash cold water on your face. Drink a full glass of cold water slowly.',
      duration: 2,
      stressLevel: ['medium', 'high', 'critical'],
      timeOfDay: ['morning', 'afternoon', 'evening'],
      emoji: '💦',
      type: 'sensory'
    },
    {
      id: '5-4-3-2-1',
      title: '5-4-3-2-1 Grounding',
      instruction: 'Name 5 things you see, 4 you hear, 3 you feel, 2 you smell, 1 you taste.',
      duration: 3,
      stressLevel: ['high', 'critical'],
      timeOfDay: ['morning', 'afternoon', 'evening', 'night'],
      emoji: '👀',
      type: 'sensory'
    },
    {
      id: 'music-break',
      title: 'Music Break',
      instruction: 'Put on your favorite uplifting song. Close eyes. Just listen.',
      duration: 3,
      stressLevel: ['low', 'medium'],
      timeOfDay: ['morning', 'afternoon', 'evening'],
      emoji: '🎵',
      type: 'sensory'
    }
  ],
  
  rest: [
    {
      id: 'power-pause',
      title: 'Power Pause',
      instruction: 'Close your eyes. Set timer for 2 minutes. Just breathe. Nothing else.',
      duration: 2,
      stressLevel: ['medium', 'high'],
      timeOfDay: ['afternoon', 'evening'],
      emoji: '⏸️',
      type: 'rest'
    },
    {
      id: 'screen-break',
      title: 'Screen Break',
      instruction: 'Look away from all screens. Stare at something 20 feet away for 20 seconds.',
      duration: 1,
      stressLevel: ['low', 'medium'],
      timeOfDay: ['morning', 'afternoon', 'evening'],
      emoji: '👀',
      type: 'rest'
    },
    {
      id: 'emergency-rest',
      title: 'Emergency Rest',
      instruction: 'STOP everything. Lie down for 5 minutes. Set alarm. Close eyes. Breathe.',
      duration: 5,
      stressLevel: ['critical'],
      timeOfDay: ['afternoon', 'evening', 'night'],
      emoji: '🛑',
      type: 'rest'
    }
  ]
};

// Get current time of day
function getTimeOfDay() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 22) return 'evening';
  return 'night';
}

// TODO [AI/ML ENGINEER - TASK 1]: Replace this rule-based logic with ML model
// Current implementation uses simple if/else rules
// Your task: Implement a machine learning model that predicts stress levels
// Consider using: TensorFlow.js, brain.js, or similar lightweight ML library
// 
// Requirements:
// - Use at least 5 input features
// - Output stress level with confidence score
// - Model should be trainable/improvable over time
// - Add proper documentation

// Analyze stress level from multiple inputs
export function analyzeStressLevel(inputs) {
  const {
    userStressLevel = 5,
    lastBreakMinutes = 0,
    workHours = 0,
    moodScore = 5,
    recentActions = []
  } = inputs;

  let stressScore = userStressLevel;

  // Adjust based on time since last break
  if (lastBreakMinutes > 120) stressScore += 2;
  else if (lastBreakMinutes > 60) stressScore += 1;

  // Adjust based on work hours
  if (workHours > 6) stressScore += 2;
  else if (workHours > 4) stressScore += 1;

  // Adjust based on mood
  if (moodScore <= 3) stressScore += 2;
  else if (moodScore <= 5) stressScore += 1;

  // Adjust based on recent action patterns
  const recentBreathingActions = recentActions.filter(a => a.type === 'breathing').length;
  if (recentBreathingActions >= 3) stressScore += 1; // User keeps needing breathing = high stress

  // Normalize to 1-10
  stressScore = Math.max(1, Math.min(10, stressScore));

  // Convert to category
  if (stressScore >= 9) return 'critical';
  if (stressScore >= 7) return 'high';
  if (stressScore >= 4) return 'medium';
  return 'low';
}

// Get all available actions for current context
function getAvailableActions(stressLevel, timeOfDay, recentActions = []) {
  const allActions = Object.values(ACTIONS).flat();
  
  // Filter by stress level and time of day
  let available = allActions.filter(action => 
    action.stressLevel.includes(stressLevel) &&
    action.timeOfDay.includes(timeOfDay)
  );

  // Avoid repeating recent actions
  const recentIds = recentActions.slice(-3).map(a => a.id);
  available = available.filter(action => !recentIds.includes(action.id));

  return available;
}

// Score actions based on context and patterns
function scoreAction(action, context) {
  const {
    stressLevel,
    timeOfDay,
    recentActions = [],
    userPreferences = {},
    consecutiveWorkMinutes = 0
  } = context;

  let score = 100;

  // Prioritize by stress level match
  if (stressLevel === 'critical' && action.stressLevel.includes('critical')) {
    score += 50;
  }

  // Time-based priorities
  if (timeOfDay === 'morning' && action.type === 'movement') score += 20;
  if (timeOfDay === 'afternoon' && consecutiveWorkMinutes > 120) score += 30;
  if (timeOfDay === 'evening' && action.type === 'rest') score += 20;
  if (timeOfDay === 'night' && action.type === 'breathing') score += 25;

  // Variety bonus - prefer different types
  const recentTypes = recentActions.slice(-3).map(a => a.type);
  if (!recentTypes.includes(action.type)) score += 15;

  // User preference bonus
  if (userPreferences[action.type] === 'favorite') score += 30;
  if (userPreferences[action.type] === 'dislike') score -= 50;

  // Duration consideration - prefer shorter actions for high stress
  if (stressLevel === 'critical' && action.duration <= 2) score += 20;

  return score;
}

// Main AI Decision Engine
export function getDoThisNowAction(context) {
  const {
    userStressLevel = 5,
    lastBreakMinutes = 0,
    workHours = 0,
    moodScore = 5,
    recentActions = [],
    userPreferences = {},
    consecutiveWorkMinutes = 0
  } = context;

  // Analyze current stress level
  const stressLevel = analyzeStressLevel({
    userStressLevel,
    lastBreakMinutes,
    workHours,
    moodScore,
    recentActions
  });

  // Get time of day
  const timeOfDay = getTimeOfDay();

  // Get available actions
  const availableActions = getAvailableActions(stressLevel, timeOfDay, recentActions);

  if (availableActions.length === 0) {
    // Fallback action
    return {
      id: 'deep-breath',
      title: 'Deep Breath',
      instruction: 'Take one deep breath. In for 4, out for 4.',
      duration: 1,
      emoji: '🌬️',
      type: 'breathing',
      stressLevel,
      timeOfDay,
      confidence: 50
    };
  }

  // Score all available actions
  const scoredActions = availableActions.map(action => ({
    ...action,
    score: scoreAction(action, {
      stressLevel,
      timeOfDay,
      recentActions,
      userPreferences,
      consecutiveWorkMinutes
    })
  }));

  // Sort by score and pick the best
  scoredActions.sort((a, b) => b.score - a.score);
  const bestAction = scoredActions[0];

  // Add metadata
  return {
    ...bestAction,
    stressLevel,
    timeOfDay,
    confidence: Math.min(100, Math.round((bestAction.score / 200) * 100)),
    reasoning: generateReasoning(bestAction, stressLevel, timeOfDay)
  };
}

// Generate human-readable reasoning
function generateReasoning(action, stressLevel, timeOfDay) {
  const reasons = [];

  if (stressLevel === 'critical') {
    reasons.push('Your stress is very high right now');
  } else if (stressLevel === 'high') {
    reasons.push('You need immediate stress relief');
  } else if (stressLevel === 'medium') {
    reasons.push('Time for a quick reset');
  } else {
    reasons.push('Preventive wellness check');
  }

  if (timeOfDay === 'morning') {
    reasons.push('Morning energy boost needed');
  } else if (timeOfDay === 'afternoon') {
    reasons.push('Afternoon slump prevention');
  } else if (timeOfDay === 'evening') {
    reasons.push('Evening wind-down time');
  } else {
    reasons.push('Late night stress relief');
  }

  reasons.push(`${action.duration} minute intervention`);

  return reasons.join(' • ');
}

// Pattern detection for proactive suggestions
export function detectPatterns(actionHistory) {
  if (actionHistory.length < 5) return null;

  const last24Hours = actionHistory.filter(a => {
    const hoursSince = (Date.now() - a.timestamp) / (1000 * 60 * 60);
    return hoursSince <= 24;
  });

  // High frequency pattern
  if (last24Hours.length >= 8) {
    return {
      type: 'high-frequency',
      message: 'You\'ve needed many interventions today. Consider taking a longer break.',
      severity: 'warning'
    };
  }

  // Stress escalation pattern
  const recentStress = last24Hours.slice(-5).map(a => a.stressLevel);
  const escalating = recentStress.every((level, i) => {
    if (i === 0) return true;
    const levels = ['low', 'medium', 'high', 'critical'];
    return levels.indexOf(level) >= levels.indexOf(recentStress[i - 1]);
  });

  if (escalating) {
    return {
      type: 'escalation',
      message: 'Your stress is escalating. Time for a real break.',
      severity: 'critical'
    };
  }

  return null;
}

// Get proactive suggestion based on time and patterns
export function getProactiveSuggestion(context) {
  const { lastActionMinutes = 0, consecutiveWorkMinutes = 0 } = context;

  // Suggest break after 90 minutes of work
  if (consecutiveWorkMinutes >= 90 && lastActionMinutes >= 90) {
    return {
      trigger: 'work-duration',
      message: 'You\'ve been working for 90+ minutes',
      urgency: 'high'
    };
  }

  // Suggest break after 60 minutes of work
  if (consecutiveWorkMinutes >= 60 && lastActionMinutes >= 60) {
    return {
      trigger: 'work-duration',
      message: 'Time for a quick break',
      urgency: 'medium'
    };
  }

  return null;
}

const aiDecisionEngine = {
  getDoThisNowAction,
  analyzeStressLevel,
  detectPatterns,
  getProactiveSuggestion
};

export default aiDecisionEngine;
