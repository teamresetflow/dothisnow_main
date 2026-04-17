import { useState } from "react";
import { TrendingUp, TrendingDown, Download, Info } from "lucide-react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, BarChart, Bar } from "recharts";

const postureData = [
  { day: "Mon", score: 85 },
  { day: "Tue", score: 88 },
  { day: "Wed", score: 82 },
  { day: "Thu", score: 90 },
  { day: "Fri", score: 87 },
  { day: "Sat", score: 92 },
  { day: "Sun", score: 89 },
];

const hydrationData = [
  { day: "Mon", cups: 7 },
  { day: "Tue", cups: 8 },
  { day: "Wed", cups: 6 },
  { day: "Thu", cups: 8 },
  { day: "Fri", cups: 7 },
  { day: "Sat", cups: 9 },
  { day: "Sun", cups: 8 },
];

const moodData = [
  { day: "Mon", mood: 7 },
  { day: "Tue", mood: 8 },
  { day: "Wed", mood: 6 },
  { day: "Thu", mood: 9 },
  { day: "Fri", mood: 8 },
  { day: "Sat", mood: 9 },
  { day: "Sun", mood: 8 },
];

export default function Insights() {
  const [selectedMetric, setSelectedMetric] = useState(null);
  const [toast, setToast] = useState("");

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 2000);
  };

  const handleExport = () => {
    // Create CSV data
    const csvData = [
      ["Metric", "Value", "Trend"],
      ["Posture Trend", "+5%", "vs last week"],
      ["Break Compliance", "92%", "Excellent"],
      ["Sitting Duration", "-12%", "Great progress"],
      ["", "", ""],
      ["Weekly Posture Scores", "", ""],
      ...postureData.map(d => [d.day, d.score, ""]),
      ["", "", ""],
      ["Hydration Data", "", ""],
      ...hydrationData.map(d => [d.day, d.cups + " cups", ""]),
      ["", "", ""],
      ["Mood & Stress", "", ""],
      ...moodData.map(d => [d.day, d.mood + "/10", ""]),
    ];

    const csv = csvData.map(row => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `health-insights-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    showToast("Report exported successfully!");
  };

  const handleCardClick = (metric) => {
    setSelectedMetric(metric);
    showToast(`Viewing ${metric} details`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold tracking-tight">Health Insights</h1>
        <button 
          onClick={handleExport}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-orange-500/75 to-orange-400/75 px-5 text-white shadow-[0_12px_35px_rgba(255,113,59,0.28)] transition hover:brightness-105 active:scale-95"
        >
          <Download size={18} />
          Export Report
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <button
          onClick={() => handleCardClick("Posture Trend")}
          className={`rounded-[22px] bg-gradient-to-br from-violet-500/75 to-indigo-400/75 backdrop-blur-xl p-5 shadow-[0_18px_50px_rgba(0,0,0,0.22)] text-left transition hover:scale-105 ${
            selectedMetric === "Posture Trend" ? "ring-4 ring-white/50" : ""
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="text-white/80">Posture Trend</div>
            <TrendingUp size={20} className="text-white" />
          </div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">+5%</div>
          <div className="mt-2 text-sm text-white/70">vs last week</div>
        </button>
        <button
          onClick={() => handleCardClick("Break Compliance")}
          className={`rounded-[22px] bg-gradient-to-br from-cyan-500/75 to-sky-400/75 backdrop-blur-xl p-5 shadow-[0_18px_50px_rgba(0,0,0,0.22)] text-left transition hover:scale-105 ${
            selectedMetric === "Break Compliance" ? "ring-4 ring-white/50" : ""
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="text-white/80">Break Compliance</div>
            <TrendingUp size={20} className="text-white" />
          </div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">92%</div>
          <div className="mt-2 text-sm text-white/70">Excellent!</div>
        </button>
        <button
          onClick={() => handleCardClick("Sitting Duration")}
          className={`rounded-[22px] bg-gradient-to-br from-orange-400/75 to-pink-400/75 backdrop-blur-xl p-5 shadow-[0_18px_50px_rgba(0,0,0,0.22)] text-left transition hover:scale-105 ${
            selectedMetric === "Sitting Duration" ? "ring-4 ring-white/50" : ""
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="text-white/80">Sitting Duration</div>
            <TrendingDown size={20} className="text-white" />
          </div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">-12%</div>
          <div className="mt-2 text-sm text-white/70">Great progress</div>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="rounded-[24px] bg-white/3 backdrop-blur-xl p-6 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
          <div className="mb-6 flex items-center justify-between">
            <div className="text-[18px] font-medium">Weekly Posture Score</div>
            <button
              onClick={() => showToast("Average posture score: 87/100")}
              className="rounded-full p-2 text-white/60 transition hover:bg-white/10 hover:text-white"
            >
              <Info size={18} />
            </button>
          </div>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart 
                data={postureData}
                margin={{ top: 5, right: 5, left: -20, bottom: 5 }}
                onClick={(data) => {
                  if (data && data.activeLabel) {
                    showToast(`${data.activeLabel}: ${data.activePayload[0].value} score`);
                  }
                }}
              >
                <XAxis dataKey="day" tick={{ fill: "rgba(255,255,255,0.65)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "rgba(255,255,255,0.65)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, color: "white" }} />
                <Line type="monotone" dataKey="score" stroke="#8B7BFF" strokeWidth={3} dot={{ fill: "#8B7BFF", r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-[24px] bg-white/3 backdrop-blur-xl p-6 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
          <div className="mb-6 flex items-center justify-between">
            <div className="text-[18px] font-medium">Hydration Consistency</div>
            <button
              onClick={() => showToast("Average: 7.6 cups per day")}
              className="rounded-full p-2 text-white/60 transition hover:bg-white/10 hover:text-white"
            >
              <Info size={18} />
            </button>
          </div>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart 
                data={hydrationData}
                margin={{ top: 5, right: 5, left: -20, bottom: 5 }}
                onClick={(data) => {
                  if (data && data.activeLabel) {
                    showToast(`${data.activeLabel}: ${data.activePayload[0].value} cups`);
                  }
                }}
              >
                <XAxis dataKey="day" tick={{ fill: "rgba(255,255,255,0.65)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "rgba(255,255,255,0.65)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Bar dataKey="cups" fill="#42D5FF" radius={[8, 8, 0, 0]} isAnimationActive={false} background={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="rounded-[24px] bg-white/3 backdrop-blur-xl p-6 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
        <div className="mb-6 flex items-center justify-between">
          <div className="text-[18px] font-medium">Mood & Stress Trend</div>
          <button
            onClick={() => showToast("Average mood: 7.9/10")}
            className="rounded-full p-2 text-white/60 transition hover:bg-white/10 hover:text-white"
          >
            <Info size={18} />
          </button>
        </div>
        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart 
              data={moodData}
              margin={{ top: 5, right: 5, left: -20, bottom: 5 }}
              onClick={(data) => {
                if (data && data.activeLabel) {
                  showToast(`${data.activeLabel}: ${data.activePayload[0].value}/10 mood`);
                }
              }}
            >
              <XAxis dataKey="day" tick={{ fill: "rgba(255,255,255,0.65)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.65)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, color: "white" }} />
              <Line type="monotone" dataKey="mood" stroke="#F472B6" strokeWidth={3} dot={{ fill: "#F472B6", r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {toast && (
        <div className="fixed bottom-5 right-5 rounded-full border border-white/10 bg-black/20 backdrop-blur-xl px-5 py-3 text-sm text-white shadow-2xl animate-in fade-in slide-in-from-bottom-2">
          {toast}
        </div>
      )}
    </div>
  );
}








