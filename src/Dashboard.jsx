import React, { useState } from "react";
import {
  LayoutDashboard,
  Clock3,
  FileBarChart2,
  CheckSquare,
  PlayCircle,
  FolderKanban,
  Heart,
  Activity,
  X,
  Settings,
  Bell,
  User,
} from "lucide-react";

// Import page components
import DoThisNow from "./pages/DoThisNow";
import Habits from "./pages/Habits";
import Goals from "./pages/Goals";
import FocusMode from "./pages/FocusMode";
import GamificationHub from "./pages/GamificationHub";
import HealthLog from "./pages/HealthLog";
import HealthTasks from "./pages/HealthTasks";
import HydrationTracker from "./pages/HydrationTracker";
import Insights from "./pages/Insights";
import LiveFeed from "./pages/LiveFeed";
import MiniWorkout from "./pages/MiniWorkout";
import MoodBoost from "./pages/MoodBoost";
import Plans from "./pages/Plans";
import PostureCheck from "./pages/PostureCheck";
import Profiles from "./pages/Profiles";
import Programs from "./pages/Programs";
import RelaxBreathing from "./pages/RelaxBreathing";
import Sessions from "./pages/Sessions";
import SmartBreaks from "./pages/SmartBreaks";
import TimelineReplay from "./pages/TimelineReplay";
import useAppStore from "./store/useAppStore";

const navGroups = [
  {
    title: "Main",
    items: [
      { key: "do-this-now", label: "AI Recommendations", icon: LayoutDashboard },
      { key: "health-log", label: "Health Log", icon: Heart },
      { key: "insights", label: "Insights", icon: FileBarChart2 },
    ],
  },
  {
    title: "Activities",
    items: [
      { key: "focus-mode", label: "Focus Mode", icon: Clock3 },
      { key: "smart-breaks", label: "Smart Breaks", icon: Clock3 },
      { key: "posture-check", label: "Posture Check", icon: Activity },
      { key: "hydration", label: "Hydration", icon: Activity },
      { key: "mini-workout", label: "Mini Workout", icon: PlayCircle },
      { key: "relax-breathing", label: "Relax & Breathing", icon: Heart },
      { key: "mood-boost", label: "Mood Boost", icon: Heart },
    ],
  },
  {
    title: "Progress",
    items: [
      { key: "habits", label: "Habits", icon: CheckSquare },
      { key: "goals", label: "Goals", icon: FolderKanban },
      { key: "programs", label: "Programs", icon: FolderKanban },
      { key: "sessions", label: "Sessions", icon: PlayCircle },
      { key: "health-tasks", label: "Health Tasks", icon: CheckSquare },
    ],
  },
  {
    title: "More",
    items: [
      { key: "gamification", label: "Gamification Hub", icon: Activity },
      { key: "timeline", label: "Timeline Replay", icon: Clock3 },
      { key: "live-feed", label: "Live Feed", icon: Activity },
      { key: "plans", label: "Plans", icon: FolderKanban },
      { key: "profiles", label: "Profiles", icon: LayoutDashboard },
    ],
  },
];

export default function Dashboard() {
  const [activePage, setActivePage] = useState("do-this-now");
  const [showSettings, setShowSettings] = useState(false);
  
  // Use settings from store
  const settings = useAppStore((state) => state.settings);
  const updateSettings = useAppStore((state) => state.updateSettings);
  const toggleSetting = useAppStore((state) => state.toggleSetting);



  const handleSidebar = (page) => {
    setActivePage(page);
  };

  return (
    <div className="h-screen overflow-hidden relative">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-[#0a0e27] via-[#1a1f3a] to-[#0f1629]"
        style={{ 
          backgroundImage: `url(${process.env.PUBLIC_URL}/Background.png)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/20"></div>
      </div>

      <div className="flex h-full overflow-hidden relative z-10">
        <aside className="flex w-[240px] h-full flex-col border-r border-white/5 bg-black/10 backdrop-blur-xl px-4 py-5 text-white overflow-y-auto">
          <button
            onClick={() => handleSidebar("do-this-now")}
            className="mb-5 flex items-center gap-3 text-left flex-shrink-0"
          >
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-orange-500 to-orange-400" />
            <div className="text-lg font-semibold">Do This Now</div>
          </button>

          <nav className="space-y-6 flex-1">
            {navGroups.map((group) => (
              <div key={group.title}>
                <div className="mb-3 text-xs font-medium text-white/50 uppercase tracking-wider">{group.title}</div>
                <div className="space-y-2">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const active = activePage === item.key;
                    return (
                      <button
                        key={item.key}
                        onClick={() => handleSidebar(item.key)}
                        className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                          active
                            ? "bg-white/15 backdrop-blur-xl text-white shadow-md"
                            : "text-white/75 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <Icon size={16} />
                        <span className="text-sm">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </aside>

        <main className="flex-1 bg-transparent backdrop-blur-sm text-white overflow-hidden flex flex-col">
          <header className="flex items-center justify-between gap-4 border-b border-white/5 bg-black/10 backdrop-blur-xl px-6 py-4 flex-shrink-0">
            <div className="flex-1">
              <h2 className="text-[20px] font-semibold">Health Dashboard</h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => alert('Notifications coming soon!')}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-white/60 transition hover:bg-white/10 hover:text-white"
                title="Notifications"
              >
                <Bell size={20} />
              </button>
              <button
                onClick={() => {
                  setShowSettings(true);
                }}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-white/60 transition hover:bg-white/10 hover:text-white"
                title="Settings"
              >
                <Settings size={20} />
              </button>
              <button
                onClick={() => handleSidebar('profiles')}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-white/60 transition hover:bg-white/10 hover:text-white"
                title="Profile"
              >
                <User size={20} />
              </button>
              <button
                onClick={() => window.close()}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-white/60 transition hover:bg-red-500/20 hover:text-red-400"
                title="Close"
              >
                <X size={20} />
              </button>
            </div>
          </header>

          {/* Settings Modal */}
          {showSettings && (
            <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={() => setShowSettings(false)}>
              <div className="w-full max-w-2xl rounded-[24px] bg-black/90 backdrop-blur-xl p-8 shadow-2xl border border-white/10 mx-4" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-[24px] font-semibold">Settings</h3>
                  <button 
                    onClick={() => setShowSettings(false)} 
                    className="text-white/70 hover:text-white transition"
                  >
                    <X size={24} />
                  </button>
                </div>

                <div className="space-y-6 max-h-[60vh] overflow-y-auto">
                  {/* Smart Features */}
                  <div>
                    <h4 className="text-lg font-semibold mb-4">Smart Features</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition">
                        <div>
                          <div className="font-medium">Activity Detection</div>
                          <div className="text-sm text-white/60">Delay breaks when actively typing</div>
                        </div>
                        <button 
                          onClick={() => toggleSetting('activityDetection')}
                          className={`h-6 w-11 rounded-full relative transition ${settings.activityDetection ? 'bg-green-500 hover:bg-green-600' : 'bg-gray-600 hover:bg-gray-700'}`}
                        >
                          <div className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-lg transition-all ${settings.activityDetection ? 'right-1' : 'left-1'}`}></div>
                        </button>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition">
                        <div>
                          <div className="font-medium">Meeting Detection</div>
                          <div className="text-sm text-white/60">Skip breaks during meetings</div>
                        </div>
                        <button 
                          onClick={() => toggleSetting('meetingDetection')}
                          className={`h-6 w-11 rounded-full relative transition ${settings.meetingDetection ? 'bg-green-500 hover:bg-green-600' : 'bg-gray-600 hover:bg-gray-700'}`}
                        >
                          <div className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-lg transition-all ${settings.meetingDetection ? 'right-1' : 'left-1'}`}></div>
                        </button>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition">
                        <div>
                          <div className="font-medium">Intensity Adjustment</div>
                          <div className="text-sm text-white/60">Shorten breaks during intense work</div>
                        </div>
                        <button 
                          onClick={() => toggleSetting('intensityAdjustment')}
                          className={`h-6 w-11 rounded-full relative transition ${settings.intensityAdjustment ? 'bg-green-500 hover:bg-green-600' : 'bg-gray-600 hover:bg-gray-700'}`}
                        >
                          <div className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-lg transition-all ${settings.intensityAdjustment ? 'right-1' : 'left-1'}`}></div>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Notifications */}
                  <div>
                    <h4 className="text-lg font-semibold mb-4">Notifications</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition">
                        <div>
                          <div className="font-medium">Desktop Notifications</div>
                          <div className="text-sm text-white/60">Show system notifications</div>
                        </div>
                        <button 
                          onClick={() => toggleSetting('desktopNotifications')}
                          className={`h-6 w-11 rounded-full relative transition ${settings.desktopNotifications ? 'bg-green-500 hover:bg-green-600' : 'bg-gray-600 hover:bg-gray-700'}`}
                        >
                          <div className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-lg transition-all ${settings.desktopNotifications ? 'right-1' : 'left-1'}`}></div>
                        </button>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition">
                        <div>
                          <div className="font-medium">Sound Alerts</div>
                          <div className="text-sm text-white/60">Play sound for reminders</div>
                        </div>
                        <button 
                          onClick={() => toggleSetting('soundAlerts')}
                          className={`h-6 w-11 rounded-full relative transition ${settings.soundAlerts ? 'bg-green-500 hover:bg-green-600' : 'bg-gray-600 hover:bg-gray-700'}`}
                        >
                          <div className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-lg transition-all ${settings.soundAlerts ? 'right-1' : 'left-1'}`}></div>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Appearance */}
                  <div>
                    <h4 className="text-lg font-semibold mb-4">Appearance</h4>
                    <div className="p-4 rounded-xl bg-white/5">
                      <div className="font-medium mb-2">Theme</div>
                      <div className="flex gap-3">
                        <button 
                          onClick={() => updateSettings({ theme: 'dark' })}
                          className={`flex-1 py-2 px-4 rounded-lg font-medium transition ${settings.theme === 'dark' ? 'bg-gradient-to-br from-violet-500/75 to-indigo-400/75 text-white' : 'bg-white/10 text-white/60 hover:bg-white/20 hover:text-white'}`}
                        >
                          Dark
                        </button>
                        <button 
                          onClick={() => updateSettings({ theme: 'light' })}
                          className={`flex-1 py-2 px-4 rounded-lg font-medium transition ${settings.theme === 'light' ? 'bg-gradient-to-br from-violet-500/75 to-indigo-400/75 text-white' : 'bg-white/10 text-white/60 hover:bg-white/20 hover:text-white'}`}
                        >
                          Light
                        </button>
                        <button 
                          onClick={() => updateSettings({ theme: 'auto' })}
                          className={`flex-1 py-2 px-4 rounded-lg font-medium transition ${settings.theme === 'auto' ? 'bg-gradient-to-br from-violet-500/75 to-indigo-400/75 text-white' : 'bg-white/10 text-white/60 hover:bg-white/20 hover:text-white'}`}
                        >
                          Auto
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex gap-3">
                  <button
                    onClick={() => setShowSettings(false)}
                    className="flex-1 rounded-full border border-white/10 py-3 font-medium transition hover:bg-white/5"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      console.log('Settings saved:', settings);
                      setShowSettings(false);
                    }}
                    className="flex-1 rounded-full bg-gradient-to-r from-orange-500/75 to-orange-400/75 py-3 font-medium transition hover:brightness-105"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}

          <section className="px-6 py-6 flex-1 overflow-y-auto scrollbar-hide" style={{scrollbarWidth: 'none', msOverflowStyle: 'none'}}>
            {activePage === "do-this-now" && <DoThisNow />}
            {activePage === "health-log" && <HealthLog />}
            {activePage === "insights" && <Insights />}
            {activePage === "focus-mode" && <FocusMode />}
            {activePage === "smart-breaks" && <SmartBreaks />}
            {activePage === "posture-check" && <PostureCheck />}
            {activePage === "hydration" && <HydrationTracker />}
            {activePage === "mini-workout" && <MiniWorkout />}
            {activePage === "relax-breathing" && <RelaxBreathing />}
            {activePage === "mood-boost" && <MoodBoost />}
            {activePage === "habits" && <Habits />}
            {activePage === "goals" && <Goals />}
            {activePage === "programs" && <Programs />}
            {activePage === "sessions" && <Sessions />}
            {activePage === "health-tasks" && <HealthTasks />}
            {activePage === "gamification" && <GamificationHub />}
            {activePage === "timeline" && <TimelineReplay />}
            {activePage === "live-feed" && <LiveFeed />}
            {activePage === "plans" && <Plans />}
            {activePage === "profiles" && <Profiles />}
          </section>
        </main>
      </div>


    </div>
  );
}



