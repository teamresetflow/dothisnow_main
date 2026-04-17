import { useState, useEffect } from "react";
import { Play, RefreshCw, TrendingUp, Clock, Zap } from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { format } from "date-fns";
import aiPredictor from "../utils/aiPredictor";
import { getDoThisNowAction, detectPatterns } from "../utils/aiDecisionEngine";

export default function DoThisNow() {
  const [stressLevel, setStressLevel] = useState(5);
  const [currentAction, setCurrentAction] = useState(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [actionHistory, setActionHistory] = useState([]);
  const [showStressInput, setShowStressInput] = useState(true);
  const [moodScore] = useState(5);
  const [workHours] = useState(0);
  const [pattern, setPattern] = useState(null);
  const [aiRecommendation, setAiRecommendation] = useState(null);

  // Load action history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('actionHistory');
    if (saved) {
      setActionHistory(JSON.parse(saved));
    }
  }, []);

  // Detect patterns and get AI recommendation
  useEffect(() => {
    if (actionHistory.length > 0) {
      const detectedPattern = detectPatterns(actionHistory);
      setPattern(detectedPattern);
      
      // Get AI recommendation based on current state
      const recommendation = aiPredictor.recommendNextAction({
        sitting_minutes: workHours * 60,
        hydration_cups: 3,
        last_break_minutes_ago: actionHistory.length > 0 
          ? Math.floor((Date.now() - actionHistory[actionHistory.length - 1].timestamp) / (1000 * 60))
          : 120
      });
      setAiRecommendation(recommendation);
    }
  }, [actionHistory, workHours]);

  // Timer countdown
  const completeAction = () => {
    setIsExecuting(false);
    
    // Save to history
    const newHistory = [
      ...actionHistory,
      {
        ...currentAction,
        timestamp: Date.now(),
        completed: true
      }
    ];
    setActionHistory(newHistory);
    localStorage.setItem('actionHistory', JSON.stringify(newHistory));

    // Show success notification
    toast.success(`Great job! ${currentAction.title} completed!`, {
      icon: currentAction.emoji,
      duration: 3000
    });

    // Reset
    setCurrentAction(null);
    setShowStressInput(true);
  };

  useEffect(() => {
    if (isExecuting && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && isExecuting) {
      completeAction();
    }
  }, [isExecuting, timeLeft, completeAction]);

  // Get AI recommendation
  const getRecommendation = () => {
    const lastAction = actionHistory[actionHistory.length - 1];
    const lastBreakMinutes = lastAction 
      ? Math.floor((Date.now() - lastAction.timestamp) / (1000 * 60))
      : 120;

    const context = {
      userStressLevel: stressLevel,
      lastBreakMinutes,
      workHours,
      moodScore,
      recentActions: actionHistory.slice(-5),
      consecutiveWorkMinutes: workHours * 60
    };

    const action = getDoThisNowAction(context);
    setCurrentAction(action);
    setShowStressInput(false);
  };

  // Start executing action
  const startAction = () => {
    if (currentAction) {
      setIsExecuting(true);
      setTimeLeft(currentAction.duration * 60); // Convert to seconds
    }
  };

  // Skip action
  const skipAction = () => {
    setIsExecuting(false);
    setTimeLeft(0);
    
    // Save as skipped
    const newHistory = [
      ...actionHistory,
      {
        ...currentAction,
        timestamp: Date.now(),
        completed: false,
        skipped: true
      }
    ];
    setActionHistory(newHistory);
    localStorage.setItem('actionHistory', JSON.stringify(newHistory));

    // Get new recommendation
    getRecommendation();
  };

  // Refresh - get new recommendation with same stress level
  const refreshRecommendation = () => {
    const lastAction = actionHistory[actionHistory.length - 1];
    const lastBreakMinutes = lastAction 
      ? Math.floor((Date.now() - lastAction.timestamp) / (1000 * 60))
      : 120;

    const context = {
      userStressLevel: stressLevel,
      lastBreakMinutes,
      workHours,
      moodScore,
      recentActions: actionHistory.slice(-5),
      consecutiveWorkMinutes: workHours * 60
    };

    const action = getDoThisNowAction(context);
    setCurrentAction(action);
  };

  // Clear all history and reset
  const clearHistory = () => {
    setActionHistory([]);
    localStorage.removeItem('actionHistory');
    setCurrentAction(null);
    setShowStressInput(true);
    setIsExecuting(false);
    setTimeLeft(0);
    setPattern(null);
  };

  // Quick stress buttons
  const quickStressSelect = (level, label) => {
    setStressLevel(level);
    setTimeout(() => {
      const context = {
        userStressLevel: level,
        lastBreakMinutes: 60,
        workHours,
        moodScore,
        recentActions: actionHistory.slice(-5),
        consecutiveWorkMinutes: workHours * 60
      };
      const action = getDoThisNowAction(context);
      setCurrentAction(action);
      setShowStressInput(false);
    }, 300);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${String(secs).padStart(2, '0')}`;
  };

  const getStressColor = (level) => {
    if (level <= 3) return 'from-green-400/75 to-emerald-300/75';
    if (level <= 5) return 'from-yellow-400/75 to-orange-300/75';
    if (level <= 7) return 'from-orange-400/80 to-red-300/80';
    return 'from-red-500/85 to-pink-400/85';
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[24px] font-bold tracking-tight">MindFit</h1>
          <p className="text-white/60 text-sm">AI-powered mental fitness engine</p>
        </div>
        {actionHistory.length > 0 && (
          <button
            onClick={clearHistory}
            className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-[14px] font-medium transition hover:bg-red-500/20"
          >
            <RefreshCw size={16} />
            Clear History
          </button>
        )}
      </div>

      {/* AI Recommendation Banner */}
      {aiRecommendation && aiRecommendation.priority !== 'low' && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-[20px] p-4 backdrop-blur-lg ${
            aiRecommendation.priority === 'high'
              ? 'bg-gradient-to-br from-red-500/85 to-pink-400/85'
              : 'bg-gradient-to-br from-orange-400/85 to-yellow-300/85'
          } shadow-[0_12px_30px_rgba(0,0,0,0.22)]`}
        >
          <div className="flex items-center gap-3">
            <div className="text-[24px]">🤖</div>
            <div>
              <div className="font-semibold text-sm">AI Recommendation</div>
              <div className="text-xs text-white/90">{aiRecommendation.message}</div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Pattern Warning */}
      {pattern && (
        <div className={`rounded-[20px] p-4 backdrop-blur-lg ${
          pattern.severity === 'critical' 
            ? 'bg-gradient-to-br from-red-500/85 to-pink-400/85' 
            : 'bg-gradient-to-br from-orange-400/85 to-yellow-300/85'
        } shadow-[0_12px_30px_rgba(0,0,0,0.22)]`}>
          <div className="flex items-center gap-3">
            <div className="text-[24px]">⚠️</div>
            <div>
              <div className="font-semibold text-sm">Pattern Detected</div>
              <div className="text-xs text-white/90">{pattern.message}</div>
            </div>
          </div>
        </div>
      )}

      {/* Main Action Card */}
      {showStressInput ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-[20px] bg-gradient-to-br from-violet-500/20 to-indigo-400/20 backdrop-blur-lg backdrop-blur-xl p-8 shadow-[0_12px_30px_rgba(0,0,0,0.22)]"
        >
          <div className="text-center">
            <div className="text-[48px]">💭</div>
            <h2 className="mt-3 text-[24px] font-bold">How are you feeling?</h2>
            <p className="mt-2 text-[14px] text-white/90">Tell me your stress level, I'll tell you what to do.</p>

            {/* Quick Stress Buttons */}
            <div className="mt-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
              <button
                onClick={() => quickStressSelect(2, 'Calm')}
                className="flex flex-col items-center gap-2 rounded-xl border-2 border-white/30 bg-white/25 backdrop-blur-xl p-4 transition hover:bg-white/35"
              >
                <div className="text-[36px]">😌</div>
                <div className="font-medium text-sm">Calm</div>
              </button>
              <button
                onClick={() => quickStressSelect(5, 'Moderate')}
                className="flex flex-col items-center gap-2 rounded-xl border-2 border-white/30 bg-white/25 backdrop-blur-xl p-4 transition hover:bg-white/35"
              >
                <div className="text-[36px]">🙂</div>
                <div className="font-medium text-sm">Moderate</div>
              </button>
              <button
                onClick={() => quickStressSelect(7, 'Stressed')}
                className="flex flex-col items-center gap-2 rounded-xl border-2 border-white/30 bg-white/25 backdrop-blur-xl p-4 transition hover:bg-white/35"
              >
                <div className="text-[36px]">😓</div>
                <div className="font-medium text-sm">Stressed</div>
              </button>
              <button
                onClick={() => quickStressSelect(9, 'Critical')}
                className="flex flex-col items-center gap-2 rounded-xl border-2 border-white/30 bg-white/25 backdrop-blur-xl p-4 transition hover:bg-white/35"
              >
                <div className="text-[36px]">😰</div>
                <div className="font-medium text-sm">Critical</div>
              </button>
            </div>

            {/* Advanced Input */}
            <div className="mt-6 rounded-xl bg-white/10 backdrop-blur-sm p-4">
              <div className="text-left">
                <label className="text-xs text-white/80">Stress Level: {stressLevel}/10</label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={stressLevel}
                  onChange={(e) => setStressLevel(Number(e.target.value))}
                  className="mt-2 w-full"
                />
              </div>
              <button
                onClick={getRecommendation}
                className="mt-4 w-full rounded-full bg-white/20 backdrop-blur-sm py-3 text-[14px] font-semibold transition hover:bg-white/30"
              >
                Get AI Recommendation
              </button>
            </div>
          </div>
        </motion.div>
      ) : currentAction && !isExecuting ? (
        // Show Action
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`rounded-[20px] bg-gradient-to-br ${getStressColor(stressLevel)} backdrop-blur-md p-8 shadow-[0_12px_30px_rgba(0,0,0,0.22)]`}
        >
          <div className="text-center">
            <div className="text-[64px]">{currentAction.emoji}</div>
            <h2 className="mt-3 text-[28px] font-bold">{currentAction.title}</h2>
            <p className="mt-3 text-[16px] text-white/90">{currentAction.instruction}</p>
            
            <div className="mt-4 flex items-center justify-center gap-2 text-white/80">
              <Clock size={18} />
              <span className="text-[14px]">{currentAction.duration} minute{currentAction.duration > 1 ? 's' : ''}</span>
            </div>

            <div className="mt-4 rounded-xl bg-white/20 backdrop-blur-sm p-3">
              <div className="text-xs text-white/90">
                <strong>Why this?</strong> {currentAction.reasoning}
              </div>
              <div className="mt-1 text-xs text-white/80">
                AI Confidence: {currentAction.confidence}%
              </div>
            </div>

            <div className="mt-6 flex justify-center gap-3">
              <button
                onClick={startAction}
                className="flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-sm px-6 py-3 text-[14px] font-semibold transition hover:bg-white/30"
              >
                <Play size={18} />
                Do This Now
              </button>
              <button
                onClick={refreshRecommendation}
                className="flex items-center gap-2 rounded-full border-2 border-white/30 bg-white/10 backdrop-blur-sm px-6 py-3 text-[14px] font-semibold transition hover:bg-white/20"
              >
                <RefreshCw size={18} />
                Different Action
              </button>
            </div>
          </div>
        </motion.div>
      ) : isExecuting ? (
        // Executing Action
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-[20px] bg-gradient-to-br from-green-400/20 to-emerald-300/20 backdrop-blur-lg backdrop-blur-xl p-8 shadow-[0_12px_30px_rgba(0,0,0,0.22)]"
        >
          <div className="text-center">
            <div className="text-[64px] animate-pulse">{currentAction.emoji}</div>
            <h2 className="mt-3 text-[28px] font-bold">{currentAction.title}</h2>
            
            <div className="mt-6 text-[64px] font-bold leading-none">
              {formatTime(timeLeft)}
            </div>
            
            <p className="mt-4 text-[16px] text-white/90">{currentAction.instruction}</p>

            <div className="mt-6 flex justify-center gap-3">
              <button
                onClick={completeAction}
                className="rounded-full bg-white/20 backdrop-blur-sm px-6 py-3 text-[14px] font-semibold transition hover:bg-white/30"
              >
                ✓ Done Early
              </button>
              <button
                onClick={skipAction}
                className="rounded-full border-2 border-white/30 bg-white/10 backdrop-blur-sm px-6 py-3 text-[14px] font-semibold transition hover:bg-white/20"
              >
                Skip & Get New
              </button>
            </div>
          </div>
        </motion.div>
      ) : null}

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="rounded-[18px] bg-white/3 backdrop-blur-xl p-4 shadow-[0_12px_30px_rgba(0,0,0,0.2)]">
          <div className="flex items-center gap-2 text-white/80 text-sm">
            <Zap size={18} />
            Today's Actions
          </div>
          <div className="mt-1 text-[32px] font-semibold tracking-tight">
            {actionHistory.filter(a => {
              const today = new Date().setHours(0,0,0,0);
              return a.timestamp >= today;
            }).length}
          </div>
          <div className="mt-1 text-xs text-white/70">interventions completed</div>
        </div>
        
        <div className="rounded-[18px] bg-white/3 backdrop-blur-xl p-4 shadow-[0_12px_30px_rgba(0,0,0,0.2)]">
          <div className="flex items-center gap-2 text-white/80 text-sm">
            <TrendingUp size={18} />
            Completion Rate
          </div>
          <div className="mt-1 text-[32px] font-semibold tracking-tight">
            {actionHistory.length > 0 
              ? Math.round((actionHistory.filter(a => a.completed).length / actionHistory.length) * 100)
              : 0}%
          </div>
          <div className="mt-1 text-xs text-white/70">actions completed</div>
        </div>
        
        <div className="rounded-[18px] bg-white/3 backdrop-blur-xl p-4 shadow-[0_12px_30px_rgba(0,0,0,0.2)]">
          <div className="text-white/80 text-sm">Total Time</div>
          <div className="mt-1 text-[32px] font-semibold tracking-tight">
            {actionHistory.reduce((sum, a) => sum + (a.completed ? a.duration : 0), 0)}
          </div>
          <div className="mt-1 text-xs text-white/70">minutes invested</div>
        </div>
      </div>

      {/* Recent Actions */}
      {actionHistory.length > 0 && (
        <div className="rounded-[20px] bg-white/3 backdrop-blur-xl p-4 shadow-[0_12px_30px_rgba(0,0,0,0.2)]">
          <div className="mb-3 text-[16px] font-medium">Recent Actions</div>
          <div className="space-y-2">
            {actionHistory.slice(-3).reverse().map((action, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 rounded-xl bg-white/10 backdrop-blur-sm p-3"
              >
                <div className="text-[24px]">{action.emoji}</div>
                <div className="flex-1">
                  <div className="font-medium text-sm">{action.title}</div>
                  <div className="text-xs text-white/60">
                    {format(new Date(action.timestamp), 'h:mm a')} • {action.duration} min
                  </div>
                </div>
                <div className={`text-xs ${action.completed ? 'text-green-400' : 'text-orange-400'}`}>
                  {action.completed ? '✓ Done' : '⊘ Skipped'}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}







