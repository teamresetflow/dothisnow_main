// TODO [FULL-STACK ENGINEER - TASK 1]: Connect this component to backend API
// Current implementation uses mock data
// Your task: Integrate with backend /api/goals endpoints
//
// Requirements:
// - Implement full CRUD operations
// - Add loading and error states
// - Display real data from database
// - Handle edge cases
//
// Available API endpoints:
// GET    /api/goals
// POST   /api/goals
// PUT    /api/goals/:id
// DELETE /api/goals/:id

import { Plus, Target, TrendingUp, CheckCircle2 } from "lucide-react";
import { useState } from "react";

const initialGoals = [
  {
    id: 1,
    title: "Sit less than 6 hours daily",
    current: 5.2,
    target: 6,
    unit: "hours",
    progress: 87,
    status: "on-track",
    icon: "🪑",
    color: "from-violet-500/75 to-indigo-400/75",
  },
  {
    id: 2,
    title: "Drink 2L water daily",
    current: 1.5,
    target: 2,
    unit: "liters",
    progress: 75,
    status: "on-track",
    icon: "💧",
    color: "from-cyan-500/75 to-sky-400/75",
  },
  {
    id: 3,
    title: "Take 10 breaks daily",
    current: 8,
    target: 10,
    unit: "breaks",
    progress: 80,
    status: "on-track",
    icon: "⏸️",
    color: "from-orange-400/75 to-pink-400/75",
  },
  {
    id: 4,
    title: "Improve posture score to 90",
    current: 87,
    target: 90,
    unit: "score",
    progress: 97,
    status: "almost",
    icon: "📊",
    color: "from-violet-400/75 to-fuchsia-400/75",
  },
  {
    id: 5,
    title: "30 minutes movement daily",
    current: 22,
    target: 30,
    unit: "minutes",
    progress: 73,
    status: "behind",
    icon: "🏃",
    color: "from-green-400/75 to-emerald-400/75",
  },
  {
    id: 6,
    title: "Complete all eye rest breaks",
    current: 5,
    target: 6,
    unit: "breaks",
    progress: 83,
    status: "on-track",
    icon: "👁️",
    color: "from-yellow-400/75 to-orange-400/75",
  },
];

const goalIcons = ["🪑", "💧", "⏸️", "📊", "🏃", "👁️", "🧘", "🍎", "😴", "💪", "🎯", "⚡"];
const goalColors = [
  "from-violet-500/75 to-indigo-400/75",
  "from-cyan-500/75 to-sky-400/75",
  "from-orange-400/75 to-pink-400/75",
  "from-violet-400/75 to-fuchsia-400/75",
  "from-green-400/75 to-emerald-400/75",
  "from-yellow-400/75 to-orange-400/75",
];

export default function Goals() {
  const [goals, setGoals] = useState(initialGoals);
  const [showNewGoal, setShowNewGoal] = useState(false);
  const [showGoalControl, setShowGoalControl] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [newGoal, setNewGoal] = useState({
    title: "",
    current: 0,
    target: 10,
    unit: "times",
    icon: "🎯",
    color: "from-violet-500/75 to-indigo-400/75"
  });

  const handleCreateGoal = () => {
    if (newGoal.title && newGoal.target > 0) {
      const goal = {
        id: Date.now(),
        ...newGoal,
        progress: Math.round((newGoal.current / newGoal.target) * 100),
        status: newGoal.current >= newGoal.target ? "completed" : 
                newGoal.current >= newGoal.target * 0.9 ? "almost" :
                newGoal.current >= newGoal.target * 0.5 ? "on-track" : "behind"
      };
      setGoals([...goals, goal]);
      setNewGoal({
        title: "",
        current: 0,
        target: 10,
        unit: "times",
        icon: "🎯",
        color: "from-violet-500/75 to-indigo-400/75"
      });
      setShowNewGoal(false);
    }
  };

  const handleGoalClick = (goal) => {
    setSelectedGoal(goal);
    setShowGoalControl(true);
  };

  const incrementGoal = () => {
    if (selectedGoal.current < selectedGoal.target) {
      const newCurrent = selectedGoal.current + 1;
      const newProgress = Math.round((newCurrent / selectedGoal.target) * 100);
      const updated = goals.map(g => 
        g.id === selectedGoal.id 
          ? { ...g, current: newCurrent, progress: newProgress }
          : g
      );
      setGoals(updated);
      setSelectedGoal({ ...selectedGoal, current: newCurrent, progress: newProgress });
    }
  };

  const decrementGoal = () => {
    if (selectedGoal.current > 0) {
      const newCurrent = selectedGoal.current - 1;
      const newProgress = Math.round((newCurrent / selectedGoal.target) * 100);
      const updated = goals.map(g => 
        g.id === selectedGoal.id 
          ? { ...g, current: newCurrent, progress: newProgress }
          : g
      );
      setGoals(updated);
      setSelectedGoal({ ...selectedGoal, current: newCurrent, progress: newProgress });
    }
  };

  const resetGoal = () => {
    const updated = goals.map(g => 
      g.id === selectedGoal.id 
        ? { ...g, current: 0, progress: 0 }
        : g
    );
    setGoals(updated);
    setSelectedGoal({ ...selectedGoal, current: 0, progress: 0 });
  };

  const removeGoal = () => {
    const updated = goals.filter(g => g.id !== selectedGoal.id);
    setGoals(updated);
    setShowGoalControl(false);
    setSelectedGoal(null);
  };
  const completedGoals = goals.filter((g) => g.progress >= 100).length;
  const avgProgress = Math.round(goals.reduce((sum, g) => sum + g.progress, 0) / goals.length);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold tracking-tight">Health Goals</h1>
        <button 
          onClick={() => setShowNewGoal(true)}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-orange-500/75 to-orange-400/75 px-5 text-white shadow-[0_12px_35px_rgba(255,113,59,0.28)] transition hover:brightness-105"
        >
          <Plus size={18} />
          New Goal
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="rounded-[22px] bg-gradient-to-br from-violet-500/75 to-indigo-400/75 backdrop-blur-xl backdrop-blur-xl p-5 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="flex items-center gap-2 text-white/80">
            <Target size={20} />
            Active Goals
          </div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">{goals.length}</div>
          <div className="mt-2 text-sm text-white/70">Tracking now</div>
        </div>
        <div className="rounded-[22px] bg-gradient-to-br from-cyan-500/75 to-sky-400/75 backdrop-blur-xl backdrop-blur-xl p-5 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="flex items-center gap-2 text-white/80">
            <CheckCircle2 size={20} />
            Completed Today
          </div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">{completedGoals}</div>
          <div className="mt-2 text-sm text-white/70">Goals achieved</div>
        </div>
        <div className="rounded-[22px] bg-gradient-to-br from-orange-400/75 to-pink-400/75 backdrop-blur-xl backdrop-blur-xl p-5 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="flex items-center gap-2 text-white/80">
            <TrendingUp size={20} />
            Average Progress
          </div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">{avgProgress}%</div>
          <div className="mt-2 text-sm text-white/70">Across all goals</div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {goals.map((goal) => (
          <button
            key={goal.id}
            onClick={() => handleGoalClick(goal)}
            className={`rounded-[24px] bg-gradient-to-br ${goal.color} backdrop-blur-xl p-6 shadow-[0_18px_50px_rgba(0,0,0,0.22)] transition hover:brightness-105 cursor-pointer text-left`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="text-[40px]">{goal.icon}</div>
                <div>
                  <div className="text-[18px] font-semibold">{goal.title}</div>
                  <div className="mt-1 text-white/80">
                    {goal.current} / {goal.target} {goal.unit}
                  </div>
                </div>
              </div>
              {goal.status === "almost" && (
                <div className="rounded-full bg-white/20 px-3 py-1 text-sm">Almost!</div>
              )}
            </div>

            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span>Progress</span>
                <span className="font-semibold">{goal.progress}%</span>
              </div>
              <div className="h-3 rounded-full bg-white/20">
                <div
                  className="h-3 rounded-full bg-white/90 transition-all"
                  style={{ width: `${Math.min(goal.progress, 100)}%` }}
                />
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 text-sm text-white/80">
              {goal.status === "on-track" && (
                <>
                  <TrendingUp size={16} />
                  <span>On track</span>
                </>
              )}
              {goal.status === "behind" && (
                <>
                  <Target size={16} />
                  <span>Need more effort</span>
                </>
              )}
              {goal.status === "almost" && (
                <>
                  <CheckCircle2 size={16} />
                  <span>Almost there!</span>
                </>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* New Goal Modal */}
      {showNewGoal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-[24px] bg-black/20 backdrop-blur-xl p-8 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-[24px] font-semibold">Create New Goal</h3>
              <button onClick={() => setShowNewGoal(false)} className="text-white/70 hover:text-white">✕</button>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <label className="text-sm text-white/60">Goal Title</label>
                <input
                  type="text"
                  value={newGoal.title}
                  onChange={(e) => setNewGoal({...newGoal, title: e.target.value})}
                  placeholder="e.g., Walk 10,000 steps daily"
                  className="mt-2 w-full rounded-full border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/40"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-sm text-white/60">Current</label>
                  <input
                    type="number"
                    value={newGoal.current}
                    onChange={(e) => setNewGoal({...newGoal, current: Number(e.target.value)})}
                    className="mt-2 w-full rounded-full border border-white/10 bg-white/5 px-4 py-3 text-white outline-none"
                    min="0"
                  />
                </div>
                <div>
                  <label className="text-sm text-white/60">Target</label>
                  <input
                    type="number"
                    value={newGoal.target}
                    onChange={(e) => setNewGoal({...newGoal, target: Number(e.target.value)})}
                    className="mt-2 w-full rounded-full border border-white/10 bg-white/5 px-4 py-3 text-white outline-none"
                    min="1"
                  />
                </div>
                <div>
                  <label className="text-sm text-white/60">Unit</label>
                  <input
                    type="text"
                    value={newGoal.unit}
                    onChange={(e) => setNewGoal({...newGoal, unit: e.target.value})}
                    placeholder="steps"
                    className="mt-2 w-full rounded-full border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/40"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm text-white/60">Choose Icon</label>
                <div className="mt-2 grid grid-cols-6 gap-2">
                  {goalIcons.map(icon => (
                    <button
                      key={icon}
                      onClick={() => setNewGoal({...newGoal, icon})}
                      className={`flex h-12 w-12 items-center justify-center rounded-xl border-2 text-[24px] transition ${
                        newGoal.icon === icon ? "border-orange-400 bg-orange-500/20" : "border-white/10 bg-white/5 hover:border-white/20"
                      }`}
                    >
                      {icon}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm text-white/60">Choose Color</label>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {goalColors.map(color => (
                    <button
                      key={color}
                      onClick={() => setNewGoal({...newGoal, color})}
                      className={`h-12 rounded-xl border-2 bg-gradient-to-br ${color} transition ${
                        newGoal.color === color ? "border-white scale-105" : "border-white/10"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-violet-500/20 p-4">
                <div className="text-sm text-violet-300">
                  💡 Tip: Set realistic goals that you can achieve consistently
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowNewGoal(false)}
                className="flex-1 rounded-full border border-white/10 py-3 transition hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateGoal}
                disabled={!newGoal.title || newGoal.target <= 0}
                className="flex-1 rounded-full bg-gradient-to-r from-orange-500/75 to-orange-400/75 py-3 transition hover:brightness-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Create Goal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Goal Control Modal */}
      {showGoalControl && selectedGoal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[24px] bg-black/20 backdrop-blur-xl p-8 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-[24px] font-semibold">Control Goal</h3>
              <button onClick={() => setShowGoalControl(false)} className="text-white/70 hover:text-white">✕</button>
            </div>

            <div className="mt-6 text-center">
              <div className="text-[64px]">{selectedGoal.icon}</div>
              <div className="mt-2 text-[20px] font-semibold">{selectedGoal.title}</div>
              <div className="mt-2 text-white/60">
                {selectedGoal.current} / {selectedGoal.target} {selectedGoal.unit}
              </div>
            </div>

            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="text-white/70">Progress</span>
                <span className="font-semibold">{selectedGoal.progress}%</span>
              </div>
              <div className="h-4 rounded-full bg-white/10">
                <div
                  className="h-4 rounded-full bg-gradient-to-r from-violet-400/75 to-fuchsia-400/75 transition-all"
                  style={{ width: `${Math.min(selectedGoal.progress, 100)}%` }}
                />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                onClick={decrementGoal}
                disabled={selectedGoal.current === 0}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10 text-[32px] transition hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                −
              </button>
              <div className="text-[48px] font-bold">{selectedGoal.current}</div>
              <button
                onClick={incrementGoal}
                disabled={selectedGoal.current >= selectedGoal.target}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-orange-500/75 to-orange-400/75 text-[32px] transition hover:brightness-105 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                +
              </button>
            </div>

            <div className="mt-6 space-y-3">
              <button
                onClick={resetGoal}
                className="w-full rounded-full border border-white/10 py-3 transition hover:bg-white/5"
              >
                Reset to 0
              </button>
              <button
                onClick={removeGoal}
                className="w-full rounded-full border border-red-500/30 bg-red-500/10 py-3 text-red-400 transition hover:bg-red-500/20"
              >
                Remove Goal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}








