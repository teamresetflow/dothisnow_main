import { Sparkles } from "lucide-react";
import { useState } from "react";

const moods = [
  { emoji: "😐", label: "Neutral", response: "Let's add some energy to your day!", action: "Quick stretch?" },
  { emoji: "😴", label: "Tired", response: "Let's wake up!", action: "2-min energizing stretch?" },
  { emoji: "😤", label: "Stressed", response: "Take a breath.", action: "Want a quick reset?" },
  { emoji: "😄", label: "Happy", response: "Amazing! Keep that energy!", action: "Celebrate with movement?" },
  { emoji: "😰", label: "Anxious", response: "Let's calm down together.", action: "Try breathing exercise?" },
  { emoji: "🤩", label: "Energized", response: "You're on fire!", action: "Channel that energy!" },
];

const motivationalQuotes = [
  "You're doing better than you think! 💪",
  "Small steps lead to big changes! ⭐",
  "Your health is an investment, not an expense! 💎",
  "Progress, not perfection! 🎯",
  "You showed up today. That's what matters! ✨",
];

const funnyJokes = [
  "Why don't programmers like nature? It has too many bugs! 🐛",
  "I told my computer I needed a break... it froze! ❄️",
  "Why did the developer go broke? Because he used up all his cache! 💸",
];

export default function MoodBoost() {
  const [selectedMood, setSelectedMood] = useState(null);
  const [showMotivation, setShowMotivation] = useState(false);
  const [currentQuote, setCurrentQuote] = useState(0);
  const [showLogModal, setShowLogModal] = useState(false);
  const [showAISuggestion, setShowAISuggestion] = useState(false);
  const [showQuickBoost, setShowQuickBoost] = useState(false);
  const [showJournal, setShowJournal] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [journalText, setJournalText] = useState("");
  const [moodNote, setMoodNote] = useState("");

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
    setShowMotivation(false);
  };

  const getRandomQuote = () => {
    setCurrentQuote(Math.floor(Math.random() * motivationalQuotes.length));
    setShowMotivation(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold tracking-tight">Mood Boost</h1>
        <button
          onClick={getRandomQuote}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-orange-500/75 to-orange-400/75 px-5 text-white shadow-[0_12px_35px_rgba(255,113,59,0.28)] transition hover:brightness-105"
        >
          <Sparkles size={18} />
          Motivate Me
        </button>
      </div>

      <div className="rounded-[24px] bg-white/3 backdrop-blur-xl p-8 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
        <div className="text-center">
          <div className="text-[18px] font-medium">How are you feeling right now?</div>
          <div className="mt-8 grid grid-cols-3 gap-4 xl:grid-cols-6">
            {moods.map((mood) => (
              <button
                key={mood.label}
                onClick={() => handleMoodSelect(mood)}
                className={`flex flex-col items-center gap-3 rounded-2xl border-2 p-6 transition ${
                  selectedMood?.label === mood.label
                    ? "border-orange-400 bg-orange-500/20"
                    : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10"
                }`}
              >
                <div className="text-[48px]">{mood.emoji}</div>
                <div className="text-sm">{mood.label}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {selectedMood && (
        <div className="rounded-[24px] bg-gradient-to-br from-violet-500/75 to-indigo-400/75 backdrop-blur-xl p-8 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="text-center">
            <div className="text-[64px]">{selectedMood.emoji}</div>
            <div className="mt-4 text-[28px] font-semibold">{selectedMood.response}</div>
            <div className="mt-3 text-[18px] text-white/80">{selectedMood.action}</div>
            <div className="mt-6 flex justify-center gap-4">
              <button className="rounded-full bg-white/20 px-6 py-3 transition hover:bg-white/30">
                Yes, let's do it!
              </button>
              <button
                onClick={() => setSelectedMood(null)}
                className="rounded-full border border-white/30 px-6 py-3 transition hover:bg-white/10"
              >
                Maybe later
              </button>
            </div>
          </div>
        </div>
      )}

      {showMotivation && (
        <div className="rounded-[24px] bg-gradient-to-br from-cyan-500/75 to-sky-400/75 backdrop-blur-xl p-8 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="text-center">
            <div className="text-[48px]">✨</div>
            <div className="mt-4 text-[24px] font-semibold">{motivationalQuotes[currentQuote]}</div>
          </div>
        </div>
      )}

      <div className="rounded-[24px] bg-white/3 backdrop-blur-xl p-6 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
        <div className="mb-4 text-[18px] font-medium">Mood Actions</div>
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-5">
          <button onClick={() => setShowLogModal(true)} className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20 hover:bg-white/10">
            <div className="text-[32px]">😊</div>
            <div className="text-sm">Log Mood</div>
          </button>
          <button onClick={() => setShowAISuggestion(true)} className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20 hover:bg-white/10">
            <div className="text-[32px]">🧠</div>
            <div className="text-sm">AI Suggestion</div>
          </button>
          <button onClick={() => setShowQuickBoost(true)} className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20 hover:bg-white/10">
            <div className="text-[32px]">😂</div>
            <div className="text-sm">Quick Boost</div>
          </button>
          <button onClick={() => setShowJournal(true)} className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20 hover:bg-white/10">
            <div className="text-[32px]">📝</div>
            <div className="text-sm">Journal</div>
          </button>
          <button onClick={() => setShowHistory(true)} className="flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20 hover:bg-white/10">
            <div className="text-[32px]">📈</div>
            <div className="text-sm">Mood History</div>
          </button>
        </div>
      </div>

      {/* Log Mood Modal */}
      {showLogModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[24px] bg-black/20 backdrop-blur-xl p-8 shadow-2xl">
            <h3 className="text-[24px] font-semibold">Log Your Mood</h3>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {moods.map((mood) => (
                <button
                  key={mood.label}
                  onClick={() => setSelectedMood(mood)}
                  className={`flex flex-col items-center gap-2 rounded-2xl border-2 p-3 transition ${
                    selectedMood?.label === mood.label
                      ? "border-orange-400 bg-orange-500/20"
                      : "border-white/10 bg-white/5 hover:border-white/20"
                  }`}
                >
                  <div className="text-[32px]">{mood.emoji}</div>
                  <div className="text-xs">{mood.label}</div>
                </button>
              ))}
            </div>
            <textarea
              value={moodNote}
              onChange={(e) => setMoodNote(e.target.value)}
              placeholder="Add a note (optional)..."
              className="mt-4 w-full rounded-2xl border border-white/10 bg-white/5 p-4 text-white outline-none placeholder:text-white/40"
              rows={3}
            />
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowLogModal(false)}
                className="flex-1 rounded-full border border-white/10 py-3 transition hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowLogModal(false);
                  setMoodNote("");
                }}
                className="flex-1 rounded-full bg-gradient-to-r from-orange-500/75 to-orange-400/75 py-3 transition hover:brightness-105"
              >
                Save Mood
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI Suggestion Modal */}
      {showAISuggestion && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[24px] bg-gradient-to-br from-violet-500/75 to-indigo-400/75 backdrop-blur-xl p-8 shadow-2xl">
            <div className="text-center">
              <div className="text-[64px]">🧠</div>
              <h3 className="mt-4 text-[24px] font-semibold">AI Mood Analysis</h3>
              <p className="mt-4 text-white/90">Based on your recent mood patterns, I recommend:</p>
              <div className="mt-4 rounded-2xl bg-white/20 p-4 text-left">
                <div className="font-medium">• Take a 5-minute walk outside</div>
                <div className="mt-2 font-medium">• Try a breathing exercise</div>
                <div className="mt-2 font-medium">• Listen to uplifting music</div>
              </div>
              <button
                onClick={() => setShowAISuggestion(false)}
                className="mt-6 rounded-full bg-white/20 px-8 py-3 transition hover:bg-white/30"
              >
                Got it!
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick Boost Modal */}
      {showQuickBoost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[24px] bg-gradient-to-br from-orange-400/75 to-pink-400/75 backdrop-blur-xl p-8 shadow-2xl">
            <div className="text-center">
              <div className="text-[64px]">😂</div>
              <h3 className="mt-4 text-[24px] font-semibold">Quick Mood Boost!</h3>
              <p className="mt-4 text-[18px] text-white/90">{funnyJokes[Math.floor(Math.random() * funnyJokes.length)]}</p>
              <button
                onClick={() => setShowQuickBoost(false)}
                className="mt-6 rounded-full bg-white/20 px-8 py-3 transition hover:bg-white/30"
              >
                Haha! Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Journal Modal */}
      {showJournal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-[24px] bg-black/20 backdrop-blur-xl p-8 shadow-2xl">
            <h3 className="text-[24px] font-semibold">Mood Journal</h3>
            <p className="mt-2 text-white/60">Write about how you're feeling today...</p>
            <textarea
              value={journalText}
              onChange={(e) => setJournalText(e.target.value)}
              placeholder="Today I feel..."
              className="mt-4 w-full rounded-2xl border border-white/10 bg-white/5 p-4 text-white outline-none placeholder:text-white/40"
              rows={8}
            />
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowJournal(false)}
                className="flex-1 rounded-full border border-white/10 py-3 transition hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowJournal(false);
                  setJournalText("");
                }}
                className="flex-1 rounded-full bg-gradient-to-r from-orange-500/75 to-orange-400/75 py-3 transition hover:brightness-105"
              >
                Save Entry
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mood History Modal */}
      {showHistory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-3xl rounded-[24px] bg-black/20 backdrop-blur-xl p-8 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-[24px] font-semibold">Mood History</h3>
              <button onClick={() => setShowHistory(false)} className="text-white/70 hover:text-white">✕</button>
            </div>
            <div className="mt-6 space-y-3">
              {["Today", "Yesterday", "2 days ago", "3 days ago", "4 days ago"].map((day, i) => (
                <div key={day} className="flex items-center gap-4 rounded-2xl bg-white/5 p-4">
                  <div className="text-[32px]">{moods[i % moods.length].emoji}</div>
                  <div className="flex-1">
                    <div className="font-medium">{day}</div>
                    <div className="text-sm text-white/60">{moods[i % moods.length].label}</div>
                  </div>
                  <div className="text-sm text-white/60">3:45 PM</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="rounded-[24px] bg-gradient-to-br from-orange-400/75 to-pink-400/75 backdrop-blur-xl p-6 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
        <div className="flex items-center gap-3">
          <div className="text-[32px]">🧠</div>
          <div>
            <div className="font-semibold">AI Insight</div>
            <div className="text-sm text-white/80">You've been stressed for 3 days — want lighter tasks?</div>
          </div>
        </div>
      </div>
    </div>
  );
}








