import { Trophy, Star, Zap, Award, Crown } from "lucide-react";

const achievements = [
  { id: 1, title: "3 Days Focus Streak", icon: "🔥", unlocked: true, xp: 100 },
  { id: 2, title: "Hydration Master", icon: "💧", unlocked: true, xp: 150 },
  { id: 3, title: "Perfect Posture Week", icon: "🪑", unlocked: false, xp: 200 },
  { id: 4, title: "Meditation Guru", icon: "🧘", unlocked: false, xp: 250 },
  { id: 5, title: "Break Champion", icon: "⏸️", unlocked: true, xp: 100 },
  { id: 6, title: "Early Bird", icon: "🌅", unlocked: false, xp: 150 },
];

const themes = [
  { id: "default", name: "Ocean Blue", color: "from-cyan-500/75 to-sky-400/75", locked: false },
  { id: "sunset", name: "Sunset Orange", color: "from-orange-400/75 to-pink-400/75", locked: false },
  { id: "forest", name: "Forest Green", color: "from-green-400/75 to-emerald-400/75", locked: true, requiredXP: 500 },
  { id: "royal", name: "Royal Purple", color: "from-violet-500/75 to-indigo-400/75", locked: true, requiredXP: 1000 },
];

export default function GamificationHub() {
  const currentXP = 750;
  const currentLevel = 7;
  const xpToNextLevel = 250;
  const totalXP = 1000;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold tracking-tight">Gamification Hub</h1>
      </div>

      <div className="rounded-[24px] bg-gradient-to-br from-violet-500/75 to-indigo-400/75 backdrop-blur-xl p-8 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              <Crown size={32} />
              <div className="text-[48px] font-bold">Level {currentLevel}</div>
            </div>
            <div className="mt-2 text-[18px] text-white/80">{currentXP} XP</div>
          </div>
          <div className="text-right">
            <div className="text-sm text-white/70">Next Level</div>
            <div className="text-[24px] font-semibold">{xpToNextLevel} XP</div>
          </div>
        </div>
        <div className="mt-6">
          <div className="h-4 rounded-full bg-white/20">
            <div
              className="h-4 rounded-full bg-white/90"
              style={{ width: `${(currentXP / totalXP) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="rounded-[22px] bg-white/3 backdrop-blur-xl p-5 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
          <div className="flex items-center gap-2 text-white/80">
            <Zap size={20} />
            Current Streak
          </div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">12</div>
          <div className="mt-2 text-sm text-white/70">days 🔥</div>
        </div>
        <div className="rounded-[22px] bg-white/3 backdrop-blur-xl p-5 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
          <div className="flex items-center gap-2 text-white/80">
            <Trophy size={20} />
            Achievements
          </div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">3/6</div>
          <div className="mt-2 text-sm text-white/70">Unlocked</div>
        </div>
        <div className="rounded-[22px] bg-white/3 backdrop-blur-xl p-5 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
          <div className="flex items-center gap-2 text-white/80">
            <Star size={20} />
            Total XP
          </div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">{currentXP}</div>
          <div className="mt-2 text-sm text-white/70">Earned</div>
        </div>
      </div>

      <div className="rounded-[24px] bg-white/3 backdrop-blur-xl p-6 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
        <div className="mb-4 text-[18px] font-medium">Achievements</div>
        <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`flex items-center gap-4 rounded-2xl border-2 p-4 ${
                achievement.unlocked
                  ? "border-yellow-400 bg-yellow-500/20"
                  : "border-white/10 bg-white/5 opacity-50"
              }`}
            >
              <div className="text-[40px]">{achievement.icon}</div>
              <div className="flex-1">
                <div className="font-medium">{achievement.title}</div>
                <div className="text-sm text-white/60">+{achievement.xp} XP</div>
              </div>
              {achievement.unlocked && <Award size={24} className="text-yellow-400" />}
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-[24px] bg-white/3 backdrop-blur-xl p-6 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
        <div className="mb-4 text-[18px] font-medium">Unlock Themes</div>
        <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
          {themes.map((theme) => (
            <button
              key={theme.id}
              disabled={theme.locked}
              className={`rounded-2xl bg-gradient-to-br ${theme.color} p-6 text-left transition ${
                theme.locked ? "opacity-50" : "hover:-translate-y-1"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="text-[20px] font-semibold">{theme.name}</div>
                {theme.locked && <div className="text-[24px]">🔒</div>}
              </div>
              {theme.locked && (
                <div className="mt-2 text-sm text-white/80">Requires {theme.requiredXP} XP</div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}








