import { Play, Pause, SkipForward } from "lucide-react";
import { useState, useEffect } from "react";

const exercises = [
  { id: 1, name: "Desk Push-ups", duration: 30, icon: "💪", instructions: "Place hands on desk, do push-ups" },
  { id: 2, name: "Neck Rolls", duration: 20, icon: "🔄", instructions: "Slowly roll your neck in circles" },
  { id: 3, name: "Shoulder Shrugs", duration: 20, icon: "🤷", instructions: "Lift shoulders up and down" },
  { id: 4, name: "Wrist Circles", duration: 15, icon: "👐", instructions: "Rotate wrists clockwise and counter" },
  { id: 5, name: "Standing Stretch", duration: 30, icon: "🧍", instructions: "Stand and reach for the sky" },
];

export default function MiniWorkout() {
  const [isActive, setIsActive] = useState(false);
  const [currentExercise, setCurrentExercise] = useState(0);
  const [timeLeft, setTimeLeft] = useState(exercises[0].duration);
  const [completed, setCompleted] = useState(false);
  const [showDeskExercises, setShowDeskExercises] = useState(false);
  const [showTimerMode, setShowTimerMode] = useState(false);
  const [showCalories, setShowCalories] = useState(false);
  const [showDailyGoal, setShowDailyGoal] = useState(false);
  const [customTime, setCustomTime] = useState(30);
  const [dailyGoal, setDailyGoal] = useState(5);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (isActive && timeLeft === 0) {
      if (currentExercise < exercises.length - 1) {
        setCurrentExercise(currentExercise + 1);
        setTimeLeft(exercises[currentExercise + 1].duration);
      } else {
        setCompleted(true);
        setIsActive(false);
      }
    }
  }, [isActive, timeLeft, currentExercise]);

  const skipExercise = () => {
    if (currentExercise < exercises.length - 1) {
      setCurrentExercise(currentExercise + 1);
      setTimeLeft(exercises[currentExercise + 1].duration);
    }
  };

  const restart = () => {
    setCurrentExercise(0);
    setTimeLeft(exercises[0].duration);
    setCompleted(false);
    setIsActive(false);
  };

  const exercise = exercises[currentExercise];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold tracking-tight">Mini Workout</h1>
      </div>

      {!completed ? (
        <div className="rounded-[24px] bg-gradient-to-br from-orange-400/75 to-pink-400/75 backdrop-blur-xl p-8 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="text-center">
            <div className="text-[80px]">{exercise.icon}</div>
            <h2 className="mt-4 text-[28px] font-semibold">{exercise.name}</h2>
            <p className="mt-2 text-[18px] text-white/80">{exercise.instructions}</p>
            
            <div className="mt-8 text-[96px] font-bold">{timeLeft}</div>
            <div className="text-[18px] text-white/80">seconds</div>

            <div className="mt-2 text-sm text-white/60">
              Exercise {currentExercise + 1} of {exercises.length}
            </div>

            <div className="mt-8 flex justify-center gap-4">
              <button
                onClick={() => setIsActive(!isActive)}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 transition hover:bg-white/30"
              >
                {isActive ? <Pause size={28} /> : <Play size={28} />}
              </button>
              <button
                onClick={skipExercise}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 transition hover:bg-white/30"
              >
                <SkipForward size={28} />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-[24px] bg-gradient-to-br from-green-400/75 to-emerald-400/75 backdrop-blur-xl p-8 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="text-center">
            <div className="text-[64px]">🎉</div>
            <h2 className="mt-4 text-[28px] font-semibold">Workout Complete!</h2>
            <p className="mt-2 text-white/80">Great job! You completed all exercises.</p>
            <button
              onClick={restart}
              className="mt-6 rounded-full bg-white/20 px-8 py-3 transition hover:bg-white/30"
            >
              Do Another Round
            </button>
          </div>
        </div>
      )}

      <div className="rounded-[24px] bg-white/3 backdrop-blur-xl p-6 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
        <div className="mb-4 text-[18px] font-medium">Workout Actions</div>
        <div className="mb-6 grid grid-cols-2 gap-3 xl:grid-cols-5">
          <button onClick={restart} className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20 hover:bg-white/10">
            <div className="text-[32px]">🔥</div>
            <div className="text-sm">Quick Workout</div>
          </button>
          <button onClick={() => setShowDeskExercises(true)} className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20 hover:bg-white/10">
            <div className="text-[32px]">🪑</div>
            <div className="text-sm">Desk Exercises</div>
          </button>
          <button onClick={() => setShowTimerMode(true)} className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20 hover:bg-white/10">
            <div className="text-[32px]">⏱</div>
            <div className="text-sm">Timer Mode</div>
          </button>
          <button onClick={() => setShowCalories(true)} className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20 hover:bg-white/10">
            <div className="text-[32px]">📊</div>
            <div className="text-sm">Calories Burned</div>
          </button>
          <button onClick={() => setShowDailyGoal(true)} className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20 hover:bg-white/10">
            <div className="text-[32px]">🎯</div>
            <div className="text-sm">Daily Goal</div>
          </button>
        </div>
        <div className="mb-4 text-[18px] font-medium">Exercise List</div>
        <div className="space-y-2">
          {exercises.map((ex, index) => (
            <button
              key={ex.id}
              onClick={() => {
                setCurrentExercise(index);
                setTimeLeft(ex.duration);
                setIsActive(false);
                setCompleted(false);
              }}
              className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition hover:scale-[1.02] ${
                index === currentExercise
                  ? "bg-orange-500/20 border border-orange-400"
                  : index < currentExercise
                  ? "bg-green-500/20 border border-green-400"
                  : "bg-white/5 border border-white/10 hover:border-white/20"
              }`}
            >
              <div className="text-[24px]">{ex.icon}</div>
              <div className="flex-1">
                <div className="font-medium">{ex.name}</div>
                <div className="text-sm text-white/60">{ex.duration}s</div>
              </div>
              {index < currentExercise && (
                <div className="text-green-400">✓</div>
              )}
              {index === currentExercise && (
                <div className="text-orange-400">▶</div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Desk Exercises Modal */}
      {showDeskExercises && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-[24px] bg-black/20 backdrop-blur-xl p-8 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-[24px] font-semibold">Desk Exercises</h3>
              <button onClick={() => setShowDeskExercises(false)} className="text-white/70 hover:text-white">✕</button>
            </div>
            <div className="mt-6 space-y-3">
              {exercises.map((ex, index) => (
                <button
                  key={ex.id}
                  onClick={() => {
                    setCurrentExercise(index);
                    setTimeLeft(ex.duration);
                    setIsActive(false);
                    setCompleted(false);
                    setShowDeskExercises(false);
                  }}
                  className="w-full rounded-2xl bg-white/5 p-4 text-left transition hover:bg-white/10 hover:scale-[1.02]"
                >
                  <div className="flex items-center gap-3">
                    <div className="text-[32px]">{ex.icon}</div>
                    <div className="flex-1">
                      <div className="font-medium">{ex.name}</div>
                      <div className="mt-1 text-sm text-white/60">{ex.instructions}</div>
                    </div>
                    <div className="text-white/60">{ex.duration}s</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Timer Mode Modal */}
      {showTimerMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[24px] bg-gradient-to-br from-orange-400/75 to-pink-400/75 backdrop-blur-xl p-8 shadow-2xl">
            <div className="text-center">
              <div className="text-[64px]">⏱</div>
              <h3 className="mt-4 text-[24px] font-semibold">Custom Timer</h3>
              <p className="mt-2 text-white/90">Set your exercise duration</p>
              <input
                type="number"
                value={customTime}
                onChange={(e) => setCustomTime(Number(e.target.value))}
                className="mt-6 w-full rounded-full border border-white/10 bg-white/20 px-4 py-3 text-center text-[24px] text-white outline-none"
                min="10"
                max="300"
              />
              <div className="mt-2 text-white/80">seconds</div>
              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setShowTimerMode(false)}
                  className="flex-1 rounded-full border-2 border-white/30 py-3 transition hover:bg-white/20"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setShowTimerMode(false);
                    setTimeLeft(customTime);
                    setIsActive(true);
                  }}
                  className="flex-1 rounded-full bg-white/20 py-3 transition hover:bg-white/30"
                >
                  Start
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Calories Burned Modal */}
      {showCalories && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[24px] bg-black/20 backdrop-blur-xl p-8 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-[24px] font-semibold">Calories Burned</h3>
              <button onClick={() => setShowCalories(false)} className="text-white/70 hover:text-white">✕</button>
            </div>
            <div className="mt-6 text-center">
              <div className="text-[72px] font-bold text-orange-400">45</div>
              <div className="text-white/60">calories today</div>
            </div>
            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between rounded-2xl bg-white/5 p-4">
                <span className="text-white/60">This Week</span>
                <span className="font-semibold">315 cal</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-white/5 p-4">
                <span className="text-white/60">This Month</span>
                <span className="font-semibold">1,260 cal</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl bg-white/5 p-4">
                <span className="text-white/60">Average/Day</span>
                <span className="font-semibold">42 cal</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Daily Goal Modal */}
      {showDailyGoal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[24px] bg-gradient-to-br from-violet-500/75 to-indigo-400/75 backdrop-blur-xl p-8 shadow-2xl">
            <div className="text-center">
              <div className="text-[64px]">🎯</div>
              <h3 className="mt-4 text-[24px] font-semibold">Daily Movement Goal</h3>
              <p className="mt-2 text-white/90">How many workouts per day?</p>
              <input
                type="number"
                value={dailyGoal}
                onChange={(e) => setDailyGoal(Number(e.target.value))}
                className="mt-6 w-full rounded-full border border-white/10 bg-white/20 px-4 py-3 text-center text-[24px] text-white outline-none"
                min="1"
                max="20"
              />
              <div className="mt-2 text-white/80">workouts per day</div>
              <div className="mt-6 rounded-2xl bg-white/20 p-4">
                <div className="text-sm text-white/90">Current Progress: 2 / {dailyGoal}</div>
              </div>
              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setShowDailyGoal(false)}
                  className="flex-1 rounded-full border-2 border-white/30 py-3 transition hover:bg-white/20"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setShowDailyGoal(false)}
                  className="flex-1 rounded-full bg-white/20 py-3 transition hover:bg-white/30"
                >
                  Save Goal
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}








