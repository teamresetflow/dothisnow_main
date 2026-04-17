// TODO [FULL-STACK ENGINEER - TASK 1]: Connect this component to backend API
// Current implementation uses mock data
// Your task: Integrate with backend /api/habits endpoints
//
// Requirements:
// - Implement full CRUD operations (Create, Read, Update, Delete)
// - Add loading states during API calls
// - Handle errors gracefully with user-friendly messages
// - Ensure data persists in SQLite database
// - No console errors
//
// Available API endpoints:
// GET    /api/habits
// POST   /api/habits
// PUT    /api/habits/:id
// DELETE /api/habits/:id

import { Plus, Flame, TrendingUp, Target } from "lucide-react";
import { useState, useEffect, useReducer } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { habitTypes } from "../utils/habitSystem";
import api from "../services/api";
import useAppStore from "../store/useAppStore";

export default function Habits() {
  const { habits, setHabits } = useAppStore();
  const [loading, setLoading] = useState(true);
  const [showAddHabit, setShowAddHabit] = useState(false);
  const [selectedHabitType, setSelectedHabitType] = useReducer((state, action) => {
    console.log('State changing from', state, 'to', action);
    return action;
  }, "");
  const [selectedHabit, setSelectedHabit] = useState(null);
  const [showHabitControl, setShowHabitControl] = useState(false);

  useEffect(() => {
    loadHabits();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadHabits = async () => {
    try {
      setLoading(true);
      const data = await api.getHabits();
      setHabits(data);
    } catch (error) {
      toast.error('Failed to load habits');
    } finally {
      setLoading(false);
    }
  };

  const handleAddHabit = async () => {
    console.log('handleAddHabit called, selectedHabitType:', selectedHabitType);
    const habit = habitTypes.find(h => h.id === selectedHabitType);
    console.log('Found habit:', habit);
    
    if (!habit) {
      toast.error('Please select a habit first');
      return;
    }
    
    try {
      const newHabit = await api.createHabit({
        name: habit.name,
        description: habit.description || '',
        frequency: 'daily',
        target_count: habit.target,
        icon: habit.icon,
        color: habit.color || '#FF7F50'
      });
      
      console.log('Created habit:', newHabit);
      
      // Close modal first
      setShowAddHabit(false);
      setSelectedHabitType("");
      
      // Force reload habits from API
      await loadHabits();
      
      toast.success(`${habit.name} added!`);
    } catch (error) {
      console.error('Failed to add habit:', error);
      toast.error('Failed to add habit');
    }
  };

  const handleHabitClick = (habitData) => {
    setShowAddHabit(false);
    setSelectedHabit(habitData);
    setShowHabitControl(true);
  };

  const incrementHabit = async () => {
    try {
      await api.completeHabit(selectedHabit.id);
      const updatedHabits = await api.getHabits();
      setHabits(updatedHabits);
      
      const updatedHabit = updatedHabits.find(h => h.id === selectedHabit.id);
      if (updatedHabit) {
        setSelectedHabit(updatedHabit);
      }
      
      toast.success('Progress updated!');
    } catch (error) {
      toast.error('Failed to update');
    }
  };

  const removeHabit = async () => {
    try {
      await api.deleteHabit(selectedHabit.id);
      setHabits(habits.filter(h => h.id !== selectedHabit.id));
      toast.success('Habit removed');
      setShowHabitControl(false);
      setSelectedHabit(null);
    } catch (error) {
      toast.error('Failed to remove habit');
    }
  };

  const decrementHabit = async () => {
    if (!selectedHabit || selectedHabit.current_value <= 0) {
      toast.error('Cannot decrease below 0');
      return;
    }
    
    try {
      const today = new Date().toISOString().split('T')[0];
      await api.deleteHabitCompletion(selectedHabit.id, today);
      
      const updatedHabits = await api.getHabits();
      setHabits(updatedHabits);
      
      const updatedHabit = updatedHabits.find(h => h.id === selectedHabit.id);
      if (updatedHabit) {
        setSelectedHabit(updatedHabit);
      }
      
      toast.success('Progress decreased');
    } catch (error) {
      toast.error('Failed to decrease');
    }
  };

  const resetHabit = async () => {
    if (!selectedHabit) return;
    
    try {
      const today = new Date().toISOString().split('T')[0];
      await api.resetHabitToday(selectedHabit.id, today);
      const updatedHabits = await api.getHabits();
      setHabits(updatedHabits);
      
      // Update the selected habit with new data
      const updatedHabit = updatedHabits.find(h => h.id === selectedHabit.id);
      if (updatedHabit) {
        setSelectedHabit(updatedHabit);
      }
      
      toast.success('Habit reset to 0');
    } catch (error) {
      toast.error('Failed to reset');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-white/60">Loading habits...</div>
      </div>
    );
  }

  const availableHabits = habitTypes.filter(
    type => !habits.find(h => h.name === type.name)
  );
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-semibold tracking-tight">Daily Habits</h1>
        <button 
          onClick={() => setShowAddHabit(true)}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-orange-500/75 to-orange-400/75 px-5 text-white shadow-[0_12px_35px_rgba(255,113,59,0.28)] transition hover:brightness-105"
        >
          <Plus size={18} />
          Add Habit
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="rounded-[22px] bg-gradient-to-br from-orange-400/75 to-pink-400/75 backdrop-blur-xl p-5 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="flex items-center gap-2 text-white/80">
            <Flame size={20} />
            Longest Streak
          </div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">15 days</div>
          <div className="mt-2 text-sm text-white/70">Eye Rest habit</div>
        </div>
        <div className="rounded-[22px] bg-gradient-to-br from-violet-500/75 to-indigo-400/75 backdrop-blur-xl p-5 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="flex items-center gap-2 text-white/80">
            <Target size={20} />
            Completion Rate
          </div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">81%</div>
          <div className="mt-2 text-sm text-white/70">This week</div>
        </div>
        <div className="rounded-[22px] bg-gradient-to-br from-cyan-500/75 to-sky-400/75 backdrop-blur-xl p-5 shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
          <div className="flex items-center gap-2 text-white/80">
            <TrendingUp size={20} />
            Active Habits
          </div>
          <div className="mt-1 text-[42px] font-semibold tracking-tight">6</div>
          <div className="mt-2 text-sm text-white/70">Tracking daily</div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <AnimatePresence>
          {habits.map((habitData, index) => {
            const habit = habitTypes.find((h) => h.name === habitData.name) || habitTypes[0];
            const completed = habitData.current_value || 0;
            const target = habitData.target_count || habit.target;
            const percentage = Math.round((completed / target) * 100);
            
            return (
              <motion.button
                key={habitData.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => handleHabitClick(habitData)}
                className="rounded-[24px] bg-white/5 backdrop-blur-xl p-8 shadow-[0_16px_40px_rgba(0,0,0,0.2)] transition hover:bg-white/10 hover:scale-[1.02] cursor-pointer text-left"
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="text-[56px] leading-none">{habitData.icon || habit.icon}</div>
                    <div>
                      <div className="text-[22px] font-bold text-white">{habitData.name}</div>
                      <div className="text-[16px] text-white/60 mt-1">
                        {completed} / {target} times today
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 rounded-full bg-orange-500/20 px-4 py-2">
                    <Flame size={20} className="text-orange-400" />
                    <span className="text-[18px] font-bold text-orange-400">{habitData.streak || 0}</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[14px] font-medium text-white/70">Today's Progress</span>
                    <span className="text-[18px] font-bold text-white">{percentage}%</span>
                  </div>
                  <div className="h-4 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-4 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-500"
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    />
                  </div>
                </div>

                {/* Status */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="text-[14px] text-white/60">Status</div>
                  <div className={`text-[14px] font-semibold ${habitData.active ? 'text-green-400' : 'text-gray-400'}`}>
                    {habitData.active ? '● Active' : '○ Paused'}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Add Habit Modal */}
      {showAddHabit && (
        <div 
          key={`modal-${selectedHabitType}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowAddHabit(false);
            }
          }}
        >
          <div className="w-full max-w-3xl rounded-[28px] bg-gradient-to-br from-slate-900/95 to-slate-800/95 backdrop-blur-2xl p-8 shadow-2xl border border-white/10 relative z-50">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-[26px] font-bold text-white">Add New Habit</h3>
              <button 
                onClick={() => setShowAddHabit(false)} 
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white/70 hover:bg-white/10 hover:text-white transition text-[24px]"
              >
                ✕
              </button>
            </div>

            {availableHabits.length > 0 ? (
              <>
                <p className="mt-2 mb-6 text-[16px] text-white/60">Choose a habit to start tracking</p>

                <div className="grid grid-cols-2 gap-4 mb-6" key={`grid-${selectedHabitType}`}>
                  {availableHabits.map((habit) => {
                    const isSelected = selectedHabitType === habit.id;
                    
                    return (
                      <button
                        key={`${habit.id}-${isSelected ? 'selected' : 'unselected'}`}
                        type="button"
                        onClick={() => {
                          setSelectedHabitType(habit.id);
                        }}
                        className="flex items-center gap-4 rounded-2xl p-5 cursor-pointer text-left"
                        style={{
                          border: isSelected ? '3px solid #fb923c' : '2px solid rgba(255,255,255,0.1)',
                          backgroundColor: isSelected ? 'rgba(249,115,22,0.35)' : 'rgba(255,255,255,0.05)',
                          boxShadow: isSelected ? '0 0 20px rgba(251,146,60,0.5)' : 'none',
                          transform: isSelected ? 'scale(1.02)' : 'scale(1)'
                        }}
                      >
                        <div style={{fontSize: '48px', lineHeight: '1'}}>{habit.icon}</div>
                        <div style={{flex: 1}}>
                          <div style={{fontSize: '18px', fontWeight: 'bold', color: 'white'}}>{habit.name}</div>
                          <div style={{fontSize: '14px', color: 'rgba(255,255,255,0.6)', marginTop: '4px'}}>
                            Target: {habit.target} {habit.unit}
                          </div>
                        </div>
                        {isSelected ? (
                          <div style={{
                            width: '40px',
                            height: '40px',
                            backgroundColor: '#f97316',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontSize: '24px',
                            fontWeight: 'bold',
                            boxShadow: '0 4px 12px rgba(249,115,22,0.5)'
                          }}>
                            ✓
                          </div>
                        ) : (
                          <div style={{width: '40px', height: '40px'}}></div>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-2xl bg-gradient-to-r from-violet-500/20 to-purple-500/20 border border-violet-500/30 p-4 mb-6">
                  <div className="text-[14px] text-violet-200 flex items-center gap-2">
                    <span className="text-[20px]">💡</span>
                    <span>Tip: Start with 1-2 habits and build consistency before adding more</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setShowAddHabit(false);
                      setSelectedHabitType(habitTypes[0].id);
                    }}
                    className="flex-1 rounded-2xl border-2 border-white/20 bg-white/5 py-4 text-[16px] font-semibold text-white transition hover:bg-white/10 hover:border-white/30"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddHabit}
                    disabled={!selectedHabitType}
                    className="flex-1 rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 py-4 text-[16px] font-bold text-white shadow-lg transition hover:scale-[1.02] hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    Add Habit
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="mt-6 text-center">
                  <div className="text-[64px]">🎉</div>
                  <p className="mt-4 text-[18px] text-white/80">
                    You're tracking all available habits!
                  </p>
                  <p className="mt-2 text-white/60">
                    Keep up the great work with your current habits.
                  </p>
                </div>
                <button
                  onClick={() => setShowAddHabit(false)}
                  className="mt-6 w-full rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 py-4 text-[16px] font-bold transition hover:scale-[1.02]"
                >
                  Close
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Habit Control Modal */}
      {showHabitControl && selectedHabit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-[28px] bg-gradient-to-br from-slate-900/95 to-slate-800/95 backdrop-blur-2xl p-8 shadow-2xl border border-white/10">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-[26px] font-bold text-white">Control Habit</h3>
              <button 
                onClick={() => setShowHabitControl(false)} 
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white/70 hover:bg-white/10 hover:text-white transition text-[24px]"
              >
                ✕
              </button>
            </div>

            {(() => {
              const habit = habitTypes.find(h => h.name === selectedHabit.name) || habitTypes[0];
              const completed = selectedHabit.current_value || 0;
              const target = selectedHabit.target_count || habit.target;
              const percentage = Math.round((completed / target) * 100);
              
              return (
                <>
                  {/* Habit Info */}
                  <div className="text-center mb-8">
                    <div className="text-[72px] mb-3">{selectedHabit.icon || habit.icon}</div>
                    <div className="text-[26px] font-bold text-white mb-2">{selectedHabit.name}</div>
                    <div className="text-[18px] text-white/50">
                      {completed} / {target} times today
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-8">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-[15px] font-medium text-white/60">Today's Progress</span>
                      <span className="text-[20px] font-bold text-white">{percentage}%</span>
                    </div>
                    <div className="h-5 rounded-full bg-white/10 overflow-hidden shadow-inner">
                      <div
                        className="h-5 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-500 shadow-lg"
                        style={{ width: `${Math.min(percentage, 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Counter Controls */}
                  <div className="flex items-center justify-center gap-6 mb-8 bg-white/5 rounded-2xl p-6">
                    <button
                      onClick={decrementHabit}
                      disabled={completed === 0}
                      className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500/80 to-red-600/80 text-white text-[40px] font-bold shadow-lg transition hover:scale-105 hover:shadow-xl disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100"
                    >
                      −
                    </button>
                    <div className="min-w-[100px] text-center">
                      <div className="text-[56px] font-bold text-white leading-none">{completed}</div>
                      <div className="text-[14px] text-white/50 mt-1">count</div>
                    </div>
                    <button
                      onClick={incrementHabit}
                      className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 text-white text-[40px] font-bold shadow-lg transition hover:scale-105 hover:shadow-xl"
                    >
                      +
                    </button>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3 mb-6">
                    <button
                      onClick={resetHabit}
                      className="w-full rounded-2xl border-2 border-white/20 bg-white/5 py-4 text-[16px] font-semibold text-white transition hover:bg-white/10 hover:border-white/30"
                    >
                      Reset to 0
                    </button>
                    <button
                      onClick={removeHabit}
                      className="w-full rounded-2xl border-2 border-red-500/40 bg-red-500/15 py-4 text-[16px] font-semibold text-red-400 transition hover:bg-red-500/25 hover:border-red-500/60"
                    >
                      Remove Habit
                    </button>
                  </div>

                  {/* Streak Info */}
                  <div className="rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 p-5">
                    <div className="flex items-center justify-center gap-2 text-[16px] font-semibold text-cyan-300">
                      <span className="text-[24px]">🔥</span>
                      Current Streak: {selectedHabit.streak || 0} days
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
}








