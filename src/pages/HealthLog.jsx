import { Plus, Calendar } from "lucide-react";
import { useState } from "react";

const initialLogEntries = [
  { time: "9:00 AM", activity: "Morning stretch", duration: "5 min", type: "Movement", status: "completed" },
  { time: "10:30 AM", activity: "Hydration", duration: "1 cup", type: "Hydration", status: "completed" },
  { time: "11:00 AM", activity: "Eye rest break", duration: "3 min", type: "Eye Care", status: "completed" },
  { time: "12:00 PM", activity: "Standing session", duration: "30 min", type: "Posture", status: "completed" },
  { time: "1:00 PM", activity: "Medication", duration: "-", type: "Medicine", status: "completed" },
  { time: "2:00 PM", activity: "Posture check", duration: "2 min", type: "Posture", status: "missed" },
  { time: "3:00 PM", activity: "Hydration", duration: "1 cup", type: "Hydration", status: "completed" },
  { time: "4:00 PM", activity: "Stretch break", duration: "5 min", type: "Movement", status: "completed" },
];

export default function HealthLog() {
  const [logEntries, setLogEntries] = useState(initialLogEntries);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showAddEntry, setShowAddEntry] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [newEntry, setNewEntry] = useState({
    time: "",
    activity: "",
    duration: "",
    type: "Movement",
    status: "completed"
  });

  const handleAddEntry = () => {
    if (newEntry.time && newEntry.activity) {
      setLogEntries([...logEntries, newEntry]);
      setNewEntry({
        time: "",
        activity: "",
        duration: "",
        type: "Movement",
        status: "completed"
      });
      setShowAddEntry(false);
    }
  };

  const activityTypes = ["Movement", "Hydration", "Eye Care", "Posture", "Medicine", "Break", "Other"];
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold tracking-tight">Health Log</h1>
        <div className="flex gap-3">
          <button 
            onClick={() => setShowDatePicker(true)}
            className="inline-flex h-12 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 text-white transition hover:bg-white/10"
          >
            <Calendar size={18} />
            Select Date
          </button>
          <button 
            onClick={() => setShowAddEntry(true)}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-orange-500/75 to-orange-400/75 px-5 text-white shadow-[0_12px_35px_rgba(255,113,59,0.28)] transition hover:brightness-105"
          >
            <Plus size={18} />
            Add Entry
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-4">
        <div className="rounded-[22px] bg-gradient-to-br from-violet-500/75 to-indigo-400/75 backdrop-blur-xl p-5 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="text-white/80">Total Activities</div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">24</div>
          <div className="mt-2 text-sm text-white/70">Today</div>
        </div>
        <div className="rounded-[22px] bg-gradient-to-br from-orange-400/75 to-pink-400/75 backdrop-blur-xl p-5 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="text-white/80">Completed</div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">21</div>
          <div className="mt-2 text-sm text-white/70">87.5% rate</div>
        </div>
        <div className="rounded-[22px] bg-gradient-to-br from-cyan-500/75 to-sky-400/75 backdrop-blur-xl p-5 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="text-white/80">Sitting Time</div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">5.2h</div>
          <div className="mt-2 text-sm text-white/70">Within target</div>
        </div>
        <div className="rounded-[22px] bg-gradient-to-br from-violet-400/75 to-fuchsia-400/75 backdrop-blur-xl p-5 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="text-white/80">Movement</div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">48min</div>
          <div className="mt-2 text-sm text-white/70">Great job!</div>
        </div>
      </div>

      <div className="rounded-[24px] bg-white/3 backdrop-blur-xl p-6 shadow-[0_16px_40px_rgba(0,0,0,0.2)]">
        <div className="mb-4 text-[18px] font-medium">Today's Log</div>
        <div className="space-y-2">
          {logEntries.map((entry, index) => (
            <div
              key={index}
              className="grid grid-cols-[100px_1fr_120px_120px_100px] items-center gap-4 rounded-xl border border-transparent p-4 transition hover:border-white/10 hover:bg-white/[0.03]"
            >
              <div className="text-white/70">{entry.time}</div>
              <div className="text-[16px] font-medium">{entry.activity}</div>
              <div className="text-white/70">{entry.duration}</div>
              <div className="text-white/70">{entry.type}</div>
              <div>
                <span className={`inline-block rounded-full px-3 py-1 text-xs ${
                  entry.status === "completed" 
                    ? "bg-green-500/20 text-green-400" 
                    : "bg-red-500/20 text-red-400"
                }`}>
                  {entry.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Date Picker Modal */}
      {showDatePicker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[24px] bg-black/20 backdrop-blur-xl p-8 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-[24px] font-semibold">Select Date</h3>
              <button onClick={() => setShowDatePicker(false)} className="text-white/70 hover:text-white">✕</button>
            </div>
            <div className="mt-6">
              <label className="text-sm text-white/60">Choose a date to view log</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="mt-2 w-full rounded-full border border-white/10 bg-white/5 px-4 py-3 text-white outline-none"
              />
            </div>
            <div className="mt-6 rounded-2xl bg-cyan-500/20 p-4">
              <div className="text-sm text-cyan-300">
                📅 Viewing log for: {new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowDatePicker(false)}
                className="flex-1 rounded-full border border-white/10 py-3 transition hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowDatePicker(false)}
                className="flex-1 rounded-full bg-gradient-to-r from-orange-500/75 to-orange-400/75 py-3 transition hover:brightness-105"
              >
                View Log
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Entry Modal */}
      {showAddEntry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-[24px] bg-black/20 backdrop-blur-xl p-8 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-[24px] font-semibold">Add Health Log Entry</h3>
              <button onClick={() => setShowAddEntry(false)} className="text-white/70 hover:text-white">✕</button>
            </div>
            
            <div className="mt-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-white/60">Time</label>
                  <input
                    type="time"
                    value={newEntry.time}
                    onChange={(e) => setNewEntry({...newEntry, time: e.target.value})}
                    className="mt-2 w-full rounded-full border border-white/10 bg-white/5 px-4 py-3 text-white outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm text-white/60">Type</label>
                  <select
                    value={newEntry.type}
                    onChange={(e) => setNewEntry({...newEntry, type: e.target.value})}
                    className="mt-2 w-full rounded-full border border-white/10 bg-black/20 backdrop-blur-xl px-4 py-3 text-white outline-none [&>option]:bg-gray-900 [&>option]:text-white"
                    style={{ colorScheme: 'dark' }}
                  >
                    {activityTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-sm text-white/60">Activity</label>
                <input
                  type="text"
                  value={newEntry.activity}
                  onChange={(e) => setNewEntry({...newEntry, activity: e.target.value})}
                  placeholder="e.g., Morning stretch, Drink water..."
                  className="mt-2 w-full rounded-full border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/40"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-white/60">Duration</label>
                  <input
                    type="text"
                    value={newEntry.duration}
                    onChange={(e) => setNewEntry({...newEntry, duration: e.target.value})}
                    placeholder="e.g., 5 min, 1 cup..."
                    className="mt-2 w-full rounded-full border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/40"
                  />
                </div>
                <div>
                  <label className="text-sm text-white/60">Status</label>
                  <select
                    value={newEntry.status}
                    onChange={(e) => setNewEntry({...newEntry, status: e.target.value})}
                    className="mt-2 w-full rounded-full border border-white/10 bg-black/20 backdrop-blur-xl px-4 py-3 text-white outline-none [&>option]:bg-gray-900 [&>option]:text-white"
                    style={{ colorScheme: 'dark' }}
                  >
                    <option value="completed">Completed</option>
                    <option value="missed">Missed</option>
                    <option value="planned">Planned</option>
                  </select>
                </div>
              </div>

              <div className="rounded-2xl bg-violet-500/20 p-4">
                <div className="text-sm text-violet-300">
                  💡 Tip: Add entries throughout the day to track your health activities accurately
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowAddEntry(false)}
                className="flex-1 rounded-full border border-white/10 py-3 transition hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                onClick={handleAddEntry}
                disabled={!newEntry.time || !newEntry.activity}
                className="flex-1 rounded-full bg-gradient-to-r from-orange-500/75 to-orange-400/75 py-3 transition hover:brightness-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add Entry
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}








