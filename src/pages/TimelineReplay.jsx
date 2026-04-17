import { Play, Pause, RotateCcw } from "lucide-react";
import { useState } from "react";

const timelineData = [
  { time: "08:00", activity: "Day started", type: "start", icon: "🌅" },
  { time: "08:30", activity: "Morning routine", type: "wellness", icon: "🧘‍♀️" },
  { time: "09:00", activity: "Work session", type: "work", icon: "💻" },
  { time: "09:45", activity: "Break taken", type: "break", icon: "☕" },
  { time: "10:00", activity: "Work session", type: "work", icon: "💻" },
  { time: "11:00", activity: "Missed break", type: "missed", icon: "⚠️" },
  { time: "11:30", activity: "Hydration logged", type: "wellness", icon: "💦" },
  { time: "12:00", activity: "Lunch break", type: "break", icon: "🍽️" },
  { time: "13:00", activity: "Work session", type: "work", icon: "💻" },
  { time: "14:00", activity: "Posture dip detected", type: "alert", icon: "🪑" },
  { time: "14:30", activity: "Stretch completed", type: "wellness", icon: "🤸" },
  { time: "15:00", activity: "Work session", type: "work", icon: "💻" },
  { time: "16:00", activity: "Break taken", type: "break", icon: "☕" },
  { time: "16:15", activity: "Mood check-in", type: "wellness", icon: "😊" },
  { time: "17:00", activity: "Work session", type: "work", icon: "💻" },
  { time: "18:00", activity: "Day ended", type: "end", icon: "🌃" },
];

export default function TimelineReplay() {
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const getColor = (type) => {
    switch (type) {
      case "work": return "#8B7BFF";
      case "break": return "#4ADE80";
      case "wellness": return "#42D5FF";
      case "missed": return "#F87171";
      case "alert": return "#FB923C";
      default: return "#A78BFA";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold tracking-tight">Daily Timeline Replay</h1>
        <div className="flex gap-3">
          <button
            onClick={() => setCurrentTime(0)}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:bg-white/10"
          >
            <RotateCcw size={18} />
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-orange-500/75 to-orange-400/75 px-5 text-white shadow-[0_12px_35px_rgba(255,113,59,0.28)] transition hover:brightness-105"
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
            {isPlaying ? "Pause" : "Play"}
          </button>
        </div>
      </div>

      <div className="rounded-[24px] bg-white/3 backdrop-blur-xl p-8 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
        <div className="mb-8">
          <div className="mb-3 flex items-center justify-between text-sm text-white/60">
            <span>08:00 AM</span>
            <span>06:00 PM</span>
          </div>
          <input
            type="range"
            min="0"
            max={timelineData.length - 1}
            value={currentTime}
            onChange={(e) => setCurrentTime(parseInt(e.target.value))}
            className="w-full"
          />
        </div>

        <div className="relative">
          <div className="absolute left-8 top-0 h-full w-0.5 bg-white/10" />
          <div className="space-y-6">
            {timelineData.map((item, index) => {
              const isActive = index <= currentTime;
              const isCurrent = index === currentTime;
              
              return (
                <div
                  key={index}
                  className={`relative flex items-start gap-4 transition-all ${
                    isActive ? "opacity-100" : "opacity-30"
                  } ${isCurrent ? "scale-105" : ""}`}
                >
                  <div
                    className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full text-[28px]"
                    style={{
                      backgroundColor: isActive ? `${getColor(item.type)}20` : "rgba(255,255,255,0.05)",
                      border: isCurrent ? `3px solid ${getColor(item.type)}` : "none",
                    }}
                  >
                    {item.icon}
                  </div>
                  <div className="flex-1 pt-2">
                    <div className="flex items-center justify-between">
                      <div className="text-[18px] font-medium">{item.activity}</div>
                      <div className="text-sm text-white/60">{item.time}</div>
                    </div>
                    <div className="mt-1 text-sm text-white/60 capitalize">{item.type}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-4">
        <div className="rounded-[22px] bg-gradient-to-br from-violet-500/75 to-indigo-400/75 backdrop-blur-xl p-5 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="text-white/80">Work Sessions</div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">5</div>
          <div className="mt-2 text-sm text-white/70">Total today</div>
        </div>
        <div className="rounded-[22px] bg-gradient-to-br from-cyan-500/75 to-sky-400/75 backdrop-blur-xl p-5 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="text-white/80">Breaks Taken</div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">3</div>
          <div className="mt-2 text-sm text-white/70">1 missed</div>
        </div>
        <div className="rounded-[22px] bg-gradient-to-br from-orange-400/75 to-pink-400/75 backdrop-blur-xl p-5 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="text-white/80">Wellness Actions</div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">4</div>
          <div className="mt-2 text-sm text-white/70">Great job!</div>
        </div>
        <div className="rounded-[22px] bg-gradient-to-br from-violet-400/75 to-fuchsia-400/75 backdrop-blur-xl p-5 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="text-white/80">Alerts</div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">1</div>
          <div className="mt-2 text-sm text-white/70">Posture dip</div>
        </div>
      </div>
    </div>
  );
}








