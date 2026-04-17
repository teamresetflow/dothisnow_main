import { Plus, Mail, Calendar, X, User, Trash2 } from "lucide-react";
import { useState } from "react";

const initialProfiles = [
  {
    id: 1,
    name: "Courtney Henry",
    email: "courtney@example.com",
    role: "Primary User",
    joinDate: "Jan 2024",
    status: "Active",
    avatar: "CH",
    color: "from-violet-500/75 to-indigo-400/75",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah@example.com",
    role: "Family Member",
    joinDate: "Feb 2024",
    status: "Active",
    avatar: "SJ",
    color: "from-cyan-500/75 to-sky-400/75",
  },
  {
    id: 3,
    name: "Mike Wilson",
    email: "mike@example.com",
    role: "Family Member",
    joinDate: "Feb 2024",
    status: "Active",
    avatar: "MW",
    color: "from-orange-400/75 to-pink-400/75",
  },
];

export default function Profiles() {
  const [profiles, setProfiles] = useState(initialProfiles);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState(null);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold tracking-tight">Profiles</h1>
        <button 
          onClick={() => setShowAddModal(true)}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-orange-500/75 to-orange-400/75 px-5 text-white shadow-[0_12px_35px_rgba(255,113,59,0.28)] transition hover:brightness-105"
        >
          <Plus size={18} />
          Add Profile
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        {profiles.map((profile) => (
          <div
            key={profile.id}
            className="rounded-[24px] bg-white/3 backdrop-blur-xl p-6 shadow-[0_16px_40px_rgba(0,0,0,0.2)]"
          >
            <div className="flex items-center gap-4">
              <div className={`flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br ${profile.color} text-[20px] font-bold`}>
                {profile.avatar}
              </div>
              <div>
                <div className="text-[18px] font-semibold">{profile.name}</div>
                <div className="text-sm text-white/60">{profile.role}</div>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 text-sm text-white/70">
                <Mail size={16} />
                {profile.email}
              </div>
              <div className="flex items-center gap-3 text-sm text-white/70">
                <Calendar size={16} />
                Joined {profile.joinDate}
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="h-2 w-2 rounded-full bg-green-400" />
                <span className="text-green-400">{profile.status}</span>
              </div>
            </div>
            <button 
              onClick={() => setSelectedProfile(profile)}
              className="mt-6 w-full rounded-full border border-white/10 py-2 text-sm transition hover:bg-white/5"
            >
              View Details
            </button>
          </div>
        ))}
      </div>

      {showAddModal && (
        <AddProfileModal
          onClose={() => setShowAddModal(false)}
          onSave={(newProfile) => {
            setProfiles([...profiles, { ...newProfile, id: profiles.length + 1, status: "Active" }]);
            setShowAddModal(false);
          }}
        />
      )}

      {selectedProfile && (
        <ProfileDetailModal
          profile={selectedProfile}
          onClose={() => setSelectedProfile(null)}
          onDelete={(profileId) => {
            setProfiles(profiles.filter(p => p.id !== profileId));
            setSelectedProfile(null);
          }}
        />
      )}
    </div>
  );
}









function AddProfileModal({ onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "Family Member",
    joinDate: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
    avatar: "",
    color: "from-blue-500/75 to-blue-400/75"
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      const avatar = formData.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
      onSave({ ...formData, avatar });
    }
  };

  const colorOptions = [
    { value: "from-violet-500/75 to-indigo-400/75", label: "Purple" },
    { value: "from-cyan-500/75 to-sky-400/75", label: "Cyan" },
    { value: "from-orange-400/75 to-pink-400/75", label: "Orange" },
    { value: "from-green-500/75 to-emerald-400/75", label: "Green" },
    { value: "from-pink-500/75 to-rose-400/75", label: "Pink" },
    { value: "from-blue-500/75 to-blue-400/75", label: "Blue" }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-[24px] bg-black/90 backdrop-blur-xl border border-white/10 p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[24px] font-semibold">Add New Profile</h2>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-white/10">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-white/80 mb-2">Full Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white focus:border-orange-500 focus:outline-none"
              placeholder="e.g., John Doe"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-white/80 mb-2">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white focus:border-orange-500 focus:outline-none"
              placeholder="email@example.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-white/80 mb-2">Role</label>
            <select
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white focus:border-orange-500 focus:outline-none [&>option]:bg-gray-900 [&>option]:text-white"
            >
              <option value="Primary User">Primary User</option>
              <option value="Family Member">Family Member</option>
              <option value="Guest">Guest</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-white/80 mb-2">Avatar Color</label>
            <div className="grid grid-cols-3 gap-2">
              {colorOptions.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, color: color.value })}
                  className={`rounded-lg p-3 bg-gradient-to-br ${color.value} transition ${formData.color === color.value ? 'ring-2 ring-white' : 'opacity-60 hover:opacity-100'}`}
                >
                  <div className="text-xs font-medium text-white">{color.label}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-full border border-white/10 py-3 font-medium hover:bg-white/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 rounded-full bg-gradient-to-r from-orange-500 to-orange-400 py-3 font-medium text-white hover:brightness-105"
            >
              Add Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function ProfileDetailModal({ profile, onClose, onDelete }) {
  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${profile.name}'s profile?`)) {
      onDelete(profile.id);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-[24px] bg-black/90 backdrop-blur-xl border border-white/10 p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[24px] font-semibold">Profile Details</h2>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-white/10">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className={`flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br ${profile.color} text-[24px] font-bold`}>
              {profile.avatar}
            </div>
            <div>
              <div className="text-[20px] font-semibold">{profile.name}</div>
              <div className="text-white/60">{profile.role}</div>
            </div>
          </div>

          <div className="space-y-4 rounded-lg bg-white/5 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-white/70">
                <Mail size={18} />
                <span className="text-sm">Email</span>
              </div>
              <span className="text-sm font-medium">{profile.email}</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-white/70">
                <Calendar size={18} />
                <span className="text-sm">Joined</span>
              </div>
              <span className="text-sm font-medium">{profile.joinDate}</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-white/70">
                <User size={18} />
                <span className="text-sm">Status</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-400" />
                <span className="text-sm font-medium text-green-400">{profile.status}</span>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleDelete}
              className="flex items-center justify-center gap-2 rounded-full border border-red-500/30 px-6 py-3 font-medium text-red-400 hover:bg-red-500/10"
            >
              <Trash2 size={18} />
              Delete Profile
            </button>
            <button
              onClick={onClose}
              className="flex-1 rounded-full bg-gradient-to-r from-orange-500 to-orange-400 py-3 font-medium text-white hover:brightness-105"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
