import * as tf from '@tensorflow/tfjs';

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
      instruction: "Name 3 things you're grateful for right now. Say them out loud.",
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


/** Stress label index map */
const STRESS_LABELS = ['low', 'medium', 'high', 'critical'];

/** localStorage key for persisting the trained model */
const MODEL_STORAGE_KEY = 'localstorage://stress-model-v1';

/**
 * Synthetic bootstrap training data.
 * Each entry: { features: [5 values], label: one-hot [4 values] }
 *
 * Features (all normalized 0–1):
 *  [0] userStressLevel / 10
 *  [1] lastBreakMinutes / 180  (capped at 180)
 *  [2] workHours / 10          (capped at 10)
 *  [3] moodScore / 10
 *  [4] recentBreathingCount / 5 (capped at 5)
 *
 * Labels (one-hot):
 *  [1,0,0,0] = low
 *  [0,1,0,0] = medium
 *  [0,0,1,0] = high
 *  [0,0,0,1] = critical
 */
const BOOTSTRAP_TRAINING_DATA = [
  // LOW stress examples
  { features: [0.2, 0.1, 0.2, 0.9, 0.0], label: [1, 0, 0, 0] },
  { features: [0.3, 0.2, 0.3, 0.8, 0.0], label: [1, 0, 0, 0] },
  { features: [0.1, 0.0, 0.1, 1.0, 0.0], label: [1, 0, 0, 0] },
  { features: [0.2, 0.3, 0.2, 0.9, 0.0], label: [1, 0, 0, 0] },
  { features: [0.3, 0.1, 0.4, 0.8, 0.2], label: [1, 0, 0, 0] },

  // MEDIUM stress examples
  { features: [0.5, 0.4, 0.5, 0.6, 0.2], label: [0, 1, 0, 0] },
  { features: [0.4, 0.5, 0.4, 0.5, 0.2], label: [0, 1, 0, 0] },
  { features: [0.5, 0.3, 0.6, 0.5, 0.4], label: [0, 1, 0, 0] },
  { features: [0.6, 0.4, 0.5, 0.6, 0.2], label: [0, 1, 0, 0] },
  { features: [0.4, 0.6, 0.5, 0.5, 0.4], label: [0, 1, 0, 0] },

  // HIGH stress examples
  { features: [0.7, 0.7, 0.7, 0.3, 0.6], label: [0, 0, 1, 0] },
  { features: [0.8, 0.6, 0.8, 0.2, 0.6], label: [0, 0, 1, 0] },
  { features: [0.7, 0.8, 0.7, 0.3, 0.8], label: [0, 0, 1, 0] },
  { features: [0.8, 0.7, 0.8, 0.2, 0.6], label: [0, 0, 1, 0] },
  { features: [0.7, 0.9, 0.6, 0.3, 0.8], label: [0, 0, 1, 0] },

  // CRITICAL stress examples
  { features: [0.9, 1.0, 1.0, 0.1, 1.0], label: [0, 0, 0, 1] },
  { features: [1.0, 1.0, 0.9, 0.1, 1.0], label: [0, 0, 0, 1] },
  { features: [0.9, 0.9, 1.0, 0.2, 1.0], label: [0, 0, 0, 1] },
  { features: [1.0, 1.0, 1.0, 0.1, 0.8], label: [0, 0, 0, 1] },
  { features: [0.9, 0.8, 0.9, 0.1, 1.0], label: [0, 0, 0, 1] },
];

// ─────────────────────────────────────────────────────────────
// MODEL MANAGEMENT
// ─────────────────────────────────────────────────────────────

/** Internal model reference (singleton) */
let _model = null;

/**
 * Build a fresh sequential neural network.
 *
 * Architecture:
 *   Input  → Dense(16, relu)  → Dropout(0.2)
 *          → Dense(8, relu)
 *          → Dense(4, softmax)   ← 4 stress classes
 *
 * @returns {tf.Sequential}
 */
function buildModel() {
  const model = tf.sequential();

  // Hidden layer 1
  model.add(tf.layers.dense({
    inputShape: [5],
    units: 16,
    activation: 'relu',
    kernelInitializer: 'glorotUniform'
  }));
  model.add(tf.layers.dropout({ rate: 0.2 }));

  // Hidden layer 2
  model.add(tf.layers.dense({
    units: 8,
    activation: 'relu',
    kernelInitializer: 'glorotUniform'
  }));

  // Output layer — softmax over 4 stress categories
  model.add(tf.layers.dense({
    units: 4,
    activation: 'softmax'
  }));

  model.compile({
    optimizer: tf.train.adam(0.001),
    loss: 'categoricalCrossentropy',
    metrics: ['accuracy']
  });

  return model;
}

/**
 * Load saved model from localStorage, or build + train a fresh one.
 * Called automatically on first prediction if model isn't ready.
 *
 * @returns {Promise<tf.Sequential>}
 */
async function loadOrInitModel() {
  if (_model) return _model;

  try {
    _model = await tf.loadLayersModel(MODEL_STORAGE_KEY);
    console.log('[StressML] ✅ Loaded saved model from localStorage');
  } catch {
    console.log('[StressML] No saved model found — training fresh model...');
    _model = buildModel();
    await trainModel(BOOTSTRAP_TRAINING_DATA, { epochs: 80, silent: false });
  }

  return _model;
}

/**
 * Convert raw inputs into a normalized 5-feature vector.
 *
 * Features:
 *  [0] userStressLevel   — self-reported 1–10, normalized /10
 *  [1] lastBreakMinutes  — minutes since last break, capped at 180, normalized /180
 *  [2] workHours         — hours worked today, capped at 10, normalized /10
 *  [3] moodScore         — self-reported mood 1–10, normalized /10
 *  [4] recentBreathing   — count of recent breathing actions (high = more stressed), capped 5, /5
 *
 * @param {object} inputs
 * @returns {number[]} normalized feature array of length 5
 */
function extractFeatures(inputs) {
  const {
    userStressLevel = 5,
    lastBreakMinutes = 0,
    workHours = 0,
    moodScore = 5,
    recentActions = []
  } = inputs;

  const recentBreathingCount = recentActions.filter(a => a.type === 'breathing').length;

  return [
    userStressLevel / 10,
    Math.min(lastBreakMinutes, 180) / 180,
    Math.min(workHours, 10) / 10,
    moodScore / 10,
    Math.min(recentBreathingCount, 5) / 5
  ];
}
/**
 *
 * Predicts stress level using the TensorFlow.js neural network.
 * Falls back gracefully to rule-based logic if model fails.
 *
 * @param {object} inputs
 * @param {number} inputs.userStressLevel  - self-reported 1–10
 * @param {number} inputs.lastBreakMinutes - minutes since last break
 * @param {number} inputs.workHours        - hours worked today
 * @param {number} inputs.moodScore        - mood score 1–10
 * @param {Array}  inputs.recentActions    - recent action history array
 *
 * @returns {Promise<string>} 'low' | 'medium' | 'high' | 'critical'
 */
export async function analyzeStressLevel(inputs) {
  try {
    const model = await loadOrInitModel();
    const features = extractFeatures(inputs);

    // Run inference inside tf.tidy() to auto-dispose tensors
    const result = tf.tidy(() => {
      const inputTensor = tf.tensor2d([features]); // shape: [1, 5]
      const prediction = model.predict(inputTensor); // shape: [1, 4]
      const scores = prediction.dataSync();          // Float32Array of 4 values

      const maxIndex = scores.indexOf(Math.max(...scores));
      const confidence = Math.round(scores[maxIndex] * 100);

      return { level: STRESS_LABELS[maxIndex], confidence, scores: Array.from(scores) };
    });

    console.log(`[StressML] Prediction: ${result.level} (${result.confidence}% confidence)`);
    return result.level;

  } catch (err) {
    console.warn('[StressML] ML prediction failed, using fallback:', err.message);
    return analyzeStressLevelFallback(inputs);
  }
}

/**
 * Same as analyzeStressLevel() but also returns confidence scores.
 * Useful for UI display or debugging.
 *
 * @param {object} inputs - same as analyzeStressLevel
 * @returns {Promise<{ level: string, confidence: number, scores: number[] }>}
 */
export async function analyzeStressLevelDetailed(inputs) {
  try {
    const model = await loadOrInitModel();
    const features = extractFeatures(inputs);

    const result = tf.tidy(() => {
      const inputTensor = tf.tensor2d([features]);
      const prediction = model.predict(inputTensor);
      const scores = prediction.dataSync();
      const maxIndex = scores.indexOf(Math.max(...scores));

      return {
        level: STRESS_LABELS[maxIndex],
        confidence: Math.round(scores[maxIndex] * 100),
        scores: {
          low: Math.round(scores[0] * 100),
          medium: Math.round(scores[1] * 100),
          high: Math.round(scores[2] * 100),
          critical: Math.round(scores[3] * 100)
        }
      };
    });

    return result;

  } catch (err) {
    console.warn('[StressML] Detailed prediction failed:', err.message);
    const level = analyzeStressLevelFallback(inputs);
    return { level, confidence: 50, scores: { low: 0, medium: 0, high: 0, critical: 0 } };
  }
}

/**
 * Train (or fine-tune) the model with new labeled data.
 * Call this after the user confirms/corrects a prediction to improve over time.
 *
 * @param {Array<{ features: number[], label: number[] }>} data - training samples
 * @param {object} options
 * @param {number} options.epochs  - training epochs (default: 30)
 * @param {boolean} options.silent - suppress console logs (default: false)
 * @returns {Promise<void>}
 */
export async function trainModel(data, { epochs = 30, silent = false } = {}) {
  if (!_model) _model = buildModel();

  const xs = tf.tensor2d(data.map(d => d.features)); // [N, 5]
  const ys = tf.tensor2d(data.map(d => d.label));     // [N, 4]

  if (!silent) console.log(`[StressML] Training on ${data.length} samples for ${epochs} epochs...`);

  await _model.fit(xs, ys, {
    epochs,
    validationSplit: 0.15,
    shuffle: true,
    callbacks: {
      onEpochEnd: (epoch, logs) => {
        if (!silent && epoch % 10 === 0) {
          console.log(`  Epoch ${epoch}: loss=${logs.loss?.toFixed(4)}, acc=${logs.acc?.toFixed(3)}`);
        }
      }
    }
  });

  xs.dispose();
  ys.dispose();

  // Persist trained model so it survives page refresh
  await _model.save(MODEL_STORAGE_KEY);
  if (!silent) console.log('[StressML] ✅ Model trained and saved to localStorage');
}

/**
 * Submit user feedback to improve the model.
 * Call this when the user taps "Was this right?" in the UI.
 *
 * @param {object}  inputs      - original inputs passed to analyzeStressLevel
 * @param {string}  actualLevel - correct stress level: 'low'|'medium'|'high'|'critical'
 * @returns {Promise<void>}
 */
export async function submitFeedback(inputs, actualLevel) {
  const features = extractFeatures(inputs);
  const labelIndex = STRESS_LABELS.indexOf(actualLevel);
  if (labelIndex === -1) throw new Error(`Invalid stress level: ${actualLevel}`);

  const oneHot = [0, 0, 0, 0];
  oneHot[labelIndex] = 1;

  // Fine-tune with a single corrected sample (5 epochs is enough for one point)
  await trainModel([{ features, label: oneHot }], { epochs: 5, silent: true });
  console.log(`[StressML] 📚 Feedback recorded: ${actualLevel}`);
}


/**
 * Original rule-based stress analysis.
 * Used as fallback if TensorFlow.js fails to load or predict.
 *
 * @param {object} inputs
 * @returns {string} stress level
 */
function analyzeStressLevelFallback(inputs) {
  const {
    userStressLevel = 5,
    lastBreakMinutes = 0,
    workHours = 0,
    moodScore = 5,
    recentActions = []
  } = inputs;

  let stressScore = userStressLevel;

  if (lastBreakMinutes > 120) stressScore += 2;
  else if (lastBreakMinutes > 60) stressScore += 1;

  if (workHours > 6) stressScore += 2;
  else if (workHours > 4) stressScore += 1;

  if (moodScore <= 3) stressScore += 2;
  else if (moodScore <= 5) stressScore += 1;

  const recentBreathingActions = recentActions.filter(a => a.type === 'breathing').length;
  if (recentBreathingActions >= 3) stressScore += 1;

  stressScore = Math.max(1, Math.min(10, stressScore));

  if (stressScore >= 9) return 'critical';
  if (stressScore >= 7) return 'high';
  if (stressScore >= 4) return 'medium';
  return 'low';
}

function getTimeOfDay() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 22) return 'evening';
  return 'night';
}

function getAvailableActions(stressLevel, timeOfDay, recentActions = []) {
  const allActions = Object.values(ACTIONS).flat();

  let available = allActions.filter(action =>
    action.stressLevel.includes(stressLevel) &&
    action.timeOfDay.includes(timeOfDay)
  );

  const recentIds = recentActions.slice(-3).map(a => a.id);
  available = available.filter(action => !recentIds.includes(action.id));

  return available;
}

function scoreAction(action, context) {
  const {
    stressLevel,
    timeOfDay,
    recentActions = [],
    userPreferences = {},
    consecutiveWorkMinutes = 0
  } = context;

  let score = 100;

  if (stressLevel === 'critical' && action.stressLevel.includes('critical')) score += 50;
  if (timeOfDay === 'morning' && action.type === 'movement') score += 20;
  if (timeOfDay === 'afternoon' && consecutiveWorkMinutes > 120) score += 30;
  if (timeOfDay === 'evening' && action.type === 'rest') score += 20;
  if (timeOfDay === 'night' && action.type === 'breathing') score += 25;

  const recentTypes = recentActions.slice(-3).map(a => a.type);
  if (!recentTypes.includes(action.type)) score += 15;

  if (userPreferences[action.type] === 'favorite') score += 30;
  if (userPreferences[action.type] === 'dislike') score -= 50;

  if (stressLevel === 'critical' && action.duration <= 2) score += 20;

  return score;
}

function generateReasoning(action, stressLevel, timeOfDay) {
  const reasons = [];

  if (stressLevel === 'critical') reasons.push('Your stress is very high right now');
  else if (stressLevel === 'high') reasons.push('You need immediate stress relief');
  else if (stressLevel === 'medium') reasons.push('Time for a quick reset');
  else reasons.push('Preventive wellness check');

  if (timeOfDay === 'morning') reasons.push('Morning energy boost needed');
  else if (timeOfDay === 'afternoon') reasons.push('Afternoon slump prevention');
  else if (timeOfDay === 'evening') reasons.push('Evening wind-down time');
  else reasons.push('Late night stress relief');

  reasons.push(`${action.duration} minute intervention`);
  return reasons.join(' • ');
}


/**
 *
 *
 * @param {object} context
 * @returns {Promise<object>} best action with metadata
 */
export async function getDoThisNowAction(context) {
  const {
    userStressLevel = 5,
    lastBreakMinutes = 0,
    workHours = 0,
    moodScore = 5,
    recentActions = [],
    userPreferences = {},
    consecutiveWorkMinutes = 0
  } = context;
  console.log(context,"----context")

  const stressLevel = await analyzeStressLevel({
    userStressLevel,
    lastBreakMinutes,
    workHours,
    moodScore,
    recentActions
  });

  const timeOfDay = getTimeOfDay();
  const availableActions = getAvailableActions(stressLevel, timeOfDay, recentActions);

  if (availableActions.length === 0) {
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

  scoredActions.sort((a, b) => b.score - a.score);
  const bestAction = scoredActions[0];

  return {
    ...bestAction,
    stressLevel,
    timeOfDay,
    confidence: Math.min(100, Math.round((bestAction.score / 200) * 100)),
    reasoning: generateReasoning(bestAction, stressLevel, timeOfDay)
  };
}

export function detectPatterns(actionHistory) {
  if (actionHistory.length < 5) return null;

  const last24Hours = actionHistory.filter(a => {
    const hoursSince = (Date.now() - a.timestamp) / (1000 * 60 * 60);
    return hoursSince <= 24;
  });

  if (last24Hours.length >= 8) {
    return {
      type: 'high-frequency',
      message: "You've needed many interventions today. Consider taking a longer break.",
      severity: 'warning'
    };
  }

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

export function getProactiveSuggestion(context) {
  const { lastActionMinutes = 0, consecutiveWorkMinutes = 0 } = context;

  if (consecutiveWorkMinutes >= 90 && lastActionMinutes >= 90) {
    return {
      trigger: 'work-duration',
      message: "You've been working for 90+ minutes",
      urgency: 'high'
    };
  }

  if (consecutiveWorkMinutes >= 60 && lastActionMinutes >= 60) {
    return {
      trigger: 'work-duration',
      message: 'Time for a quick break',
      urgency: 'medium'
    };
  }

  return null;
}

/**
 * Preload the model in the background so the first prediction is fast.
 * Call this in your app's useEffect on mount.
 *
 * @returns {Promise<void>}
 */
export async function preloadModel() {
  await loadOrInitModel();
}

/**
 * Reset and retrain the model from scratch using bootstrap data.
 * Useful if the model has drifted or a user wants a fresh start.
 *
 * @returns {Promise<void>}
 */
export async function resetModel() {
  _model = buildModel();
  await trainModel(BOOTSTRAP_TRAINING_DATA, { epochs: 80 });
  console.log('[StressML] 🔄 Model reset and retrained');
}

/**
 * Get current model summary for debugging.
 * @returns {void}
 */
export function printModelSummary() {
  if (_model) {
    _model.summary();
  } else {
    console.log('[StressML] Model not loaded yet. Call preloadModel() first.');
  }
}


const aiDecisionEngine = {
  getDoThisNowAction,
  analyzeStressLevel,
  analyzeStressLevelDetailed,
  trainModel,
  submitFeedback,
  detectPatterns,
  getProactiveSuggestion,
  preloadModel,
  resetModel,
  printModelSummary,
  STRESS_LABELS,
  BOOTSTRAP_TRAINING_DATA
};

export default aiDecisionEngine;