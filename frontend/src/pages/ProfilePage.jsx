import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  User, Briefcase, Clock, Droplets, 
  Dumbbell, Moon, Save, RefreshCw, 
  Sparkles, Heart, Brain, Zap 
} from 'lucide-react';
import { cn } from '../utils/cn';

export default function ProfilePage() {
  const [profile, setProfile] = useState({
    wakeTime: '07:00',
    gymTime: '18:00',
    relaxationTime: '21:00',
    sleepGoal: '8 hours',
    waterGoal: 2.5,
    foodHabits: 'Balanced',
    occupation: '',
    favouriteTopics: '',
    foodTime: '13:00',
    dailyRoutineNotes: ''
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null); // null, success, error

  const user = JSON.parse(localStorage.getItem('user'));
  const userEmail = user?.email;

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await fetch(`http://localhost:8081/api/orchestration/profile?email=${encodeURIComponent(userEmail)}`);
      if (res.ok) {
        const data = await res.json();
        setProfile(data);
      }
    } catch (err) {
      console.error("Failed to fetch profile", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveStatus(null);
    try {
      const res = await fetch(`http://localhost:8081/api/orchestration/profile?email=${encodeURIComponent(userEmail)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile)
      });
      if (res.ok) {
        setSaveStatus('success');
        setTimeout(() => setSaveStatus(null), 3000);
      } else {
        setSaveStatus('error');
      }
    } catch (err) {
      setSaveStatus('error');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="h-full flex flex-col items-center justify-center space-y-4">
        <RefreshCw size={48} className="text-amber-500 animate-spin" />
        <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">Synchronizing Identity...</p>
      </div>
    );
  }

  return (
    <div className="p-10 max-w-5xl mx-auto space-y-10 animate-in fade-in duration-700">
      <header className="flex justify-between items-end">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 bg-slate-900 rounded-2xl shadow-xl border border-white/10 group">
              <User className="text-amber-500 group-hover:scale-110 transition-transform" size={24} />
            </div>
            <h1 className="text-4xl font-black tracking-tighter text-slate-900">Neural <span className="text-amber-600 italic">Profile</span></h1>
          </div>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 ml-1">Identity & Orchestration Registry</p>
        </div>
        
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className={cn(
            "px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all flex items-center gap-3 shadow-2xl",
            saveStatus === 'success' ? "bg-emerald-500 text-white shadow-emerald-500/30" :
            saveStatus === 'error' ? "bg-rose-500 text-white shadow-rose-500/30" :
            "bg-slate-900 text-white shadow-slate-900/40 hover:scale-105 active:scale-95"
          )}
        >
          {isSaving ? <RefreshCw className="animate-spin" size={18} /> : saveStatus === 'success' ? <Sparkles size={18} /> : <Save size={18} />}
          {isSaving ? 'Syncing...' : saveStatus === 'success' ? 'Synchronized!' : saveStatus === 'error' ? 'Connection Failed' : 'Save Registry'}
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Core Identity Card */}
        <div className="md:col-span-4 bg-white rounded-[3rem] p-10 shadow-full border border-slate-100 flex flex-col items-center text-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform" />
          
          <div className="w-32 h-32 rounded-[2.5rem] bg-slate-900 text-amber-500 flex items-center justify-center text-5xl font-black shadow-2xl border-4 border-white mb-6 relative z-10">
            {user?.name?.[0] || 'V'}
          </div>
          
          <div className="relative z-10 py-4 w-full">
            <h3 className="text-2xl font-black text-slate-900 truncate uppercase tracking-tight">{user?.name}</h3>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-8">{userEmail}</p>
            
            <div className="space-y-4">
              <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 shadow-inner group/field">
                <label className="block text-[8px] font-black text-slate-400 uppercase tracking-widest mb-3 text-left">Your Role / Occupation</label>
                <div className="flex items-center gap-3">
                  <Briefcase className="text-amber-500" size={18} />
                  <input 
                    type="text" 
                    value={profile.occupation || ''}
                    onChange={(e) => setProfile({...profile, occupation: e.target.value})}
                    placeholder="e.g. System Architect"
                    className="bg-transparent border-none outline-none font-black text-slate-900 w-full placeholder:text-slate-200"
                  />
                </div>
              </div>

              <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 shadow-inner">
                <label className="block text-[8px] font-black text-slate-400 uppercase tracking-widest mb-3 text-left">Neural Passions (Hobbies)</label>
                <div className="flex items-center gap-3">
                  <Heart className="text-rose-500" size={18} />
                  <input 
                    type="text" 
                    value={profile.favouriteTopics || ''}
                    onChange={(e) => setProfile({...profile, favouriteTopics: e.target.value})}
                    placeholder="Space, Cricket, AI..."
                    className="bg-transparent border-none outline-none font-black text-slate-900 w-full placeholder:text-slate-200"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Routine Matrix */}
        <div className="md:col-span-8 space-y-8">
          <div className="bg-slate-900 rounded-[4rem] p-10 shadow-full relative overflow-hidden group">
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none transition-transform group-hover:scale-110 duration-1000" 
                 style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '25px 25px' }} />
            
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-amber-500 mb-8 italic relative z-10">Orchestration Parameters</h4>
            
            <div className="grid grid-cols-2 gap-8 relative z-10">
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">
                  <Zap size={10} className="text-amber-500" /> Wake Identity
                </label>
                <input 
                  type="time" 
                  value={profile.wakeTime || ''}
                  onChange={(e) => setProfile({...profile, wakeTime: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-xl font-black text-white focus:border-amber-500 outline-none transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">
                  <Clock size={10} className="text-amber-500" /> Deep Nutrition
                </label>
                <input 
                  type="time" 
                  value={profile.foodTime || ''}
                  onChange={(e) => setProfile({...profile, foodTime: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-xl font-black text-white focus:border-amber-500 outline-none transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">
                  <Dumbbell size={10} className="text-amber-500" /> Physio Target
                </label>
                <input 
                  type="time" 
                  value={profile.gymTime || ''}
                  onChange={(e) => setProfile({...profile, gymTime: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-xl font-black text-white focus:border-amber-500 outline-none transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">
                  <Moon size={10} className="text-amber-500" /> Neural Recovery
                </label>
                <input 
                  type="time" 
                  value={profile.relaxationTime || ''}
                  onChange={(e) => setProfile({...profile, relaxationTime: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-xl font-black text-white focus:border-amber-500 outline-none transition-all"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-full">
              <label className="flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">
                <Droplets size={16} className="text-blue-500" /> Hydration Ops (Liters)
              </label>
              <input 
                type="number" 
                step="0.5"
                value={profile.waterGoal || 0}
                onChange={(e) => setProfile({...profile, waterGoal: parseFloat(e.target.value)})}
                className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 text-3xl font-black text-slate-900 outline-none shadow-inner"
              />
            </div>
            <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-full">
              <label className="flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">
                <Brain size={16} className="text-indigo-500" /> Sleep Capacity
              </label>
              <select 
                value={profile.sleepGoal || ''}
                onChange={(e) => setProfile({...profile, sleepGoal: e.target.value})}
                className="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 text-xl font-black text-slate-900 outline-none shadow-inner appearance-none"
              >
                <option value="6 hours">6 Hours (Efficiency)</option>
                <option value="7 hours">7 Hours (Balanced)</option>
                <option value="8 hours">8 Hours (Optimal)</option>
                <option value="9 hours">9 Hours (Recovery)</option>
              </select>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-white p-10 rounded-[4rem] border border-slate-100 shadow-full space-y-6">
        <label className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-400 mb-2 italic">Neural Routine Context (Internal Database)</label>
        <textarea 
          placeholder="Describe your day-to-day routine here for the AI to analyze..."
          value={profile.dailyRoutineNotes || ''}
          onChange={(e) => setProfile({...profile, dailyRoutineNotes: e.target.value})}
          className="w-full h-40 bg-slate-50 border-none rounded-[2rem] p-8 text-slate-900 font-bold placeholder:text-slate-300 outline-none shadow-inner resize-none focus:bg-white transition-all border-2 border-transparent focus:border-amber-500/10"
        />
      </div>
    </div>
  );
}
