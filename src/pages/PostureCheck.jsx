import { CheckCircle2 } from "lucide-react";
import { useState } from "react";

const postureGuide = [
  { id: 1, title: "Head Position", correct: "Ears aligned with shoulders", icon: "👤" },
  { id: 2, title: "Shoulders", correct: "Relaxed and back", icon: "💪" },
  { id: 3, title: "Back", correct: "Straight with natural curve", icon: "🦴" },
  { id: 4, title: "Arms", correct: "90-degree angle at elbows", icon: "🤲" },
  { id: 5, title: "Feet", correct: "Flat on floor", icon: "👣" },
];

export default function PostureCheck() {
  const [checkComplete, setCheckComplete] = useState(false);
  const [score, setScore] = useState(0);
  const [checkedItems, setCheckedItems] = useState([]);
  const [showGuide, setShowGuide] = useState(false);
  const [showReminder, setShowReminder] = useState(false);
  const [showScoreHistory, setShowScoreHistory] = useState(false);
  const [showPlan, setShowPlan] = useState(false);
  const [reminderInterval, setReminderInterval] = useState(30);

  const handleCheck = (id) => {
    if (!checkedItems.includes(id)) {
      setCheckedItems([...checkedItems, id]);
      setScore(score + 20);
    }
  };

  const completeCheck = () => {
    setCheckComplete(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold tracking-tight">Posture Check</h1>
      </div>

      {!checkComplete ? (
        <>
          <div className="rounded-[24px] bg-gradient-to-br from-violet-500/75 to-indigo-400/75 backdrop-blur-xl p-8 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
            <div className="text-center">
              <div className="text-[64px]">🪑</div>
              <h2 className="mt-4 text-[28px] font-semibold">Check Your Posture</h2>
              <p className="mt-2 text-white/80">Review each point and check if you're sitting correctly</p>
            </div>
          </div>

          <div className="rounded-[24px] bg-white/3 backdrop-blur-xl p-6 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
            <div className="mb-4 text-[18px] font-medium">Posture Actions</div>
            <div className="mb-6 grid grid-cols-2 gap-3 xl:grid-cols-5">
              <button onClick={() => {
                setCheckComplete(false);
                setCheckedItems([]);
                setScore(0);
              }} className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20 hover:bg-white/10">
                <div className="text-[32px]">📷</div>
                <div className="text-sm">Check Posture</div>
              </button>
              <button onClick={() => setShowGuide(true)} className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20 hover:bg-white/10">
                <div className="text-[32px]">🧍</div>
                <div className="text-sm">Correct Guide</div>
              </button>
              <button onClick={() => setShowReminder(true)} className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20 hover:bg-white/10">
                <div className="text-[32px]">⏰</div>
                <div className="text-sm">Reminder Setup</div>
              </button>
              <button onClick={() => setShowScoreHistory(true)} className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20 hover:bg-white/10">
                <div className="text-[32px]">📊</div>
                <div className="text-sm">Posture Score</div>
              </button>
              <button onClick={() => setShowPlan(true)} className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20 hover:bg-white/10">
                <div className="text-[32px]">🎯</div>
                <div className="text-sm">Improve Plan</div>
              </button>
            </div>
            <div className="mb-4 text-[18px] font-medium">Correct Sitting Posture</div>
            <div className="space-y-3">
              {postureGuide.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleCheck(item.id)}
                  className={`flex w-full items-center gap-4 rounded-2xl border-2 p-4 text-left transition ${
                    checkedItems.includes(item.id)
                      ? "border-green-400 bg-green-500/20"
                      : "border-white/10 bg-white/5 hover:border-white/20"
                  }`}
                >
                  <div className="text-[32px]">{item.icon}</div>
                  <div className="flex-1">
                    <div className="font-medium">{item.title}</div>
                    <div className="text-sm text-white/60">{item.correct}</div>
                  </div>
                  {checkedItems.includes(item.id) ? (
                    <CheckCircle2 size={24} className="text-green-400" />
                  ) : (
                    <div className="h-6 w-6 rounded-full border-2 border-white/30" />
                  )}
                </button>
              ))}
            </div>

            {checkedItems.length === postureGuide.length && (
              <button
                onClick={completeCheck}
                className="mt-6 w-full rounded-full bg-gradient-to-r from-orange-500/75 to-orange-400/75 py-3 shadow-[0_12px_35px_rgba(255,113,59,0.28)] transition hover:brightness-105"
              >
                Complete Check
              </button>
            )}
          </div>
        </>
      ) : (
        <div className="rounded-[24px] bg-gradient-to-br from-green-400/75 to-emerald-400/75 backdrop-blur-xl p-8 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="text-center">
            <div className="text-[64px]">✅</div>
            <h2 className="mt-4 text-[28px] font-semibold">Great Posture!</h2>
            <div className="mt-2 text-[48px] font-bold">{score}/100</div>
            <p className="mt-2 text-white/80">Keep it up! Check again in 30 minutes.</p>
            <button
              onClick={() => {
                setCheckComplete(false);
                setCheckedItems([]);
                setScore(0);
              }}
              className="mt-6 rounded-full bg-white/20 px-6 py-3 transition hover:bg-white/30"
            >
              Check Again
            </button>
          </div>
        </div>
      )}

      {/* Correct Guide Modal */}
      {showGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-[24px] bg-black/20 backdrop-blur-xl p-8 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-[24px] font-semibold">Correct Posture Guide</h3>
              <button onClick={() => setShowGuide(false)} className="text-white/70 hover:text-white">✕</button>
            </div>
            <div className="mt-6 space-y-4">
              {postureGuide.map((item) => (
                <div key={item.id} className="rounded-2xl bg-white/5 p-4">
                  <div className="flex items-center gap-3">
                    <div className="text-[32px]">{item.icon}</div>
                    <div className="flex-1">
                      <div className="font-medium">{item.title}</div>
                      <div className="mt-1 text-sm text-white/60">{item.correct}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Reminder Setup Modal */}
      {showReminder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[24px] bg-black/20 backdrop-blur-xl p-8 shadow-2xl">
            <h3 className="text-[24px] font-semibold">Posture Reminder</h3>
            <p className="mt-2 text-white/60">Get reminded to check your posture</p>
            <div className="mt-6">
              <label className="text-sm text-white/60">Reminder Interval</label>
              <select 
                value={reminderInterval}
                onChange={(e) => setReminderInterval(Number(e.target.value))}
                className="mt-2 w-full rounded-full border border-white/10 bg-white/5 px-4 py-3 text-white outline-none [&>option]:bg-gray-900 [&>option]:text-white"
              >
                <option value={15}>Every 15 minutes</option>
                <option value={30}>Every 30 minutes</option>
                <option value={45}>Every 45 minutes</option>
                <option value={60}>Every hour</option>
              </select>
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
                className="flex-1 rounded-full bg-gradient-to-r from-violet-500/75 to-indigo-400/75 py-3 transition hover:brightness-105"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Score History Modal */}
      {showScoreHistory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-[24px] bg-black/20 backdrop-blur-xl p-8 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-[24px] font-semibold">Posture Score History</h3>
              <button onClick={() => setShowScoreHistory(false)} className="text-white/70 hover:text-white">✕</button>
            </div>
            <div className="mt-6 space-y-3">
              {[
                { day: "Today", score: 100, time: "3:45 PM" },
                { day: "Yesterday", score: 80, time: "2:30 PM" },
                { day: "2 days ago", score: 100, time: "4:15 PM" },
                { day: "3 days ago", score: 60, time: "1:20 PM" },
                { day: "4 days ago", score: 80, time: "3:00 PM" },
              ].map((entry, i) => (
                <div key={i} className="flex items-center gap-4 rounded-2xl bg-white/5 p-4">
                  <div className="flex-1">
                    <div className="font-medium">{entry.day}</div>
                    <div className="text-sm text-white/60">{entry.time}</div>
                  </div>
                  <div className={`text-[32px] font-bold ${entry.score === 100 ? 'text-green-400' : entry.score >= 80 ? 'text-yellow-400' : 'text-orange-400'}`}>
                    {entry.score}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Improve Plan Modal */}
      {showPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[24px] bg-gradient-to-br from-violet-500/75 to-indigo-400/75 backdrop-blur-xl p-8 shadow-2xl">
            <div className="text-center">
              <div className="text-[64px]">🎯</div>
              <h3 className="mt-4 text-[24px] font-semibold">Posture Improvement Plan</h3>
              <div className="mt-6 space-y-3 text-left">
                <div className="rounded-2xl bg-white/20 p-4">
                  <div className="font-medium">Week 1-2: Awareness</div>
                  <div className="mt-1 text-sm text-white/90">Check posture every 30 minutes</div>
                </div>
                <div className="rounded-2xl bg-white/20 p-4">
                  <div className="font-medium">Week 3-4: Strengthening</div>
                  <div className="mt-1 text-sm text-white/90">Add daily back exercises</div>
                </div>
                <div className="rounded-2xl bg-white/20 p-4">
                  <div className="font-medium">Week 5+: Maintenance</div>
                  <div className="mt-1 text-sm text-white/90">Maintain good habits consistently</div>
                </div>
              </div>
              <button
                onClick={() => setShowPlan(false)}
                className="mt-6 rounded-full bg-white/20 px-8 py-3 transition hover:bg-white/30"
              >
                Start Plan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}








