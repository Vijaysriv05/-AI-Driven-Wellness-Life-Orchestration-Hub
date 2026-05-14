import { useState, useEffect, useRef } from 'react';
import { HeartPulse, Wind, BatteryCharging, Smile, Music, Brain, RefreshCw, Zap, Waves, Activity, Cpu, Sparkles, Save, Thermometer, CloudRain, Sun, Moon, X, Music2, ArrowRight, ListTodo } from 'lucide-react';
import { cn } from '../utils/cn';
import { motion, AnimatePresence } from 'framer-motion';

export default function WellnessDashboard() {
  const user = JSON.parse(localStorage.getItem('user'));
  const userEmail = user?.email;

  const [activeGame, setActiveGame] = useState(null); 
  const [breathingPhase, setBreathingPhase] = useState('idle');
  const [timeLeft, setTimeLeft] = useState(0);
  const [gamingSessionScore, setGamingSessionScore] = useState(0);
  const [selectedYogasana, setSelectedYogasana] = useState(null);

  const yogasanas = [
    { name: "Tadasana (Mountain Pose)", description: "Steadies breathing and improves posture.", video: "https://www.w3schools.com/html/mov_bbb.mp4" },
    { name: "Vrikshasana (Tree Pose)", description: "Enhances neuromuscular coordination and balance.", video: "https://www.w3schools.com/html/movie.mp4" },
    { name: "Adho Mukha Svanasana", description: "Energizes the body and restores neural calm.", video: "https://www.w3schools.com/html/mov_bbb.mp4" },
    { name: "Savasana (Corpse Pose)", description: "Deep relaxation for neural reset.", video: "https://www.w3schools.com/html/movie.mp4" }
  ];
  
  // Real-time Wellness State
  const [wellnessData, setWellnessData] = useState({
    sleepHours: 7,
    mood: 'NEUTRAL',
    energyLevel: 'MEDIUM',
    screenTime: 5,
    waterIntake: 2,
    exerciseMinutes: 30,
    stressLevel: 5
  });

  const [isSaving, setIsSaving] = useState(false);
  const [prediction, setPrediction] = useState(null);

  // Audio state
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [auraColor, setAuraColor] = useState('rgba(99, 102, 241, 0.2)');

  useEffect(() => {
    fetchPredictions();
  }, [userEmail]);

  const fetchPredictions = async () => {
    try {
      const res = await fetch(`http://localhost:8081/api/orchestration/predict?email=${encodeURIComponent(userEmail)}`);
      const data = await res.json();
      setPrediction(data);
    } catch (err) {
      console.error("Prediction fetch failed", err);
    }
  };

  const handleSaveWellness = async () => {
    setIsSaving(true);
    try {
      await fetch(`http://localhost:8081/api/orchestration/user-data?email=${encodeURIComponent(userEmail)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...wellnessData, logDate: new Date().toISOString().split('T')[0] })
      });
      fetchPredictions();
      alert("Wellness Metrics Synced to Neural Core! 🦾");
    } catch (err) {
      console.error("Wellness save failed", err);
    } finally {
      setIsSaving(false);
    }
  };

  // Breathing Logic (Kept from original)
  useEffect(() => {
    let interval;
    if (activeGame === 'breathing' && breathingPhase !== 'idle') {
      if (timeLeft > 0) {
        interval = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
      } else {
        if (breathingPhase === 'inhale') {
          setBreathingPhase('hold');
          setTimeLeft(7);
        } else if (breathingPhase === 'hold') {
          setBreathingPhase('exhale');
          setTimeLeft(8);
        } else if (breathingPhase === 'exhale') {
          setBreathingPhase('inhale');
          setTimeLeft(4);
        }
      }
    }
    return () => clearInterval(interval);
  }, [breathingPhase, timeLeft, activeGame]);

  const startGame = (game) => {
    setActiveGame(game);
    setGamingSessionScore(0);
    if (game === 'breathing') {
      setBreathingPhase('inhale');
      setTimeLeft(4);
    }
  };

  const stopGame = () => {
    setActiveGame(null);
    setBreathingPhase('idle');
    setIsAudioPlaying(false);
  };

  return (
    <div className="p-8 space-y-10 max-w-7xl mx-auto h-full flex flex-col selection:bg-emerald-500/30">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex justify-between items-center shrink-0">
        <div>
          <h2 className="text-4xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-500 to-blue-500 py-1 uppercase italic">Biometric Sensing Hub</h2>
          <p className="text-muted-foreground mt-1 text-[11px] font-black uppercase tracking-[0.3em] opacity-60 italic">Real-Time Behavioral Ingestion Engine</p>
        </div>
        <div className="flex gap-4">
            <div className="bg-emerald-500/10 border border-emerald-500/20 px-6 py-3 rounded-2xl flex items-center shadow-xl shadow-emerald-500/5 backdrop-blur-md">
                <Activity className="text-emerald-500 mr-3 animate-pulse" size={22} />
                <div>
                   <p className="text-[10px] font-black text-emerald-600/50 uppercase tracking-widest leading-none mb-1">Stress Score</p>
                   <p className="text-sm font-black text-emerald-600 tracking-tight leading-none uppercase">{prediction?.stressPrediction || 'Calculating...'}</p>
                </div>
            </div>
        </div>
      </motion.div>

      {!activeGame ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1">
          {/* LEFT: Data Input Forms (6 cols) */}
          <div className="lg:col-span-12 xl:col-span-5 space-y-6">
            <div className="bg-card border border-border/50 rounded-[2.5rem] p-8 shadow-2xl space-y-8 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/[0.03] blur-3xl rounded-full"></div>
                <h3 className="text-2xl font-black flex items-center gap-3 uppercase italic tracking-tighter">
                   <HeartPulse className="text-emerald-500" /> Log Daily Vitals
                </h3>

                <div className="grid grid-cols-2 gap-6">
                   <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                           <Moon size={12} className="text-blue-400" /> Sleep (Hours)
                       </label>
                       <input 
                         type="number" 
                         value={wellnessData.sleepHours}
                         onChange={(e) => setWellnessData({...wellnessData, sleepHours: parseFloat(e.target.value)})}
                         className="w-full bg-secondary/50 border border-border/50 rounded-xl px-4 py-3 font-black text-lg outline-none focus:ring-4 focus:ring-emerald-500/10"
                       />
                   </div>
                   <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                           <Activity size={12} className="text-orange-400" /> Screen Time (Hrs)
                       </label>
                       <input 
                         type="number" 
                         value={wellnessData.screenTime}
                         onChange={(e) => setWellnessData({...wellnessData, screenTime: parseFloat(e.target.value)})}
                         className="w-full bg-secondary/50 border border-border/50 rounded-xl px-4 py-3 font-black text-lg outline-none focus:ring-4 focus:ring-emerald-500/10"
                       />
                   </div>
                   <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                           <Waves size={12} className="text-cyan-400" /> Water (Liters)
                       </label>
                       <input 
                         type="number" 
                         value={wellnessData.waterIntake}
                         onChange={(e) => setWellnessData({...wellnessData, waterIntake: parseFloat(e.target.value)})}
                         className="w-full bg-secondary/50 border border-border/50 rounded-xl px-4 py-3 font-black text-lg outline-none focus:ring-4 focus:ring-emerald-500/10"
                       />
                   </div>
                   <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                           <BatteryCharging size={12} className="text-emerald-400" /> Energy Level
                       </label>
                       <select 
                         value={wellnessData.energyLevel}
                         onChange={(e) => setWellnessData({...wellnessData, energyLevel: e.target.value})}
                         className="w-full bg-secondary/50 border border-border/50 rounded-xl px-4 py-3 font-black text-sm outline-none focus:ring-4 focus:ring-emerald-500/10 uppercase italic"
                       >
                           <option value="LOW">Low Battery</option>
                           <option value="MEDIUM">Balanced</option>
                           <option value="HIGH">High Voltage</option>
                       </select>
                   </div>
                </div>

                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground italic">Neural Stress Resistance</label>
                        <span className="text-sm font-black text-emerald-500">{wellnessData.stressLevel}/10</span>
                    </div>
                    <input 
                      type="range" 
                      min="1" 
                      max="10" 
                      value={wellnessData.stressLevel}
                      onChange={(e) => setWellnessData({...wellnessData, stressLevel: parseInt(e.target.value)})}
                      className="w-full accent-emerald-500 h-2 bg-secondary rounded-full appearance-none cursor-pointer"
                    />
                </div>

                <button 
                  onClick={handleSaveWellness}
                  disabled={isSaving}
                  className="w-full py-5 bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-black rounded-2xl shadow-xl shadow-emerald-500/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 uppercase tracking-widest italic disabled:opacity-50"
                >
                    {isSaving ? <RefreshCw className="animate-spin" /> : <Save />}
                    Synchronize Vitals
                </button>

                {/* Neural Sync Report Section */}
                {prediction?.dailyDeltaReport && (
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                    className="bg-slate-900 border border-emerald-500/30 rounded-[2rem] p-6 shadow-2xl relative overflow-hidden group mt-4"
                  >
                      <div className="flex items-center gap-3 mb-3">
                         <div className="p-2 bg-emerald-500/20 rounded-lg"><Brain className="text-emerald-400" size={18} /></div>
                         <h4 className="text-xs font-black text-emerald-400 uppercase tracking-widest italic">Neural Sync Report</h4>
                      </div>
                      <p className="text-white/90 text-[11px] font-bold leading-relaxed tracking-tight italic">
                        {prediction.dailyDeltaReport}
                      </p>
                      <div className="absolute -bottom-4 -right-4 opacity-5 rotate-12"><Cpu size={120} /></div>
                  </motion.div>
                )}
            </div>
          </div>

          {/* RIGHT: Quick Recovery Modules (7 cols) */}
          <div className="lg:col-span-12 xl:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
             <button onClick={() => startGame('breathing')} className="bg-card border border-border/50 rounded-[2rem] p-8 hover:border-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/10 transition-all text-left group flex flex-col justify-between h-56 relative overflow-hidden">
                <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl group-hover:-translate-y-2 transition-transform border border-white/20">
                    <Wind className="text-white" size={24} />
                </div>
                <div>
                   <h3 className="text-xl font-black mb-1 uppercase italic italic tracking-tighter">Vagus Reset</h3>
                   <p className="text-muted-foreground font-bold text-xs leading-relaxed opacity-60">Guided breathing to dump cortisol.</p>
                </div>
             </button>

             <button onClick={() => startGame('aura')} className="bg-card border border-border/50 rounded-[2rem] p-8 hover:border-indigo-500/30 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all text-left group flex flex-col justify-between h-56 relative overflow-hidden">
                <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-xl group-hover:-translate-y-2 transition-transform border border-white/20">
                    <Waves className="text-white" size={24} />
                </div>
                <div>
                   <h3 className="text-xl font-black mb-1 uppercase italic italic tracking-tighter">Neural Aura</h3>
                   <p className="text-muted-foreground font-bold text-xs leading-relaxed opacity-60">Visual entropy sync for deep focus.</p>
                </div>
             </button>

             <div className="md:col-span-2 bg-gradient-to-br from-indigo-600 to-blue-700 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl flex items-center justify-between">
                <div className="relative z-10">
                   <h3 className="text-3xl font-black italic uppercase tracking-tighter mb-2">Predictive Burnout Risk</h3>
                   <p className="text-white/60 font-medium text-sm max-w-md">Our neural engine has analyzed your 5-day workload trajectory.</p>
                   <div className="mt-8 flex items-center gap-6">
                      <div className="bg-white/10 backdrop-blur-xl border border-white/20 px-6 py-4 rounded-3xl">
                         <p className="text-[10px] font-black uppercase tracking-widest text-white/50 mb-1">Risk Level</p>
                         <p className={cn("text-xl font-black italic", prediction?.burnoutRisk === 'CRITICAL' ? 'text-red-400' : 'text-emerald-400')}>{prediction?.burnoutRisk || 'CALCULATING'}</p>
                      </div>
                      <div className="bg-white/10 backdrop-blur-xl border border-white/20 px-6 py-4 rounded-3xl">
                         <p className="text-[10px] font-black uppercase tracking-widest text-white/50 mb-1">Focus Window</p>
                         <p className="text-xl font-black italic text-blue-300">{prediction?.bestFocusTime || 'MORNING'}</p>
                      </div>
                   </div>
                </div>
                <div className="absolute right-[-50px] bottom-[-50px] opacity-10 blur-xl">
                   <Activity size={400} />
                </div>
             </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 bg-card border border-border/50 rounded-[3rem] p-4 lg:p-12 shadow-2xl flex flex-col animate-in zoom-in-95 duration-500 relative overflow-hidden backdrop-blur-3xl">
           <button onClick={stopGame} className="absolute top-8 right-8 px-6 py-3 bg-secondary text-foreground text-[10px] font-black uppercase tracking-[0.2em] rounded-2xl hover:bg-muted transition-all border border-border/50 z-50 flex items-center shadow-lg italic">
             <RefreshCw size={14} className="mr-2" /> Disconnect Module
           </button>

           {activeGame === 'breathing' && (
             <div className="flex flex-col items-center justify-center flex-1 w-full bg-blue-500/[0.02] rounded-[2.5rem] border border-blue-500/5 relative">
                <div className="absolute top-12 left-12 max-w-xs space-y-4">
                   <h2 className="text-3xl font-black italic uppercase text-blue-600">Vagus Reset</h2>
                   <p className="text-xs font-bold text-slate-500 leading-relaxed">Follow the rhythmic pulse to synchronize your parasympathetic nervous system.</p>
                   <div className="p-4 bg-white border border-blue-100 rounded-3xl shadow-xl">
                      <img src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=400" className="rounded-2xl w-full h-32 object-cover mb-3" alt="Breathing Guide" />
                      <p className="text-[10px] font-black uppercase text-blue-500 italic">4-7-8 Technique Visualizer</p>
                   </div>
                </div>

                <div className={cn(
                  "w-80 h-80 rounded-3xl flex flex-col items-center justify-center text-white transition-all shadow-[0_0_100px_rgba(59,130,246,0.2)] z-10 border-[12px] border-white/20 relative backdrop-blur-sm",
                  breathingPhase === 'inhale' && "bg-blue-600 duration-[4000ms] ease-out scale-110 rotate-3",
                  breathingPhase === 'hold' && "bg-indigo-600 duration-200 ease-in-out scale-110 -rotate-3",
                  breathingPhase === 'exhale' && "bg-teal-500 duration-[8000ms] ease-in scale-[0.8] rotate-0"
                )}>
                  <span className="text-2xl font-black uppercase tracking-[0.3em] drop-shadow-lg opacity-80 italic">{breathingPhase}</span>
                  <span className="text-9xl font-black mt-2 drop-shadow-2xl tabular-nums">{timeLeft}</span>
                </div>
             </div>
           )}

           {activeGame === 'aura' && (
              <div 
                onMouseMove={(e) => {
                    const { clientX, clientY } = e;
                    setMousePos({ x: clientX, y: clientY });
                    const hue = (clientX / window.innerWidth) * 360;
                    setAuraColor(`hsla(${hue}, 70%, 50%, 0.3)`);
                }}
                className="flex flex-col items-center justify-center flex-1 w-full bg-indigo-500/[0.02] rounded-[2.5rem] border border-indigo-500/5 text-center relative overflow-hidden group/aura cursor-none p-12"
              >
                 <div className="absolute pointer-events-none transition-colors duration-1000 blur-[120px] rounded-full"
                    style={{ top: mousePos.y - 150, left: mousePos.x - 150, width: 300, height: 300, backgroundColor: auraColor }}
                 ></div>
                 
                 <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="text-left space-y-6">
                       <h2 className="text-6xl font-black italic tracking-tighter uppercase leading-none">Neural Aura <span className="text-indigo-500">Sync</span></h2>
                       <p className="text-sm font-bold text-slate-500 max-w-md">Stabilizing cortical frequencies through visual entropy and physical yogasana synchronization.</p>
                       
                       <div className="space-y-4">
                          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400">Select Yogasana for Guidance</p>
                          <div className="grid grid-cols-1 gap-3">
                             {yogasanas.map((yoga, idx) => (
                               <button 
                                 key={idx} 
                                 onClick={() => setSelectedYogasana(yoga)}
                                 className="flex items-center justify-between p-5 bg-white border-2 border-transparent hover:border-indigo-500 rounded-[2rem] shadow-xl hover:scale-[1.02] transition-all group/btn"
                               >
                                  <div className="flex items-center gap-4">
                                     <div className="w-10 h-10 bg-indigo-500 text-white rounded-xl flex items-center justify-center group-hover/btn:rotate-12 transition-transform"><Activity size={20} /></div>
                                     <span className="font-black text-xs uppercase tracking-widest text-slate-900">{yoga.name}</span>
                                  </div>
                                  <ArrowRight size={18} className="text-slate-300 group-hover/btn:text-indigo-500" />
                               </button>
                             ))}
                          </div>
                       </div>
                    </div>

                    <div className="flex flex-col items-center justify-center">
                       <div className="w-80 h-80 border-[30px] border-indigo-500/10 rounded-full animate-[spin_20s_linear_infinite] flex items-center justify-center relative shadow-[0_0_100px_rgba(99,102,241,0.1)]">
                          <Sparkles className="text-indigo-500 animate-pulse" size={50} />
                       </div>
                    </div>
                 </div>

                 {/* Video Modal Overlay */}
                 <AnimatePresence>
                    {selectedYogasana && (
                      <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-slate-900/90 backdrop-blur-xl flex items-center justify-center p-8 cursor-default"
                      >
                         <motion.div 
                           initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }}
                           className="bg-white rounded-[3rem] w-full max-w-4xl overflow-hidden shadow-3xl border border-white/20 relative"
                         >
                            <button onClick={() => setSelectedYogasana(null)} className="absolute top-6 right-6 p-4 bg-slate-100 rounded-2xl hover:bg-red-50 hover:text-red-500 transition-all z-10"><X size={24} /></button>
                            <div className="grid grid-cols-1 lg:grid-cols-2">
                               <div className="p-12 space-y-6">
                                  <div className="p-3 bg-indigo-500 text-white rounded-2xl w-fit"><Music2 size={24} /></div>
                                  <h3 className="text-4xl font-black italic uppercase tracking-tighter text-slate-900 leading-none">{selectedYogasana.name}</h3>
                                  <p className="text-sm font-bold text-slate-500 leading-relaxed">{selectedYogasana.description}</p>
                                  <div className="pt-8 flex items-center gap-4 text-indigo-500 font-bold italic">
                                     <RefreshCw size={18} className="animate-spin" /> Neural Sync Progress 12%...
                                  </div>
                               </div>
                               <div className="bg-slate-900 aspect-square lg:aspect-auto relative">
                                  <video 
                                    className="w-full h-full object-cover opacity-80"
                                    autoPlay loop muted playsInline
                                    src={selectedYogasana.video}
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                               </div>
                            </div>
                         </motion.div>
                      </motion.div>
                    )}
                 </AnimatePresence>
              </div>
           )}
        </div>
      )}
    </div>
  );
}
