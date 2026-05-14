import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Target, Trophy, Flame, AlertTriangle, HeartPulse, 
  TrendingUp, Brain, Zap, Gauge, Radio, ArrowRight
} from 'lucide-react';
import { cn } from '../utils/cn';

export default function DashboardHome() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user'));
  const userEmail = user?.email;

  useEffect(() => {
    if (!userEmail) return;

    const fetchData = async () => {
      try {
        const response = await fetch(`http://localhost:8081/api/orchestration/predict?email=${encodeURIComponent(userEmail)}`);
        if (!response.ok) throw new Error('API error');
        const resData = await response.json();
        setData(resData);
      } catch (err) {
        console.error("Dashboard fetch error:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [userEmail]);

  if (loading) return (
    <div className="h-full flex items-center justify-center font-black text-muted-foreground animate-pulse tracking-widest uppercase">
      Initialising Neural Core...
    </div>
  );

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-10">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <motion.h2 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="text-4xl font-black tracking-tight text-foreground"
          >
            Orchestration <span className="text-primary italic">Overview</span>
          </motion.h2>
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground mt-2 font-medium flex items-center gap-2"
          >
            Welcome back, <span className="text-foreground font-bold">{user?.name || 'User'}</span>. 
            <span className={cn(
              "flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest",
              data?.stressPrediction === 'HIGH' ? "bg-red-500/10 text-red-500" : "bg-green-500/10 text-green-500"
            )}>
              <div className={cn("w-1.5 h-1.5 rounded-full animate-pulse", data?.stressPrediction === 'HIGH' ? "bg-red-500" : "bg-green-500")} />
              {data?.stressPrediction === 'HIGH' ? 'Critical Load Detected' : 'Neural Stability Optimal'}
            </span>
          </motion.div>
        </div>

        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex gap-3"
        >
          <button 
            onClick={() => navigate('/dashboard/tasks')}
            className="px-5 py-2.5 bg-primary text-primary-foreground rounded-2xl font-black text-sm shadow-lg shadow-primary/20 hover:scale-105 transition-all flex items-center gap-2"
          >
            <Radio size={16} className="animate-pulse" /> Urgent Sync
          </button>
          <button 
            onClick={() => navigate('/dashboard/assistant')}
            className="px-5 py-2.5 bg-card border border-border rounded-2xl font-black text-sm hover:bg-secondary transition-all flex items-center gap-2"
          >
            <Brain size={16} /> AI Hub
          </button>
        </motion.div>
      </div>

      {/* Main Status Bar */}
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <motion.div variants={item} className="bg-card border border-border/50 rounded-[2rem] p-8 shadow-sm flex items-center gap-6 group hover:border-primary/30 transition-all">
          <div className="p-4 bg-yellow-500/10 rounded-2xl text-yellow-500 group-hover:scale-110 transition-transform">
            <Trophy size={32} />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Neural Points</p>
            <p className="text-4xl font-black text-foreground">{data?.points || 0}</p>
          </div>
        </motion.div>

        <motion.div variants={item} className="bg-card border border-border/50 rounded-[2rem] p-8 shadow-sm flex items-center gap-6 group hover:border-orange-500/30 transition-all">
          <div className="p-4 bg-orange-500/10 rounded-2xl text-orange-500 group-hover:scale-110 transition-transform">
            <Flame size={32} />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Active Streak</p>
            <p className="text-4xl font-black text-foreground">{data?.streak || 0} <span className="text-sm text-muted-foreground font-medium italic">Days</span></p>
          </div>
        </motion.div>

        <motion.div variants={item} className="bg-card border border-border/50 rounded-[2rem] p-8 shadow-sm flex items-center gap-6 group hover:border-blue-500/30 transition-all">
          <div className="p-4 bg-blue-500/10 rounded-2xl text-blue-500 group-hover:scale-110 transition-transform">
            <Zap size={32} />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Cognitive Level</p>
            <p className="text-4xl font-black text-foreground">{data?.aiLevel || 1} <span className="text-sm text-muted-foreground font-medium italic">Protocol</span></p>
          </div>
        </motion.div>
      </motion.div>

      {/* Analytics Grid */}
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {/* Productivity Circle */}
        <motion.div variants={item} className="lg:col-span-2 bg-white rounded-[2.5rem] border border-border p-8 shadow-xl shadow-primary/5 relative overflow-hidden group">
          <div className="flex justify-between items-start mb-8 relative z-10">
            <div>
              <h3 className="text-xl font-black text-foreground">Productivity Velocity</h3>
              <p className="text-sm text-muted-foreground font-medium">Real-time task completion efficiency</p>
            </div>
            <div className="h-20 w-20 flex items-center justify-center font-black text-3xl text-primary bg-primary/5 rounded-full border-4 border-primary/20">
              {data?.productivityScore}%
            </div>
          </div>
          <div className="w-full h-4 bg-muted rounded-full overflow-hidden mb-6 relative z-10">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${data?.productivityScore}%` }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-full bg-gradient-to-r from-primary to-accent"
            />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
            <div className="p-4 bg-muted/40 rounded-2xl">
              <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground mb-1">Total Jobs</p>
              <p className="text-xl font-black">{data?.behavior?.totalTasks || 0}</p>
            </div>
            <div className="p-4 bg-green-500/5 rounded-2xl">
              <p className="text-[9px] font-black uppercase tracking-widest text-green-600/60 mb-1">Completed</p>
              <p className="text-xl font-black text-green-600">{data?.behavior?.completedTasks || 0}</p>
            </div>
            <div className="p-4 bg-red-500/5 rounded-2xl font-black">
              <p className="text-[9px] font-black uppercase tracking-widest text-red-600/60 mb-1">High Risk</p>
              <p className="text-xl font-black text-red-600">{data?.behavior?.highPriorityPending || 0}</p>
            </div>
            <div className="p-4 bg-muted/40 rounded-2xl">
              <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground mb-1">Efficiency</p>
              <p className="text-xl font-black">{data?.dailyEfficiency || 0}%</p>
            </div>
          </div>
          {/* Decorative background pulse */}
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mb-32 blur-3xl group-hover:bg-primary/10 transition-colors" />
        </motion.div>

        {/* Neural Vitals */}
        <motion.div variants={item} className="bg-slate-900 text-white rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden group">
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-black italic tracking-tighter">NEURAL_VITALS</h3>
              <Gauge size={20} className="text-primary animate-spin-slow" />
            </div>
            
            <div className="space-y-8">
              <div className="space-y-3">
                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                  <span className="text-muted-foreground">Focus Entropy</span>
                  <span className="text-primary">{data?.focusScore}%</span>
                </div>
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${data?.focusScore}%` }}
                    className="h-full bg-primary shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                  <span className="text-muted-foreground">Stress Amplitude</span>
                  <span className={cn(data?.stressScore > 5 ? "text-red-400" : "text-green-400")}>{data?.stressScore}/10</span>
                </div>
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${data?.stressScore * 10}%` }}
                    className={cn("h-full", data?.stressScore > 5 ? "bg-red-500" : "bg-green-500")}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                  <span className="text-muted-foreground">Fatigue Level</span>
                  <span className="text-yellow-400">{data?.fatigueLevel}</span>
                </div>
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${data?.fatigueScore * 10}%` }}
                    className="h-full bg-yellow-400"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Prime Flow Window</p>
                <p className="text-lg font-bold text-primary italic">{data?.bestFocusTime}</p>
              </div>
            </div>
          </div>
          {/* Scanline effect */}
          <div className="absolute inset-0 bg-scanline opacity-[0.03] pointer-events-none" />
        </motion.div>
      </motion.div>

      {/* Module Navigation */}
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
      >
        {[
          { name: 'Wellness', path: '/dashboard/wellness', color: 'hover:border-pink-500/50 hover:bg-pink-50/50' },
          { name: 'Assistant', path: '/dashboard/assistant', color: 'hover:border-purple-500/50 hover:bg-purple-50/50' },
          { name: 'Insights', path: '/dashboard/insights', color: 'hover:border-amber-500/50 hover:bg-amber-50/50' },
          { name: 'Analytics', path: '/dashboard/analytics', color: 'hover:border-blue-500/50 hover:bg-blue-50/50' },
          { name: 'Buster', path: '/dashboard/stress', color: 'hover:border-emerald-500/50 hover:bg-emerald-50/50' },
          { name: 'Settings', path: '/dashboard/settings', color: 'hover:border-slate-500/50 hover:bg-slate-50/50' },
        ].map((mod) => (
          <motion.button
            key={mod.name}
            variants={item}
            onClick={() => navigate(mod.path)}
            className={cn(
              "p-6 bg-white border border-border/50 rounded-3xl flex flex-col items-center justify-center gap-3 transition-all active:scale-95 group",
              mod.color
            )}
          >
            <span className="text-xs font-black uppercase tracking-widest text-muted-foreground group-hover:text-foreground transition-colors">{mod.name}</span>
            <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
          </motion.button>
        ))}
      </motion.div>

    </div>
  );
}
