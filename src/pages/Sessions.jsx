import { Play, Pause, Square, Clock } from "lucide-react";
import { useState } from "react";

const sessionTypes = [
  { id: 1, name: "Focus Session", duration: "45 min", color: "from-violet-500/75 to-indigo-400/75", icon: "🎯" },
  { id: 2, name: "Posture Monitor", duration: "30 min", color: "from-orange-400/75 to-pink-400/75", icon: "🪑" },
  { id: 3, name: "Standing Desk", duration: "60 min", color: "from-cyan-500/75 to-sky-400/75", icon: "🧍‍♂️" },
  { id: 4, name: "Eye Rest", duration: "5 min", color: "from-violet-400/75 to-fuchsia-400/75", icon: "👀" },
  { id: 5, name: "Meditation", duration: "10 min", color: "from-green-400/75 to-emerald-400/75", icon: "🧘‍♀️" },
  { id: 6, name: "Stretch Break", duration: "5 min", color: "from-yellow-400/75 to-orange-400/75", icon: "🤸‍♂️" },
];

export default function Sessions() {
  const [activeSession, setActiveSession] = useState(null);
  const [isRunning, setIsRunning] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold tracking-tight">Focus & Recovery Sessions</h1>
      </div>

      {activeSession && (
        <div className="rounded-[24px] bg-gradient-to-br from-violet-500/75 to-indigo-400/75 backdrop-blur-xl p-8 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="text-center">
            <div className="text-[60px]">{activeSession.icon}</div>
            <div className="mt-4 text-[32px] font-semibold">{activeSession.name}</div>
            <div className="mt-6 text-[72px] font-bold tracking-tight">25:00</div>
            <div className="mt-6 flex justify-center gap-4">
              <button
                onClick={() => setIsRunning(!isRunning)}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 text-white transition hover:bg-white/30"
              >
                {isRunning ? <Pause size={24} /> : <Play size={24} />}
              </button>
              <button
                onClick={() => {
                  setActiveSession(null);
                  setIsRunning(false);
                }}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 text-white transition hover:bg-white/30"
              >
                <Square size={24} />
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        {sessionTypes.map((session) => (
          <button
            key={session.id}
            onClick={() => {
              setActiveSession(session);
              setIsRunning(false);
            }}
            className={`rounded-[22px] bg-gradient-to-br ${session.color} p-6 text-left shadow-[0_18px_50px_rgba(0,0,0,0.22)] transition hover:-translate-y-1`}
          >
            <div className="text-[48px]">{session.icon}</div>
            <div className="mt-4 text-[20px] font-semibold">{session.name}</div>
            <div className="mt-2 flex items-center gap-2 text-white/80">
              <Clock size={16} />
              {session.duration}
            </div>
          </button>
        ))}
      </div>

      <div className="rounded-[24px] bg-white/3 backdrop-blur-xl p-6 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
        <div className="mb-4 text-[18px] font-medium">Recent Sessions</div>
        <div className="space-y-3">
          <div className="flex items-center justify-between rounded-xl border border-white/10 p-4">
            <div>
              <div className="font-medium">Focus Session</div>
              <div className="text-sm text-white/60">Completed 45 minutes</div>
            </div>
            <div className="text-sm text-white/60">2 hours ago</div>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-white/10 p-4">
            <div>
              <div className="font-medium">Eye Rest</div>
              <div className="text-sm text-white/60">Completed 5 minutes</div>
            </div>
            <div className="text-sm text-white/60">4 hours ago</div>
          </div>
        </div>
      </div>
    </div>
  );
}








