import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { useState, useEffect } from "react";

const breathingPatterns = [
  { id: "box", name: "Box Breathing", inhale: 4, hold1: 4, exhale: 4, hold2: 4, description: "Calm & balanced" },
  { id: "478", name: "4-7-8 Technique", inhale: 4, hold1: 7, exhale: 8, hold2: 0, description: "Deep relaxation" },
  { id: "calm", name: "Calm Breathing", inhale: 4, hold1: 0, exhale: 6, hold2: 0, description: "Quick stress relief" },
];

const ambientSounds = [
  { id: "rain", name: "Rain", icon: "🌧️" },
  { id: "ocean", name: "Ocean Waves", icon: "🌊" },
  { id: "forest", name: "Forest", icon: "🌲" },
  { id: "none", name: "Silence", icon: "🔇" },
];

export default function RelaxBreathing() {
  const [isActive, setIsActive] = useState(false);
  const [selectedPattern, setSelectedPattern] = useState(breathingPatterns[0]);
  const [selectedSound, setSelectedSound] = useState(ambientSounds[3]);
  const [phase, setPhase] = useState("inhale");
  const [countdown, setCountdown] = useState(4);
  const [scale, setScale] = useState(1);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [showMeditation, setShowMeditation] = useState(false);
  const [showAmbient, setShowAmbient] = useState(false);
  const [showQuickReset, setShowQuickReset] = useState(false);
  const [showStressScan, setShowStressScan] = useState(false);
  const [meditationTime, setMeditationTime] = useState(0);
  const [soundVolumes, setSoundVolumes] = useState({
    rain: 50,
    ocean: 50,
    forest: 50,
    none: 0
  });

  useEffect(() => {
    if (isActive) {
      if (countdown > 0) {
        const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
        return () => clearTimeout(timer);
      } else {
        // Move to next phase
        if (phase === "inhale") {
          setPhase(selectedPattern.hold1 > 0 ? "hold1" : "exhale");
          setCountdown(selectedPattern.hold1 > 0 ? selectedPattern.hold1 : selectedPattern.exhale);
        } else if (phase === "hold1") {
          setPhase("exhale");
          setCountdown(selectedPattern.exhale);
        } else if (phase === "exhale") {
          setPhase(selectedPattern.hold2 > 0 ? "hold2" : "inhale");
          setCountdown(selectedPattern.hold2 > 0 ? selectedPattern.hold2 : selectedPattern.inhale);
        } else if (phase === "hold2") {
          setPhase("inhale");
          setCountdown(selectedPattern.inhale);
        }
      }
    }
  }, [isActive, countdown, phase, selectedPattern]);

  useEffect(() => {
    if (phase === "inhale") {
      setScale(1.5);
    } else if (phase === "exhale") {
      setScale(1);
    }
  }, [phase]);

  const getPhaseText = () => {
    if (phase === "inhale") return "Breathe In";
    if (phase === "exhale") return "Breathe Out";
    if (phase === "hold1" || phase === "hold2") return "Hold";
    return "";
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold tracking-tight">Relax & Breathe</h1>
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:bg-white/10"
        >
          {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>
      </div>

      <div className="rounded-[24px] bg-gradient-to-br from-violet-500/75 to-indigo-400/75 backdrop-blur-xl p-12 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
        <div className="flex flex-col items-center justify-center">
          <div
            className="flex h-64 w-64 items-center justify-center rounded-full bg-white/20 transition-all duration-[4000ms] ease-in-out"
            style={{ transform: `scale(${scale})` }}
          >
            <div className="text-center">
              {isActive && (
                <>
                  <div className="text-[18px] text-white/80">{getPhaseText()}</div>
                  <div className="mt-2 text-[72px] font-bold">{countdown}</div>
                </>
              )}
              {!isActive && (
                <div className="text-[64px]">🧘‍♀️</div>
              )}
            </div>
          </div>

          <div className="mt-8 flex gap-4">
            <button
              onClick={() => {
                setIsActive(!isActive);
                if (!isActive) {
                  setPhase("inhale");
                  setCountdown(selectedPattern.inhale);
                }
              }}
              className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 transition hover:bg-white/30"
            >
              {isActive ? <Pause size={28} /> : <Play size={28} />}
            </button>
          </div>

          {isActive && (
            <div className="mt-6 text-center text-white/80">
              {selectedPattern.name}
            </div>
          )}
        </div>
      </div>

      <div className="rounded-[24px] bg-white/3 backdrop-blur-xl p-6 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
        <div className="mb-4 text-[18px] font-medium">Breathing Patterns</div>
        <div className="grid grid-cols-1 gap-3 xl:grid-cols-3">
          {breathingPatterns.map((pattern) => (
            <button
              key={pattern.id}
              onClick={() => {
                setSelectedPattern(pattern);
                setIsActive(false);
                setPhase("inhale");
                setCountdown(pattern.inhale);
                setScale(1);
              }}
              className={`rounded-2xl border-2 p-4 text-left transition ${
                selectedPattern.id === pattern.id
                  ? "border-orange-400 bg-orange-500/20 backdrop-blur-xl"
                  : "border-white/10 bg-white/3 backdrop-blur-xl hover:border-white/20"
              }`}
            >
              <div className="font-medium">{pattern.name}</div>
              <div className="mt-1 text-sm text-white/60">{pattern.description}</div>
              <div className="mt-2 text-xs text-white/50">
                {pattern.hold1 > 0 && pattern.hold2 > 0 
                  ? `${pattern.inhale}s in • ${pattern.hold1}s hold • ${pattern.exhale}s out • ${pattern.hold2}s hold`
                  : pattern.hold1 > 0
                  ? `${pattern.inhale}s in • ${pattern.hold1}s hold • ${pattern.exhale}s out`
                  : `${pattern.inhale}s in • ${pattern.exhale}s out`
                }
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-[24px] bg-white/3 backdrop-blur-xl p-6 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
        <div className="mb-4 text-[18px] font-medium">Relax Actions</div>
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-5">
          <button onClick={() => {
            setIsActive(!isActive);
            if (!isActive) {
              setPhase("inhale");
              setCountdown(selectedPattern.inhale);
            }
          }} className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/3 backdrop-blur-xl p-4 transition hover:border-white/20 hover:bg-white/10">
            <div className="text-[32px]">🌬</div>
            <div className="text-sm">Breathing</div>
          </button>
          <button onClick={() => setShowMeditation(true)} className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/3 backdrop-blur-xl p-4 transition hover:border-white/20 hover:bg-white/10">
            <div className="text-[32px]">🎧</div>
            <div className="text-sm">Guided Meditation</div>
          </button>
          <button onClick={() => setShowAmbient(true)} className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/3 backdrop-blur-xl p-4 transition hover:border-white/20 hover:bg-white/10">
            <div className="text-[32px]">🌊</div>
            <div className="text-sm">Ambient Mode</div>
          </button>
          <button onClick={() => setShowQuickReset(true)} className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/3 backdrop-blur-xl p-4 transition hover:border-white/20 hover:bg-white/10">
            <div className="text-[32px]">⏱</div>
            <div className="text-sm">Quick Reset</div>
          </button>
          <button onClick={() => setShowStressScan(true)} className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/3 backdrop-blur-xl p-4 transition hover:border-white/20 hover:bg-white/10">
            <div className="text-[32px]">🧠</div>
            <div className="text-sm">Stress Scan</div>
          </button>
        </div>
      </div>

      {/* Guided Meditation Modal */}
      {showMeditation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[24px] bg-gradient-to-br from-violet-500/75 to-indigo-400/75 backdrop-blur-xl backdrop-blur-xl p-8 shadow-2xl">
            <div className="text-center">
              <div className="text-[64px]">🎧</div>
              <h3 className="mt-4 text-[24px] font-semibold">Guided Meditation</h3>
              <div className="mt-6 text-[48px] font-bold">{Math.floor(meditationTime / 60)}:{String(meditationTime % 60).padStart(2, '0')}</div>
              <div className="mt-4 space-y-3">
                <button onClick={() => setMeditationTime(300)} className="w-full rounded-full bg-white/20 py-3 transition hover:bg-white/30">
                  5 Minutes - Quick Calm
                </button>
                <button onClick={() => setMeditationTime(600)} className="w-full rounded-full bg-white/20 py-3 transition hover:bg-white/30">
                  10 Minutes - Deep Relaxation
                </button>
                <button onClick={() => setMeditationTime(1200)} className="w-full rounded-full bg-white/20 py-3 transition hover:bg-white/30">
                  20 Minutes - Full Session
                </button>
              </div>
              <button
                onClick={() => setShowMeditation(false)}
                className="mt-6 rounded-full border-2 border-white/30 px-8 py-3 transition hover:bg-white/20"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Ambient Mode Modal */}
      {showAmbient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-[24px] bg-black/20 backdrop-blur-xl p-8 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-[24px] font-semibold">Ambient Sound Mixer</h3>
              <button onClick={() => setShowAmbient(false)} className="text-white/70 hover:text-white">✕</button>
            </div>
            <div className="mt-6 space-y-4">
              {ambientSounds.map((sound) => (
                <div key={sound.id} className="flex items-center gap-4 rounded-2xl bg-white/3 backdrop-blur-xl p-4">
                  <div className="text-[32px]">{sound.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div className="font-medium">{sound.name}</div>
                      <div className="text-sm text-white/60">{soundVolumes[sound.id]}%</div>
                    </div>
                    <input 
                      type="range" 
                      min="0" 
                      max="100" 
                      value={soundVolumes[sound.id]} 
                      onChange={(e) => {
                        const newVolume = Number(e.target.value);
                        setSoundVolumes({
                          ...soundVolumes,
                          [sound.id]: newVolume
                        });
                      }}
                      className="mt-2 w-full" 
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => {
                  setSoundVolumes({ rain: 0, ocean: 0, forest: 0, none: 0 });
                }}
                className="flex-1 rounded-full border border-white/10 py-3 transition hover:bg-white/5"
              >
                Mute All
              </button>
              <button
                onClick={() => {
                  setSoundVolumes({ rain: 50, ocean: 50, forest: 50, none: 0 });
                }}
                className="flex-1 rounded-full bg-gradient-to-r from-orange-500/75 to-orange-400/75 py-3 transition hover:brightness-105"
              >
                Reset to 50%
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick Reset Modal */}
      {showQuickReset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[24px] bg-gradient-to-br from-violet-500/75 to-indigo-400/75 backdrop-blur-xl p-8 shadow-2xl">
            <div className="text-center">
              <div className="text-[64px]">😤</div>
              <h3 className="mt-4 text-[28px] font-semibold">Take a breath.</h3>
              <p className="mt-2 text-[18px] text-white/90">Want a quick reset?</p>
              <div className="mt-6 flex justify-center gap-4">
                <button
                  onClick={() => {
                    setShowQuickReset(false);
                    setSelectedPattern(breathingPatterns[2]); // Calm Breathing
                    setIsActive(true);
                    setPhase("inhale");
                    setCountdown(breathingPatterns[2].inhale);
                  }}
                  className="rounded-full bg-white/20 px-8 py-3 text-[18px] font-medium transition hover:bg-white/30"
                >
                  Yes, let's do it!
                </button>
                <button
                  onClick={() => setShowQuickReset(false)}
                  className="rounded-full border-2 border-white/30 px-8 py-3 text-[18px] font-medium transition hover:bg-white/20"
                >
                  Maybe later
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Stress Scan Modal */}
      {showStressScan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[24px] bg-gradient-to-br from-orange-400/75 to-pink-400/75 backdrop-blur-xl backdrop-blur-xl p-8 shadow-2xl">
            <div className="text-center">
              <div className="text-[64px]">🧠</div>
              <h3 className="mt-4 text-[24px] font-semibold">AI Stress Analysis</h3>
              <div className="mt-6 rounded-2xl bg-white/20 p-6">
                <div className="text-[48px] font-bold">Medium</div>
                <div className="mt-2 text-white/90">Stress Level</div>
              </div>
              <div className="mt-4 text-left text-white/90">
                <p className="font-medium">Recommendations:</p>
                <p className="mt-2">• Take a 5-minute break</p>
                <p className="mt-1">• Try box breathing</p>
                <p className="mt-1">• Step away from screen</p>
              </div>
              <button
                onClick={() => setShowStressScan(false)}
                className="mt-6 rounded-full bg-white/20 px-8 py-3 transition hover:bg-white/30"
              >
                Got it!
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="rounded-[24px] bg-white/3 backdrop-blur-xl p-6 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
        <div className="mb-4 flex items-center justify-between">
          <div className="text-[18px] font-medium">Ambient Sounds</div>
          {selectedSound.id !== 'none' && (
            <div className="text-sm text-white/60">
              {selectedSound.name}: {soundVolumes[selectedSound.id]}%
            </div>
          )}
        </div>
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          {ambientSounds.map((sound) => (
            <button
              key={sound.id}
              onClick={() => {
                setSelectedSound(sound);
                if (sound.id !== 'none') {
                  setSoundEnabled(true);
                }
              }}
              className={`flex flex-col items-center gap-2 rounded-2xl border-2 p-4 transition hover:scale-105 ${
                selectedSound.id === sound.id
                  ? "border-cyan-400 bg-cyan-500/20 backdrop-blur-xl shadow-[0_0_20px_rgba(34,211,238,0.3)]"
                  : "border-white/10 bg-white/3 backdrop-blur-xl hover:border-white/20"
              }`}
            >
              <div className="text-[32px]">{sound.icon}</div>
              <div className="text-sm">{sound.name}</div>
              {selectedSound.id === sound.id && sound.id !== 'none' && (
                <div className="mt-1 text-xs text-cyan-400">Playing</div>
              )}
            </button>
          ))}
        </div>
        {selectedSound.id !== 'none' && (
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm text-white/60">
              <span>Volume</span>
              <span>{soundVolumes[selectedSound.id]}%</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={soundVolumes[selectedSound.id]} 
              onChange={(e) => {
                const newVolume = Number(e.target.value);
                setSoundVolumes({
                  ...soundVolumes,
                  [selectedSound.id]: newVolume
                });
              }}
              className="mt-2 w-full" 
            />
          </div>
        )}
      </div>
    </div>
  );
}









