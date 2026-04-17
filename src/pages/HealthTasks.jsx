import { useState } from "react";
import { Plus, CheckCircle2, Circle, Clock, AlertCircle, X } from "lucide-react";

const initialTasks = [
  { id: 1, title: "Stretch neck for 2 minutes", priority: "high", time: "10:00 AM", status: "pending", recurrence: "Daily" },
  { id: 2, title: "Take medicine", priority: "high", time: "2:00 PM", status: "completed", recurrence: "Daily" },
  { id: 3, title: "Walk for 10 minutes", priority: "medium", time: "3:00 PM", status: "pending", recurrence: "Daily" },
  { id: 4, title: "Practice breathing exercise", priority: "medium", time: "4:00 PM", status: "pending", recurrence: "Daily" },
  { id: 5, title: "Complete evening journal", priority: "low", time: "8:00 PM", status: "pending", recurrence: "Daily" },
  { id: 6, title: "Eye exercise routine", priority: "medium", time: "11:00 AM", status: "snoozed", recurrence: "3x daily" },
  { id: 7, title: "Refill prescription", priority: "high", time: "Tomorrow", status: "pending", recurrence: "Monthly" },
  { id: 8, title: "Schedule checkup", priority: "medium", time: "This week", status: "pending", recurrence: "Quarterly" },
];

export default function HealthTasks() {
  const [tasks, setTasks] = useState(initialTasks);
  const [filter, setFilter] = useState("all");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTask, setNewTask] = useState({
    title: "",
    priority: "medium",
    time: "",
    recurrence: "Daily"
  });

  const toggleTaskStatus = (taskId) => {
    setTasks(tasks.map(task => 
      task.id === taskId 
        ? { ...task, status: task.status === "completed" ? "pending" : "completed" }
        : task
    ));
  };

  const createTask = () => {
    if (!newTask.title.trim()) return;
    
    const task = {
      id: Date.now(),
      title: newTask.title,
      priority: newTask.priority,
      time: newTask.time || "Anytime",
      status: "pending",
      recurrence: newTask.recurrence
    };
    
    setTasks([...tasks, task]);
    setNewTask({ title: "", priority: "medium", time: "", recurrence: "Daily" });
    setShowCreateModal(false);
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === "all") return true;
    if (filter === "pending") return task.status === "pending" || task.status === "snoozed";
    if (filter === "completed") return task.status === "completed";
    return true;
  });

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === "completed").length,
    pending: tasks.filter(t => t.status === "pending" || t.status === "snoozed").length,
    highPriority: tasks.filter(t => t.priority === "high").length
  };
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold tracking-tight">Health Tasks</h1>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-orange-500/75 to-orange-400/75 px-5 text-white shadow-[0_12px_35px_rgba(255,113,59,0.28)] transition hover:brightness-105"
        >
          <Plus size={18} />
          Create Task
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-4">
        <div className="rounded-[22px] bg-gradient-to-br from-violet-500/75 to-indigo-400/75 backdrop-blur-xl p-5 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="text-white/80">Total Tasks</div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">{stats.total}</div>
          <div className="mt-2 text-sm text-white/70">Today</div>
        </div>
        <div className="rounded-[22px] bg-gradient-to-br from-cyan-500/75 to-sky-400/75 backdrop-blur-xl p-5 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="text-white/80">Completed</div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">{stats.completed}</div>
          <div className="mt-2 text-sm text-white/70">{stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}% done</div>
        </div>
        <div className="rounded-[22px] bg-gradient-to-br from-orange-400/75 to-pink-400/75 backdrop-blur-xl p-5 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="text-white/80">Pending</div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">{stats.pending}</div>
          <div className="mt-2 text-sm text-white/70">Need attention</div>
        </div>
        <div className="rounded-[22px] bg-gradient-to-br from-violet-400/75 to-fuchsia-400/75 backdrop-blur-xl p-5 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="text-white/80">High Priority</div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">{stats.highPriority}</div>
          <div className="mt-2 text-sm text-white/70">Urgent</div>
        </div>
      </div>

      <div className="rounded-[24px] bg-black/40 backdrop-blur-xl p-6 shadow-[0_16px_40px_rgba(0,0,0,0.3)] border border-white/5">
        <div className="mb-6 flex items-center justify-between">
          <div className="text-[20px] font-semibold">Today's Tasks</div>
          <div className="flex gap-2">
            <button 
              onClick={() => setFilter("all")}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${filter === "all" ? "bg-gradient-to-r from-violet-500/75 to-indigo-400/75 text-white shadow-lg" : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"}`}
            >
              All
            </button>
            <button 
              onClick={() => setFilter("pending")}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${filter === "pending" ? "bg-gradient-to-r from-violet-500/75 to-indigo-400/75 text-white shadow-lg" : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"}`}
            >
              Pending
            </button>
            <button 
              onClick={() => setFilter("completed")}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${filter === "completed" ? "bg-gradient-to-r from-violet-500/75 to-indigo-400/75 text-white shadow-lg" : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"}`}
            >
              Completed
            </button>
          </div>
        </div>
        <div className="space-y-2">
          {filteredTasks.map((task) => (
            <button
              key={task.id}
              onClick={() => toggleTaskStatus(task.id)}
              className="group flex w-full items-center gap-4 rounded-xl bg-white/[0.02] border border-white/5 p-4 text-left transition hover:bg-white/[0.05] hover:border-white/10 hover:shadow-lg"
            >
              <div className="flex-shrink-0">
                {task.status === "completed" ? (
                  <CheckCircle2 size={22} className="text-green-400" />
                ) : (
                  <Circle size={22} className="text-white/30 group-hover:text-white/50 transition" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <div className={`text-[15px] font-medium truncate ${task.status === "completed" ? "text-white/40 line-through" : "text-white"}`}>
                    {task.title}
                  </div>
                  <span className={`flex-shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wide ${
                    task.priority === "high" 
                      ? "bg-red-500/15 text-red-400 border border-red-500/20" 
                      : task.priority === "medium"
                      ? "bg-yellow-500/15 text-yellow-400 border border-yellow-500/20"
                      : "bg-blue-500/15 text-blue-400 border border-blue-500/20"
                  }`}>
                    {task.priority}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-[13px] text-white/50">
                  <span className="flex items-center gap-1.5">
                    <Clock size={13} className="opacity-70" />
                    {task.time}
                  </span>
                  <span className="opacity-60">•</span>
                  <span className="opacity-80">{task.recurrence}</span>
                </div>
              </div>
              {task.status === "snoozed" && (
                <div className="flex-shrink-0">
                  <AlertCircle size={18} className="text-orange-400" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Create Task Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={() => setShowCreateModal(false)}>
          <div className="w-full max-w-md rounded-[24px] bg-black/90 backdrop-blur-xl p-8 shadow-2xl border border-white/10 mx-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-[24px] font-semibold">Create New Task</h3>
              <button 
                onClick={() => setShowCreateModal(false)} 
                className="text-white/70 hover:text-white transition"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Task Title</label>
                <input
                  type="text"
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  placeholder="e.g., Take vitamins"
                  className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder:text-white/40 focus:border-white/20 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Time</label>
                <input
                  type="time"
                  value={newTask.time}
                  onChange={(e) => setNewTask({ ...newTask, time: e.target.value })}
                  className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white focus:border-white/20 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Priority</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setNewTask({ ...newTask, priority: "low" })}
                    className={`flex-1 py-2 px-4 rounded-lg font-medium transition ${newTask.priority === "low" ? "bg-blue-500/20 text-blue-400 border border-blue-400/50" : "bg-white/5 text-white/60 border border-white/10 hover:bg-white/10"}`}
                  >
                    Low
                  </button>
                  <button
                    onClick={() => setNewTask({ ...newTask, priority: "medium" })}
                    className={`flex-1 py-2 px-4 rounded-lg font-medium transition ${newTask.priority === "medium" ? "bg-yellow-500/20 text-yellow-400 border border-yellow-400/50" : "bg-white/5 text-white/60 border border-white/10 hover:bg-white/10"}`}
                  >
                    Medium
                  </button>
                  <button
                    onClick={() => setNewTask({ ...newTask, priority: "high" })}
                    className={`flex-1 py-2 px-4 rounded-lg font-medium transition ${newTask.priority === "high" ? "bg-red-500/20 text-red-400 border border-red-400/50" : "bg-white/5 text-white/60 border border-white/10 hover:bg-white/10"}`}
                  >
                    High
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Recurrence</label>
                <select
                  value={newTask.recurrence}
                  onChange={(e) => setNewTask({ ...newTask, recurrence: e.target.value })}
                  className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white focus:border-white/20 focus:outline-none [&>option]:bg-gray-900 [&>option]:text-white"
                >
                  <option value="Daily">Daily</option>
                  <option value="Weekly">Weekly</option>
                  <option value="Monthly">Monthly</option>
                  <option value="Quarterly">Quarterly</option>
                  <option value="Once">Once</option>
                </select>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 rounded-full border border-white/10 py-3 font-medium transition hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                onClick={createTask}
                className="flex-1 rounded-full bg-gradient-to-r from-orange-500/75 to-orange-400/75 py-3 font-medium transition hover:brightness-105"
              >
                Create Task
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}








