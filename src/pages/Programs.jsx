import { Plus, Target, TrendingUp, X, Trash2, CheckCircle } from "lucide-react";
import { useState } from "react";

const initialPrograms = [
  {
    id: 1,
    name: "Neck Pain Relief Plan",
    description: "Daily stretches and posture exercises",
    duration: "30 days",
    progress: 72,
    streak: 12,
    color: "from-violet-500/75 to-indigo-400/75",
    icon: "💪",
    activities: ["Neck stretches", "Posture check", "Ergonomic setup"],
  },
  {
    id: 2,
    name: "7-Day Hydration Reset",
    description: "Build consistent water intake habits",
    duration: "7 days",
    progress: 58,
    streak: 5,
    color: "from-cyan-500/75 to-sky-400/75",
    icon: "💦",
    activities: ["8 cups daily", "Morning hydration", "Reminder system"],
  },
  {
    id: 3,
    name: "Better Sleep Program",
    description: "Evening routine and sleep hygiene",
    duration: "21 days",
    progress: 47,
    streak: 8,
    color: "from-violet-400/75 to-fuchsia-400/75",
    icon: "🌙",
    activities: ["Screen time limit", "Bedtime routine", "Sleep tracking"],
  },
  {
    id: 4,
    name: "Posture Correction Challenge",
    description: "Improve sitting and standing posture",
    duration: "14 days",
    progress: 35,
    streak: 4,
    color: "from-orange-400/75 to-pink-400/75",
    icon: "🪑",
    activities: ["Hourly checks", "Core exercises", "Desk setup"],
  },
];

export default function Programs() {
  const [programs, setPrograms] = useState(initialPrograms);
  const [showModal, setShowModal] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState(null);

  const handleCardClick = (program) => {
    setSelectedProgram(program);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold tracking-tight">Health Programs</h1>
        <button 
          onClick={() => setShowModal(true)}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-orange-500/75 to-orange-400/75 px-5 text-white shadow-[0_12px_35px_rgba(255,113,59,0.28)] transition hover:brightness-105"
        >
          <Plus size={18} />
          Start New Program
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {programs.map((program) => (
          <div
            key={program.id}
            onClick={() => handleCardClick(program)}
            className={`rounded-[24px] bg-gradient-to-br ${program.color} p-6 shadow-[0_18px_50px_rgba(0,0,0,0.22)] cursor-pointer transition-transform hover:scale-[1.02] active:scale-[0.98]`}
          >
            <div className="flex items-start justify-between">
              <div className="text-[48px]">{program.icon}</div>
              <div className="flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-sm">
                <TrendingUp size={14} />
                {program.streak} day streak
              </div>
            </div>
            <div className="mt-4 text-[24px] font-semibold">{program.name}</div>
            <div className="mt-2 text-white/80">{program.description}</div>
            <div className="mt-4 flex items-center gap-2 text-sm text-white/70">
              <Target size={16} />
              {program.duration}
            </div>
            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span>Progress</span>
                <span className="font-semibold">{program.progress}%</span>
              </div>
              <div className="h-3 rounded-full bg-white/20">
                <div
                  className="h-3 rounded-full bg-white/90"
                  style={{ width: `${program.progress}%` }}
                />
              </div>
            </div>
            <div className="mt-4 space-y-2">
              {program.activities.map((activity, index) => (
                <div key={index} className="flex items-center gap-2 text-sm text-white/80">
                  <div className="h-1.5 w-1.5 rounded-full bg-white/60" />
                  {activity}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <ProgramModal 
          onClose={() => setShowModal(false)}
          onSave={(newProgram) => {
            setPrograms([...programs, { ...newProgram, id: programs.length + 1, progress: 0, streak: 0 }]);
            setShowModal(false);
          }}
        />
      )}

      {selectedProgram && (
        <ProgramDetailModal
          program={selectedProgram}
          onClose={() => setSelectedProgram(null)}
          onUpdate={(updatedProgram) => {
            setPrograms(programs.map(p => p.id === updatedProgram.id ? updatedProgram : p));
            setSelectedProgram(null);
          }}
          onDelete={(programId) => {
            setPrograms(programs.filter(p => p.id !== programId));
            setSelectedProgram(null);
          }}
        />
      )}
    </div>
  );
}

function ProgramModal({ onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    duration: "",
    icon: "🎯",
    color: "from-blue-500/75 to-blue-400/75",
    activities: [""]
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.description && formData.duration) {
      onSave(formData);
    }
  };

  const addActivity = () => {
    setFormData({ ...formData, activities: [...formData.activities, ""] });
  };

  const updateActivity = (index, value) => {
    const newActivities = [...formData.activities];
    newActivities[index] = value;
    setFormData({ ...formData, activities: newActivities });
  };

  const removeActivity = (index) => {
    setFormData({ ...formData, activities: formData.activities.filter((_, i) => i !== index) });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-2xl rounded-[24px] bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[24px] font-semibold">Create New Program</h2>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-gray-100">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Program Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-orange-500 focus:outline-none"
              placeholder="e.g., Morning Yoga Routine"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
            <input
              type="text"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-orange-500 focus:outline-none"
              placeholder="Brief description of the program"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Duration</label>
            <input
              type="text"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-orange-500 focus:outline-none"
              placeholder="e.g., 21 days"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Icon (Emoji)</label>
            <input
              type="text"
              value={formData.icon}
              onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-orange-500 focus:outline-none"
              placeholder="🎯"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Activities</label>
            {formData.activities.map((activity, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={activity}
                  onChange={(e) => updateActivity(index, e.target.value)}
                  className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-orange-500 focus:outline-none"
                  placeholder="Activity description"
                />
                {formData.activities.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeActivity(index)}
                    className="rounded-lg px-3 py-2 text-red-500 hover:bg-red-50"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={addActivity}
              className="text-sm text-orange-500 hover:text-orange-600"
            >
              + Add Activity
            </button>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-full border border-gray-300 py-3 font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 rounded-full bg-gradient-to-r from-orange-500 to-orange-400 py-3 font-medium text-white hover:brightness-105"
            >
              Create Program
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}









function ProgramDetailModal({ program, onClose, onUpdate, onDelete }) {
  const [progress, setProgress] = useState(program.progress);

  const handleProgressUpdate = () => {
    const newProgress = Math.min(progress + 10, 100);
    setProgress(newProgress);
    onUpdate({ ...program, progress: newProgress, streak: program.streak + 1 });
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${program.name}"?`)) {
      onDelete(program.id);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className={`w-full max-w-2xl rounded-[24px] bg-gradient-to-br ${program.color} p-6 shadow-2xl`}>
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="text-[48px]">{program.icon}</div>
            <div>
              <h2 className="text-[24px] font-semibold text-white">{program.name}</h2>
              <p className="text-white/80">{program.description}</p>
            </div>
          </div>
          <button onClick={onClose} className="rounded-full p-2 text-white hover:bg-white/20">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4 text-white">
          <div className="flex items-center justify-between rounded-lg bg-white/10 p-4">
            <div className="flex items-center gap-2">
              <Target size={20} />
              <span>Duration</span>
            </div>
            <span className="font-semibold">{program.duration}</span>
          </div>

          <div className="flex items-center justify-between rounded-lg bg-white/10 p-4">
            <div className="flex items-center gap-2">
              <TrendingUp size={20} />
              <span>Current Streak</span>
            </div>
            <span className="font-semibold">{program.streak} days</span>
          </div>

          <div className="rounded-lg bg-white/10 p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-semibold">Progress</span>
              <span className="text-lg font-bold">{progress}%</span>
            </div>
            <div className="h-4 rounded-full bg-white/20">
              <div
                className="h-4 rounded-full bg-white/90 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="rounded-lg bg-white/10 p-4">
            <h3 className="mb-3 font-semibold">Activities</h3>
            <div className="space-y-2">
              {program.activities.map((activity, index) => (
                <div key={index} className="flex items-center gap-3 text-white/90">
                  <CheckCircle size={18} className="flex-shrink-0" />
                  <span>{activity}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              onClick={handleDelete}
              className="flex items-center gap-2 rounded-full border-2 border-white/30 px-6 py-3 font-medium text-white hover:bg-white/10"
            >
              <Trash2 size={18} />
              Delete Program
            </button>
            <button
              onClick={handleProgressUpdate}
              disabled={progress >= 100}
              className="flex-1 rounded-full bg-white px-6 py-3 font-medium text-gray-900 hover:bg-white/90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {progress >= 100 ? 'Completed!' : 'Mark Progress (+10%)'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
