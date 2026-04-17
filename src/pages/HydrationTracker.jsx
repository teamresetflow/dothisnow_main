import { Droplet, TrendingUp, Award } from "lucide-react";
import { useState } from "react";

export default function HydrationTracker() {
  const [cupsToday, setCupsToday] = useState(6);
  const [streak] = useState(7);
  const [showProgress, setShowProgress] = useState(false);
  const [showReminder, setShowReminder] = useState(false);
  const [showStreakModal, setShowStreakModal] = useState(false);
  const [showTips, setShowTips] = useState(false);
  const [reminderInterval, setReminderInterval] = useState(60);
  const target = 8;
  const percentage = Math.round((cupsToday / target) * 100);

  const addWater = (amount) => {
    if (cupsToday < target) {
      setCupsToday(cupsToday + amount);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold tracking-tight">Hydration Tracker</h1>
        <div className="flex items-center gap-2 rounded-full bg-cyan-500/20 px-4 py-2 text-cyan-400">
          <Award size={16} />
          <span className="font-semibold">{streak} day streak</span>
        </div>
      </div>

      <div className="rounded-[24px] bg-gradient-to-br from-cyan-500/75 to-sky-400/75 backdrop-blur-xl p-8 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
        <div className="text-center">
          <div className="text-[18px] text-white/80">Today's Hydration</div>
          <div className="mt-4 text-[48px] font-bold">
            {cupsToday} / {target} cups
          </div>
          <div className="mt-2 text-[20px] text-white/90">You're {percentage}% hydrated today! 💧</div>

          <div className="relative mx-auto mt-8 h-64 w-32 overflow-hidden rounded-full border-4 border-white/30 bg-white/10">
            <div
              className="absolute bottom-0 w-full bg-gradient-to-t from-cyan-300 to-cyan-100 transition-all duration-500"
              style={{ height: `${percentage}%` }}
            >
              <div className="absolute inset-0 animate-pulse bg-white/20" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Droplet size={48} className="text-white/40" />
            </div>
          </div>

          <div className="mt-8 flex justify-center gap-4">
            <button
              onClick={() => addWater(0.25)}
              className="rounded-full bg-white/20 px-6 py-3 transition hover:bg-white/30"
            >
              + 250ml
            </button>
            <button
              onClick={() => addWater(0.5)}
              className="rounded-full bg-white/20 px-6 py-3 transition hover:bg-white/30"
            >
              + 500ml
            </button>
            <button
              onClick={() => addWater(1)}
              className="rounded-full bg-white/20 px-6 py-3 transition hover:bg-white/30"
            >
              + 1 cup
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="rounded-[22px] bg-white/3 backdrop-blur-xl p-5 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
          <div className="flex items-center gap-2 text-white/80">
            <TrendingUp size={20} />
            Weekly Average
          </div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">7.2</div>
          <div className="mt-2 text-sm text-white/70">cups per day</div>
        </div>
        <div className="rounded-[22px] bg-white/3 backdrop-blur-xl p-5 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
          <div className="text-white/80">Best Streak</div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">14</div>
          <div className="mt-2 text-sm text-white/70">days</div>
        </div>
        <div className="rounded-[22px] bg-white/3 backdrop-blur-xl p-5 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
          <div className="text-white/80">Total This Week</div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">50</div>
          <div className="mt-2 text-sm text-white/70">cups</div>
        </div>
      </div>

      <div className="rounded-[24px] bg-white/3 backdrop-blur-xl p-6 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
        <div className="mb-4 text-[18px] font-medium">Hydration Actions</div>
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-5">
          <button onClick={() => addWater(1)} className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20 hover:bg-white/10">
            <div className="text-[32px]">➕</div>
            <div className="text-sm">Add Water</div>
          </button>
          <button onClick={() => setShowProgress(true)} className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20 hover:bg-white/10">
            <div className="text-[32px]">📊</div>
            <div className="text-sm">Daily Progress</div>
          </button>
          <button onClick={() => setShowReminder(true)} className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20 hover:bg-white/10">
            <div className="text-[32px]">⏰</div>
            <div className="text-sm">Smart Reminder</div>
          </button>
          <button onClick={() => setShowStreakModal(true)} className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20 hover:bg-white/10">
            <div className="text-[32px]">🏆</div>
            <div className="text-sm">Streak</div>
          </button>
          <button onClick={() => setShowTips(true)} className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20 hover:bg-white/10">
            <div className="text-[32px]">💡</div>
            <div className="text-sm">AI Tips</div>
          </button>
        </div>
      </div>

      {/* Daily Progress Modal */}
      {showProgress && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-[24px] bg-black/20 backdrop-blur-xl p-8 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-[24px] font-semibold">Daily Progress</h3>
              <button onClick={() => setShowProgress(false)} className="text-white/70 hover:text-white">✕</button>
            </div>
            <div className="mt-6 space-y-4">
              {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day, i) => (
                <div key={day} className="flex items-center gap-4">
                  <div className="w-24 text-white/60">{day}</div>
                  <div className="flex-1 rounded-full bg-white/5 h-8">
                    <div 
                      className="h-full rounded-full bg-gradient-to-r from-cyan-500/75 to-sky-400/75 flex items-center justify-end pr-3"
                      style={{ width: `${(6 + i) * 10}%` }}
                    >
                      <span className="text-sm font-medium">{6 + i} cups</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Smart Reminder Modal */}
      {showReminder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[24px] bg-black/20 backdrop-blur-xl p-8 shadow-2xl">
            <h3 className="text-[24px] font-semibold">Smart Reminder</h3>
            <p className="mt-2 text-white/60">Get reminded to drink water</p>
            <div className="mt-6 space-y-4">
              <div>
                <label className="text-sm text-white/60">Reminder Interval</label>
                <select 
                  value={reminderInterval}
                  onChange={(e) => setReminderInterval(Number(e.target.value))}
                  className="mt-2 w-full rounded-full border border-white/10 bg-white/5 px-4 py-3 text-white outline-none [&>option]:bg-gray-900 [&>option]:text-white"
                >
                  <option value={30}>Every 30 minutes</option>
                  <option value={60}>Every hour</option>
                  <option value={90}>Every 90 minutes</option>
                  <option value={120}>Every 2 hours</option>
                </select>
              </div>
              <div className="rounded-2xl bg-cyan-500/20 p-4">
                <div className="text-sm text-cyan-300">💡 AI Tip: Based on your activity, we recommend reminders every {reminderInterval} minutes</div>
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowReminder(false)}
                className="flex-1 rounded-full border border-white/10 py-3 transition hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowReminder(false)}
                className="flex-1 rounded-full bg-gradient-to-r from-cyan-500/75 to-sky-400/75 py-3 transition hover:brightness-105"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Streak Modal */}
      {showStreakModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[24px] bg-gradient-to-br from-orange-400/75 to-pink-400/75 backdrop-blur-xl p-8 shadow-2xl">
            <div className="text-center">
              <div className="text-[64px]">🏆</div>
              <h3 className="mt-4 text-[28px] font-semibold">Hydration Streak</h3>
              <div className="mt-6 text-[72px] font-bold">{streak}</div>
              <div className="text-[20px] text-white/90">days in a row!</div>
              <div className="mt-6 rounded-2xl bg-white/20 p-4">
                <div className="text-sm text-white/90">Best Streak: 14 days</div>
                <div className="mt-2 text-sm text-white/90">Keep going to beat your record!</div>
              </div>
              <button
                onClick={() => setShowStreakModal(false)}
                className="mt-6 rounded-full bg-white/20 px-8 py-3 transition hover:bg-white/30"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI Tips Modal */}
      {showTips && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[24px] bg-gradient-to-br from-cyan-500/75 to-sky-400/75 backdrop-blur-xl p-8 shadow-2xl">
            <div className="text-center">
              <div className="text-[64px]">💡</div>
              <h3 className="mt-4 text-[24px] font-semibold">AI Hydration Tips</h3>
              <div className="mt-6 space-y-3 text-left">
                <div className="rounded-2xl bg-white/20 p-4">
                  <div className="font-medium">🌅 Morning Boost</div>
                  <div className="mt-1 text-sm text-white/90">Start your day with 2 cups of water to kickstart metabolism</div>
                </div>
                <div className="rounded-2xl bg-white/20 p-4">
                  <div className="font-medium">💻 Work Reminder</div>
                  <div className="mt-1 text-sm text-white/90">Drink water every hour during work to stay focused</div>
                </div>
                <div className="rounded-2xl bg-white/20 p-4">
                  <div className="font-medium">🏃 Exercise Hydration</div>
                  <div className="mt-1 text-sm text-white/90">Add 2-3 extra cups on workout days</div>
                </div>
              </div>
              <button
                onClick={() => setShowTips(false)}
                className="mt-6 rounded-full bg-white/20 px-8 py-3 transition hover:bg-white/30"
              >
                Got it!
              </button>
            </div>
          </div>
        </div>
      )}

      {cupsToday >= target && (
        <div className="rounded-[24px] bg-gradient-to-br from-green-400/75 to-emerald-400/75 backdrop-blur-xl p-6 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="text-center">
            <div className="text-[48px]">🎉</div>
            <div className="mt-2 text-[24px] font-semibold">Goal Achieved!</div>
            <div className="mt-1 text-white/80">You hit your hydration target today!</div>
          </div>
        </div>
      )}
    </div>
  );
}








