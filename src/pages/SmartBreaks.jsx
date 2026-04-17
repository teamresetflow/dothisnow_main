import { Play, Settings, Clock } from "lucide-react";
import { useState } from "react";

const breakModes = [
  {
    id: "strict",
    name: "Strict Mode",
    description: "Fixed intervals, no delays",
    interval: 45,
    duration: 5,
    icon: "⚡",
    color: "from-red-400 to-orange-300",
  },
  {
    id: "balanced",
    name: "Balanced Mode",
    description: "Adaptive timing based on activity",
    interval: 50,
    duration: 5,
    icon: "⚖️",
    color: "from-violet-500/75 to-indigo-400/75",
  },
  {
    id: "relaxed",
    name: "Relaxed Mode",
    description: "Flexible, skip when busy",
    interval: 60,
    duration: 3,
    icon: "🌊",
    color: "from-cyan-500/75 to-sky-400/75",
  },
];

export default function SmartBreaks() {
  const [selectedMode, setSelectedMode] = useState("balanced");
  const [isActive, setIsActive] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [activityDetection, setActivityDetection] = useState(true);
  const [meetingDetection, setMeetingDetection] = useState(true);
  const [intensityAdjustment, setIntensityAdjustment] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold tracking-tight">Smart Break System</h1>
        <button
          onClick={() => setIsActive(!isActive)}
          className={`inline-flex h-12 items-center gap-2 rounded-full px-5 text-white shadow-[0_12px_35px_rgba(255,113,59,0.28)] transition ${
            isActive
              ? "bg-gradient-to-r from-red-500 to-red-300"
              : "bg-gradient-to-r from-orange-500/75 to-orange-400/75 hover:brightness-105"
          }`}
        >
          {isActive ? (
            <>
              <Clock size={18} />
              Active
            </>
          ) : (
            <>
              <Play size={18} />
              Start System
            </>
          )}
        </button>
      </div>

      {isActive && (
        <div className="rounded-[24px] bg-gradient-to-br from-violet-500/75 to-indigo-400/75 backdrop-blur-xl p-8 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="text-center">
            <div className="text-[18px] text-white/80">Next break in</div>
            <div className="mt-2 text-[72px] font-bold">32:15</div>
            <div className="mt-4 text-white/90">Balanced Mode • 5 min break</div>
            <div className="mt-6 flex justify-center gap-4">
              <button 
                onClick={() => {
                  alert('Break skipped! Timer reset.');
                  // In real app: reset timer, log skip
                }}
                className="rounded-full bg-white/20 px-6 py-3 transition hover:bg-white/30 hover:scale-105"
              >
                Skip This Break
              </button>
              <button 
                onClick={() => {
                  alert('Starting break now! Enjoy your 5 minute break.');
                  // In real app: start break screen, pause timer
                }}
                className="rounded-full bg-white/20 px-6 py-3 transition hover:bg-white/30 hover:scale-105"
              >
                Take Break Now
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        {breakModes.map((mode) => (
          <button
            key={mode.id}
            onClick={() => setSelectedMode(mode.id)}
            className={`rounded-[24px] bg-gradient-to-br ${mode.color} p-6 text-left shadow-[0_18px_50px_rgba(0,0,0,0.22)] transition ${
              selectedMode === mode.id ? "ring-4 ring-white/30" : "hover:-translate-y-1"
            }`}
          >
            <div className="text-[48px]">{mode.icon}</div>
            <div className="mt-4 text-[20px] font-semibold">{mode.name}</div>
            <div className="mt-2 text-white/80">{mode.description}</div>
            <div className="mt-4 space-y-2 text-sm text-white/70">
              <div>• Every {mode.interval} minutes</div>
              <div>• {mode.duration} min break</div>
            </div>
            {selectedMode === mode.id && (
              <div className="mt-4 rounded-full bg-white/20 px-3 py-1 text-center text-sm">
                Active
              </div>
            )}
          </button>
        ))}
      </div>

      <div className="rounded-[24px] bg-white/3 backdrop-blur-xl p-6 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
        <div className="mb-4 flex items-center justify-between">
          <div className="text-[18px] font-medium">Smart Features</div>
          <button 
            onClick={() => setShowSettings(!showSettings)}
            className="text-white/60 hover:text-white transition"
            title="Toggle Settings"
          >
            <Settings size={20} />
          </button>
        </div>
        {showSettings && (
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-xl border border-white/10 p-4">
              <div>
                <div className="font-medium">Activity Detection</div>
                <div className="text-sm text-white/60">Delay breaks when actively typing</div>
              </div>
              <button
                onClick={() => setActivityDetection(!activityDetection)}
                className={`h-6 w-11 rounded-full transition ${
                  activityDetection ? 'bg-green-500' : 'bg-white/10'
                }`}
              >
                <div className={`h-6 w-6 rounded-full bg-white shadow-lg transition-transform ${
                  activityDetection ? 'translate-x-5' : 'translate-x-0'
                }`} />
              </button>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-white/10 p-4">
              <div>
                <div className="font-medium">Meeting Detection</div>
                <div className="text-sm text-white/60">Skip breaks during meetings</div>
              </div>
              <button
                onClick={() => setMeetingDetection(!meetingDetection)}
                className={`h-6 w-11 rounded-full transition ${
                  meetingDetection ? 'bg-green-500' : 'bg-white/10'
                }`}
              >
                <div className={`h-6 w-6 rounded-full bg-white shadow-lg transition-transform ${
                  meetingDetection ? 'translate-x-5' : 'translate-x-0'
                }`} />
              </button>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-white/10 p-4">
              <div>
                <div className="font-medium">Intensity Adjustment</div>
                <div className="text-sm text-white/60">Shorten breaks during intense work</div>
              </div>
              <button
                onClick={() => setIntensityAdjustment(!intensityAdjustment)}
                className={`h-6 w-11 rounded-full transition ${
                  intensityAdjustment ? 'bg-green-500' : 'bg-white/10'
                }`}
              >
                <div className={`h-6 w-6 rounded-full bg-white shadow-lg transition-transform ${
                  intensityAdjustment ? 'translate-x-5' : 'translate-x-0'
                }`} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}








