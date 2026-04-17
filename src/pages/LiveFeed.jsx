import { Activity, Droplet, Eye, Heart, Coffee } from "lucide-react";

const healthEvents = [
  { time: "4:45 PM", icon: Activity, color: "#4ADE80", event: "Standing break completed", detail: "5 minutes" },
  { time: "3:10 PM", icon: Heart, color: "#F472B6", event: "Mood check-in submitted", detail: "Feeling good" },
  { time: "1:00 PM", icon: Eye, color: "#FB923C", event: "Skipped eye-rest reminder", detail: "Missed" },
  { time: "11:20 AM", icon: Droplet, color: "#42D5FF", event: "Hydration goal updated", detail: "6/8 cups" },
  { time: "10:00 AM", icon: Activity, color: "#4ADE80", event: "Stretch completed", detail: "Neck exercises" },
  { time: "9:15 AM", icon: Activity, color: "#FB923C", event: "Posture warning triggered", detail: "Slouching detected" },
  { time: "8:30 AM", icon: Coffee, color: "#8B7BFF", event: "Morning routine started", detail: "Day begins" },
];

export default function LiveFeed() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold tracking-tight">Live Health Feed</h1>
        <div className="flex gap-3">
          <select className="rounded-full border border-white/10 bg-black/20 backdrop-blur-xl px-4 py-2 text-sm text-white outline-none [&>option]:bg-gray-900 [&>option]:text-white">
            <option>Today</option>
            <option>This Week</option>
            <option>This Month</option>
          </select>
          <select className="rounded-full border border-white/10 bg-black/20 backdrop-blur-xl px-4 py-2 text-sm text-white outline-none [&>option]:bg-gray-900 [&>option]:text-white">
            <option>All Categories</option>
            <option>Movement</option>
            <option>Hydration</option>
            <option>Posture</option>
            <option>Mood</option>
          </select>
        </div>
      </div>

      <div className="rounded-[24px] bg-white/3 backdrop-blur-xl p-6 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
        <div className="space-y-4">
          {healthEvents.map((event, index) => {
            const Icon = event.icon;
            return (
              <button
                key={index}
                className="flex w-full items-start gap-4 rounded-2xl border border-transparent p-4 text-left transition hover:border-white/10 hover:bg-white/[0.03]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full" style={{ backgroundColor: `${event.color}20` }}>
                  <Icon size={20} style={{ color: event.color }} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div className="text-[18px] font-medium">{event.event}</div>
                    <div className="text-sm text-white/60">{event.time}</div>
                  </div>
                  <div className="mt-1 text-white/70">{event.detail}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}








