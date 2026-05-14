import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Activity, LayoutDashboard, Brain, HeartPulse, CheckSquare, Settings as SettingsIcon, MessageSquare, Gauge, Wind, ShieldCheck, Users, LifeBuoy, Sparkles, Target, X, Music2, ArrowRight, ListTodo } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import TaskDashboard from './pages/TaskDashboard';
import WellnessDashboard from './pages/WellnessDashboard';
import AdminDashboard from './pages/AdminDashboard';
import AiAssistantDashboard from './pages/AiAssistantDashboard';
import AnalyticsDashboard from './pages/AnalyticsDashboard';
import InsightsDashboard from './pages/InsightsDashboard';
import DashboardHome from './pages/DashboardHome';
import GamificationDashboard from './pages/GamificationDashboard';
import SettingsDashboard from './pages/SettingsDashboard';
import StressBusterDashboard from './pages/StressBusterDashboard';
import OnboardingPage from './pages/OnboardingPage';
import ProfilePage from './pages/ProfilePage';
import { motion, AnimatePresence } from 'framer-motion';

import { cn } from './utils/cn';
import { useNavigate } from 'react-router-dom';

// Side Navigation Component (Only shown when logged in)
const Sidebar = () => {
  const location = useLocation();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error("Failed to parse user", e);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/auth';
  };

  const isAdmin = user?.role === 'ROLE_ADMIN';
  
  const userNavItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Tasks', path: '/dashboard/tasks', icon: CheckSquare },
    { name: 'Insights', path: '/dashboard/insights', icon: Brain },
    { name: 'Wellness', path: '/dashboard/wellness', icon: HeartPulse },
    { name: 'Gaming & Performance', path: '/dashboard/gamification', icon: Target },
    { name: 'AI Assistant Hub', path: '/dashboard/assistant', icon: MessageSquare },
    { name: 'Live Analytics', path: '/dashboard/analytics', icon: Activity },
    { name: 'Deep Stress Buster', path: '/dashboard/stress-buster', icon: Wind },
    { name: 'Neural Profile', path: '/dashboard/profile', icon: SettingsIcon },
    { name: 'Re-Calibrate Routine', path: '/onboarding', icon: Sparkles },
  ];

  const adminNavItems = [
    { name: 'Admin Nexus', path: '/admin?view=nexus', icon: ShieldCheck },
    { name: 'User Registry', path: '/admin?view=registry', icon: Users },
    { name: 'System Telemetry', path: '/admin?view=telemetry', icon: Gauge },
    { name: 'Support Tickets', path: '/admin?view=tickets', icon: LifeBuoy },
    { name: 'Admin Profile', path: '/dashboard/profile', icon: SettingsIcon },
  ];

  const navItems = isAdmin ? adminNavItems : userNavItems;

  return (
    <div className="w-64 bg-[#0B1221] h-screen flex flex-col text-slate-400 font-sans shadow-2xl relative z-40 overflow-hidden">
      
      {/* AI RECRUITER STYLE HEADER */}
      <div className="p-6 space-y-6">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.location.href='/'}>
          <div className="p-2 bg-blue-600 rounded-lg shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
             <Brain size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white leading-none">SmartLife <span className="text-blue-500 italic text-sm">AI</span></h1>
            <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 mt-1">Neural Orchestration</p>
          </div>
        </div>

        <div className="space-y-4">
           <p className="text-[10px] font-black tracking-[0.15em] text-slate-500 uppercase flex items-center gap-2">
             <div className="w-1 h-1 bg-blue-500 rounded-full" /> Logged in as
           </p>
           <div className="flex items-center gap-3 p-3 bg-white/5 rounded-2xl border border-white/5 backdrop-blur-sm">
              <div className="h-10 w-10 min-w-[2.5rem] rounded-full bg-blue-600 flex items-center justify-center text-white font-black text-sm shadow-xl shadow-blue-500/20 border border-white/10">
                {user?.name?.substring(0,1).toUpperCase() || 'V'}
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-bold text-white truncate leading-none mb-1">{user?.name || 'Administrator'}</p>
                <p className="text-[10px] text-blue-400/80 font-medium truncate uppercase tracking-widest">{user?.role === 'ROLE_ADMIN' ? 'Nexus Admin' : 'Candidate'}</p>
              </div>
           </div>
        </div>
      </div>
      
      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto custom-sidebar-scroll">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path || 
                          (item.path.startsWith('/admin') && location.pathname === '/admin' && location.search === (item.path.split('?')[1] ? '?' + item.path.split('?')[1] : '')) ||
                          (item.path === '/dashboard' && location.pathname === '/dashboard/');
          
          return (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "flex items-center space-x-3 px-4 py-3 border-l-4 transition-all duration-300 group",
                isActive 
                  ? "bg-white/5 border-blue-600 text-white font-bold" 
                  : "border-transparent hover:bg-white/5 hover:text-white"
              )}
            >
              <Icon size={18} className={cn("transition-colors", isActive ? "text-blue-500" : "text-slate-500 group-hover:text-blue-400")} />
              <span className="text-xs tracking-wide">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-6">
        <button 
          onClick={handleLogout}
          className="flex items-center justify-center w-full space-x-2 py-3 bg-slate-800/50 text-slate-400 hover:bg-rose-500/10 hover:text-rose-500 hover:border-rose-500/20 text-[10px] font-black uppercase tracking-[0.2em] rounded-xl transition-all border border-white/5"
        >
          <span>De-Authorize Session</span>
        </button>
      </div>
    </div>
  );
};


const ComingSoon = ({ title }) => (
  <div className="h-full flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-700">
    <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-6">
      <Activity size={40} className="text-primary" />
    </div>
    <h2 className="text-3xl font-bold mb-2">{title}</h2>
    <p className="text-muted-foreground max-w-md mx-auto">
      This module is dynamically fetching intelligence APIs mapping to your behavior patterns.
    </p>
  </div>
);

// Layout wrapper for authenticated pages
const DashboardLayout = ({ children }) => {
  const navigate = useNavigate();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const checkProfile = async () => {
      const user = JSON.parse(localStorage.getItem('user'));
      if (!user) {
        navigate('/auth');
        return;
      }
      
      const hasProfile = localStorage.getItem('has_profile');
      if (hasProfile === 'true' || user?.role === 'ROLE_ADMIN') {
        setChecking(false);
        return;
      }

      try {
        const res = await fetch(`http://localhost:8081/api/orchestration/profile?email=${encodeURIComponent(user.email)}`);
        if (res.ok) {
          localStorage.setItem('has_profile', 'true');
          setChecking(false);
        } else {
          navigate('/onboarding');
        }
      } catch (err) {
        console.error("Profile check failed", err);
        setChecking(false);
      }
    };
    checkProfile();
  }, [navigate]);

  if (checking) return (
    <div className="h-screen w-screen flex flex-col items-center justify-center bg-background text-primary font-black overflow-hidden">
      <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="text-4xl tracking-[0.5em] mb-4"
      >
        NEURAL SYNC
      </motion.div>
      <div className="w-48 h-1 bg-muted rounded-full overflow-hidden">
        <motion.div 
          animate={{ x: [-200, 200] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          className="w-1/2 h-full bg-primary"
        />
      </div>
    </div>
  );

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex h-screen overflow-hidden bg-background text-foreground font-sans selection:bg-primary/30"
    >
      <Sidebar />
      <main className="flex-1 overflow-y-auto bg-muted/20">
        <AnimatePresence mode="wait">
          <motion.div
            key={window.location.pathname}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="h-full"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
    </motion.div>
  );
};

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />

        {/* Protected Dashboard Routes */}
        <Route path="/admin" element={<DashboardLayout><AdminDashboard /></DashboardLayout>} />
        <Route path="/dashboard" element={<DashboardLayout><DashboardHome /></DashboardLayout>} />
        <Route path="/dashboard/tasks" element={<DashboardLayout><TaskDashboard /></DashboardLayout>} />
        <Route path="/dashboard/insights" element={<DashboardLayout><InsightsDashboard /></DashboardLayout>} />
        <Route path="/dashboard/wellness" element={<DashboardLayout><WellnessDashboard /></DashboardLayout>} />
        <Route path="/dashboard/gamification" element={<DashboardLayout><GamificationDashboard /></DashboardLayout>} />
        <Route path="/dashboard/assistant" element={<DashboardLayout><AiAssistantDashboard /></DashboardLayout>} />
        <Route path="/dashboard/analytics" element={<DashboardLayout><AnalyticsDashboard /></DashboardLayout>} />
        <Route path="/dashboard/stress-buster" element={<DashboardLayout><StressBusterDashboard /></DashboardLayout>} />
        <Route path="/dashboard/settings" element={<DashboardLayout><SettingsDashboard /></DashboardLayout>} />
        <Route path="/dashboard/profile" element={<DashboardLayout><ProfilePage /></DashboardLayout>} />
      </Routes>
    </Router>
  );
}
