import { Play, Pause, Square, Target, Zap } from "lucide-react";
import { useState, useEffect } from "react";

export default function FocusMode() {
  const [isActive, setIsActive] = useState(false);
  const [task, setTask] = useState("");
  const [showTaskInput, setShowTaskInput] = useState(true);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [focusScore, setFocusScore] = useState(0);
  const [streak] = useState(3);
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [showStatsModal, setShowStatsModal] = useState(false);
  const [showChallengeModal, setShowChallengeModal] = useState(false);
  const [distractionsBlocked, setDistractionsBlocked] = useState(false);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
        setFocusScore(focusScore + 0.1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      setIsActive(false);
    }
  }, [isActive, timeLeft, focusScore]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const startFocus = () => {
    if (task.trim()) {
      setShowTaskInput(false);
      setIsActive(true);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold tracking-tight">Focus Mode</h1>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-full bg-orange-500/20 px-4 py-2 text-orange-400">
            <Zap size={16} />
            <span className="font-semibold">{streak} day streak</span>
          </div>
        </div>
      </div>

      {showTaskInput ? (
        <div className="rounded-[24px] bg-gradient-to-br from-violet-500/75 to-indigo-400/75 backdrop-blur-xl p-8 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="text-center">
            <div className="text-[48px]">🎯</div>
            <h2 className="mt-4 text-[28px] font-semibold">What are you working on today?</h2>
            <input
              type="text"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && startFocus()}
              placeholder="e.g., Write project proposal..."
              className="mt-6 w-full rounded-full border-2 border-white/30 bg-white/20 px-6 py-4 text-center text-[18px] text-white placeholder:text-white/60 outline-none focus:border-white/50"
            />
            <button
              onClick={startFocus}
              disabled={!task.trim()}
              className="mt-6 rounded-full bg-white/20 px-8 py-3 text-[18px] font-medium transition hover:bg-white/30 disabled:opacity-50"
            >
              Start Focus Session
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-[24px] bg-gradient-to-br from-violet-500/75 to-indigo-400/75 backdrop-blur-xl p-8 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="text-center">
            <div className="text-[18px] text-white/80">Working on</div>
            <div className="mt-2 text-[24px] font-semibold">{task}</div>
            <div className="mt-8 text-[96px] font-bold leading-none">
              {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
            </div>
            <div className="mt-4 text-[18px] text-white/80">Pomodoro Timer</div>
            
            <div className="mt-8 flex justify-center gap-4">
              <button
                onClick={() => setIsActive(!isActive)}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 transition hover:bg-white/30"
              >
                {isActive ? <Pause size={28} /> : <Play size={28} />}
              </button>
              <button
                onClick={() => {
                  setIsActive(false);
                  setShowTaskInput(true);
                  setTimeLeft(25 * 60);
                }}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 transition hover:bg-white/30"
              >
                <Square size={28} />
              </button>
            </div>

            {isActive && (
              <div className="mt-6 rounded-2xl bg-white/10 p-4">
                <div className="text-sm text-white/70">💡 AI Tip: Stay focused! Switching tabs will affect your score.</div>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="rounded-[22px] bg-white/3 backdrop-blur-xl p-5 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
          <div className="flex items-center gap-2 text-white/80">
            <Target size={20} />
            Focus Score
          </div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">{Math.round(focusScore)}</div>
          <div className="mt-2 text-sm text-white/70">This session</div>
        </div>
        <div className="rounded-[22px] bg-white/3 backdrop-blur-xl p-5 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
          <div className="text-white/80">Sessions Today</div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">2</div>
          <div className="mt-2 text-sm text-white/70">50 min total</div>
        </div>
        <div className="rounded-[22px] bg-white/3 backdrop-blur-xl p-5 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
          <div className="text-white/80">Level</div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">7</div>
          <div className="mt-2 text-sm text-white/70">250 XP to next</div>
        </div>
      </div>

      <div className="rounded-[24px] bg-white/3 backdrop-blur-xl p-6 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
        <div className="mb-4 text-[18px] font-medium">Focus Actions</div>
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          <button 
            onClick={() => setShowGoalModal(true)}
            className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20 hover:bg-white/10"
          >
            <div className="text-[32px]">🎯</div>
            <div className="text-sm">Set Goal</div>
          </button>
          <button 
            onClick={() => setDistractionsBlocked(!distractionsBlocked)}
            className={`flex flex-col items-center gap-3 rounded-2xl border p-4 transition ${
              distractionsBlocked 
                ? "border-green-400 bg-green-500/20" 
                : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10"
            }`}
          >
            <div className="text-[32px]">🚫</div>
            <div className="text-sm">{distractionsBlocked ? "Blocking Active" : "Block Distractions"}</div>
          </button>
          <button 
            onClick={() => setShowStatsModal(true)}
            className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20 hover:bg-white/10"
          >
            <div className="text-[32px]">📊</div>
            <div className="text-sm">Focus Stats</div>
          </button>
          <button 
            onClick={() => setShowChallengeModal(true)}
            className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20 hover:bg-white/10"
          >
            <div className="text-[32px]">🔥</div>
            <div className="text-sm">Start Challenge</div>
          </button>
        </div>
      </div>

      {/* Set Goal Modal */}
      {showGoalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[24px] bg-black/20 backdrop-blur-xl p-8 shadow-2xl">
            <h3 className="text-[24px] font-semibold">Set Your Goal</h3>
            <input
              type="text"
              placeholder="e.g., Complete 3 focus sessions today"
              className="mt-4 w-full rounded-full border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/40"
            />
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowGoalModal(false)}
                className="flex-1 rounded-full border border-white/10 py-3 transition hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowGoalModal(false)}
                className="flex-1 rounded-full bg-gradient-to-r from-orange-500/75 to-orange-400/75 py-3 transition hover:brightness-105"
              >
                Save Goal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Focus Stats Modal */}
      {showStatsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-[24px] bg-black/20 backdrop-blur-xl p-8 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-[24px] font-semibold">Focus Statistics</h3>
              <button onClick={() => setShowStatsModal(false)} className="text-white/70 hover:text-white">✕</button>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/5 p-4">
                <div className="text-sm text-white/60">Total Focus Time</div>
                <div className="mt-1 text-[32px] font-bold">12.5h</div>
                <div className="text-sm text-white/60">This week</div>
              </div>
              <div className="rounded-2xl bg-white/5 p-4">
                <div className="text-sm text-white/60">Interruptions</div>
                <div className="mt-1 text-[32px] font-bold">3</div>
                <div className="text-sm text-white/60">Today</div>
              </div>
              <div className="rounded-2xl bg-white/5 p-4">
                <div className="text-sm text-white/60">Best Focus Time</div>
                <div className="mt-1 text-[32px] font-bold">9-11 AM</div>
                <div className="text-sm text-white/60">Peak hours</div>
              </div>
              <div className="rounded-2xl bg-white/5 p-4">
                <div className="text-sm text-white/60">Avg Session</div>
                <div className="mt-1 text-[32px] font-bold">42 min</div>
                <div className="text-sm text-white/60">Duration</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Challenge Modal */}
      {showChallengeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[24px] bg-gradient-to-br from-orange-500/75 to-orange-400/75 backdrop-blur-xl p-8 shadow-2xl">
            <div className="text-center">
              <div className="text-[64px]">🔥</div>
              <h3 className="mt-4 text-[28px] font-semibold">25-Minute Challenge</h3>
              <p className="mt-2 text-white/90">No distractions. Pure focus. Can you do it?</p>
              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setShowChallengeModal(false)}
                  className="flex-1 rounded-full border-2 border-white/30 py-3 transition hover:bg-white/20"
                >
                  Maybe Later
                </button>
                <button
                  onClick={() => {
                    setShowChallengeModal(false);
                    setShowTaskInput(false);
                    setIsActive(true);
                    setTask("25-Minute Focus Challenge");
                  }}
                  className="flex-1 rounded-full bg-white/20 py-3 transition hover:bg-white/30"
                >
                  Start Now!
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}








