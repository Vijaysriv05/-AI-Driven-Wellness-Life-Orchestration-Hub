import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Dumbbell, Coffee, Moon, Droplets, Utensils, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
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
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  const userEmail = user?.email;

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:8081/api/orchestration/profile?email=${encodeURIComponent(userEmail)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile)
      });
      if (response.ok) {
        localStorage.setItem('has_profile', 'true');
        navigate('/dashboard');
      }
    } catch (error) {
      console.error("Error saving profile:", error);
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    {
      title: "Identity & Focus",
      subtitle: "Tell us a bit about yourself.",
      icon: <CheckCircle2 className="text-blue-500" size={32} />,
      content: (
        <div className="space-y-6">
          <div>
            <label className="block text-xs font-black text-muted-foreground uppercase tracking-widest mb-2">Your Full Name</label>
            <input 
              type="text" 
              value={user?.name || ''}
              readOnly
              className="w-full bg-muted/30 border-2 border-transparent rounded-2xl px-6 py-4 font-bold outline-none cursor-not-allowed opacity-60"
            />
          </div>
          <div>
            <label className="block text-xs font-black text-muted-foreground uppercase tracking-widest mb-2">Current Occupation / Work</label>
            <input 
              type="text" 
              placeholder="e.g. Software Engineer, Student..."
              value={profile.occupation}
              onChange={(e) => setProfile({...profile, occupation: e.target.value})}
              className="w-full bg-background border-2 border-primary/20 rounded-2xl px-6 py-4 font-bold focus:border-primary outline-none transition-all"
            />
          </div>
        </div>
      )
    },
    {
      title: "Daily Pulse",
      subtitle: "When do your primary cycles occur?",
      icon: <Clock className="text-indigo-500" size={32} />,
      content: (
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2">Wake Up</label>
            <input type="time" value={profile.wakeTime} onChange={(e) => setProfile({...profile, wakeTime: e.target.value})} className="w-full bg-background border-2 border-primary/20 rounded-xl px-4 py-3 font-bold" />
          </div>
          <div>
            <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2">Primary Meal (Food)</label>
            <input type="time" value={profile.foodTime} onChange={(e) => setProfile({...profile, foodTime: e.target.value})} className="w-full bg-background border-2 border-primary/20 rounded-xl px-4 py-3 font-bold" />
          </div>
          <div className="col-span-2">
            <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2">Hydration Target (Liters)</label>
            <input type="number" step="0.5" value={profile.waterGoal} onChange={(e) => setProfile({...profile, waterGoal: parseFloat(e.target.value)})} className="w-full bg-background border-2 border-primary/20 rounded-xl px-4 py-3 font-bold" />
          </div>
        </div>
      )
    },
    {
      title: "Performance Balance",
      subtitle: "Body and mind recovery.",
      icon: <Dumbbell className="text-orange-500" size={32} />,
      content: (
        <div className="space-y-4">
          <div>
            <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2">Physical Activity / Gym Time</label>
            <input type="time" value={profile.gymTime} onChange={(e) => setProfile({...profile, gymTime: e.target.value})} className="w-full bg-background border-2 border-primary/20 rounded-xl px-4 py-3 font-bold" />
          </div>
          <div>
            <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2">Deep Relaxation Start</label>
            <input type="time" value={profile.relaxationTime} onChange={(e) => setProfile({...profile, relaxationTime: e.target.value})} className="w-full bg-background border-2 border-primary/20 rounded-xl px-4 py-3 font-bold" />
          </div>
        </div>
      )
    },
    {
      title: "Passions & Interests",
      subtitle: "Tell us what keeps you motivated.",
      icon: <Droplets className="text-teal-500" size={32} />,
      content: (
        <div className="space-y-4">
          <label className="block text-xs font-black text-muted-foreground uppercase tracking-widest mb-2">Favorite Topics (e.g. Sports, Space, Music)</label>
          <textarea 
            placeholder="List your favorite things here..."
            value={profile.favouriteTopics}
            onChange={(e) => setProfile({...profile, favouriteTopics: e.target.value})}
            className="w-full bg-background border-2 border-primary/20 rounded-2xl px-6 py-4 font-bold focus:border-primary outline-none transition-all h-32 resize-none"
          />
        </div>
      )
    },
    {
      title: "Initialization Complete",
      subtitle: "Ready to orchestrate your life.",
      icon: <CheckCircle2 className="text-green-500" size={48} />,
      content: (
        <div className="text-center space-y-4 py-4">
          <p className="text-sm font-medium text-muted-foreground leading-relaxed">
            Your neural profile is now synchronized. SmartLife AI will use your occupation as a **{profile.occupation || 'User'}** and your interests in **{profile.favouriteTopics || 'General Life'}** to personalize every interaction.
          </p>
          <div className="p-6 bg-slate-900 rounded-[2rem] text-white text-left relative overflow-hidden shadow-2xl">
            <p className="text-[10px] font-black uppercase text-white/40 mb-3">Neural Summary</p>
            <div className="grid grid-cols-2 gap-y-2 text-xs font-bold relative z-10">
              <div className="opacity-60 italic">Occupation:</div> <div className="text-primary">{profile.occupation}</div>
              <div className="opacity-60 italic">Wake Up:</div> <div>{profile.wakeTime}</div>
              <div className="opacity-60 italic">Nutrition:</div> <div>{profile.foodTime}</div>
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -mr-16 -mt-16" />
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans">
      <div className="max-w-2xl w-full">
        {/* Progress Dots */}
        <div className="flex justify-center gap-3 mb-12">
          {steps.map((_, i) => (
            <div 
              key={i} 
              className={`h-2 rounded-full transition-all duration-500 ${step === i + 1 ? 'w-12 bg-primary' : 'w-2 bg-muted-foreground/20'}`}
            />
          ))}
        </div>

        <motion.div 
          layout
          className="bg-white rounded-[2.5rem] p-10 shadow-2xl shadow-primary/5 border border-white relative overflow-hidden"
        >
          {/* Decorative background element */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-3xl" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative z-10"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-muted/50 rounded-2xl">
                  {steps[step - 1].icon}
                </div>
                <div>
                  <h1 className="text-3xl font-black text-foreground">{steps[step - 1].title}</h1>
                  <p className="text-muted-foreground font-medium">{steps[step - 1].subtitle}</p>
                </div>
              </div>

              <div className="mt-8 mb-12">
                {steps[step - 1].content}
              </div>

              <div className="flex justify-between gap-4">
                {step > 1 ? (
                  <button 
                    onClick={prevStep}
                    className="flex-1 px-8 py-4 rounded-2xl font-bold text-muted-foreground hover:bg-muted transition-colors flex items-center justify-center gap-2 border-2 border-border/50"
                  >
                    <ArrowLeft size={18} /> Back
                  </button>
                ) : <div className="flex-1" />}
                
                {step < steps.length ? (
                  <button 
                    onClick={nextStep}
                    className="flex-[2] px-8 py-4 bg-primary text-primary-foreground rounded-2xl font-black shadow-lg shadow-primary/25 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                  >
                    Continue <ArrowRight size={18} />
                  </button>
                ) : (
                  <button 
                    onClick={handleSubmit}
                    disabled={loading}
                    className="flex-[2] px-8 py-4 bg-primary text-primary-foreground rounded-2xl font-black shadow-lg shadow-primary/25 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                  >
                    {loading ? 'Initializing Engine...' : 'Complete Setup'} <CheckCircle2 size={18} />
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
        
        <p className="text-center mt-8 text-sm text-muted-foreground font-medium opacity-50">
          SmartLife AI • Predictive Life Control • 2026 Virtual Edition
        </p>
      </div>
    </div>
  );
}
