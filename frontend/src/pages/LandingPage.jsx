import { ArrowRight, Brain, Calendar, HeartPulse, Sparkles, Video, Smartphone, Activity, ShieldCheck, Zap, Layers, MessageSquare, PieChart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function LandingPage() {
  const [currentUrl, setCurrentUrl] = useState('');

  useEffect(() => {
    // Dynamically targeting the local network IP for true mobile sync
    const localIp = '192.168.43.235'; 
    const port = '5173';
    setCurrentUrl(`http://${localIp}:${port}${window.location.pathname}${window.location.search}`);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30 overflow-x-hidden scroll-smooth">
      
      {/* Navbar - Glassmorphism */}
      <nav className="sticky top-0 w-full z-50 backdrop-blur-xl border-b border-white/5 bg-background/60 shadow-sm animate-in fade-in slide-in-from-top-4 duration-700">
        <div className="flex items-center justify-between px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
             <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-xl shadow-blue-500/20 group-hover:rotate-12 transition-transform">
               <Brain size={24} />
             </div>
             <span className="text-2xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">SmartLife AI</span>
          </div>
          <div className="hidden lg:flex space-x-10 text-[13px] font-bold uppercase tracking-widest text-muted-foreground">
            <a href="#features" className="hover:text-primary transition-colors">Neural Assets</a>
            <a href="#dashboards" className="hover:text-primary transition-colors">Core Modules</a>
            <a href="#faq" className="hover:text-primary transition-colors">FAQ</a>
          </div>
          <div className="flex space-x-4 items-center">
            <Link to="/auth?mode=login" className="px-5 py-2 text-sm font-black text-muted-foreground hover:text-foreground transition-colors uppercase tracking-widest">Login</Link>
            <Link to="/auth?mode=register" className="px-6 py-2.5 text-sm font-black bg-blue-600 text-white rounded-xl hover:shadow-blue-600/30 hover:shadow-2xl transition-all uppercase tracking-widest border border-blue-500/20 hover:scale-105 active:scale-95">Deploy Now</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-24 px-8 overflow-hidden">
        {/* Animated Background Gradients */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[20%] right-[-5%] w-[30%] h-[30%] bg-indigo-600/10 rounded-full blur-[120px]"></div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 px-5 py-2 rounded-full text-[11px] font-black text-blue-500 mb-10 tracking-[0.2em] shadow-inner uppercase">
            <Sparkles size={14} className="animate-spin-slow" />
            <span>SmartLife v2.0 Live Transmission</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-[0.9] max-w-5xl mx-auto drop-shadow-sm">
            Orchestrate Your Life with <br/> <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-400">Quantum Intelligence</span>
          </h1>
          
          <p className="mt-10 text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-semibold italic opacity-80 uppercase tracking-tight">
            Stop managing tasks. Start predicting outcomes. SmartLife AI intercepts burnout, synchronizes schedules, and transforms chaos into algorithmic order.
          </p>
          
          <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link to="/auth?mode=register" className="px-10 py-5 bg-blue-600 text-white font-black rounded-2xl hover:shadow-2xl hover:shadow-blue-600/40 hover:-translate-y-1 transition-all flex items-center group uppercase tracking-widest text-sm">
              Initialize Neural Instance <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            <a href="#demo" className="px-10 py-5 bg-card text-foreground font-black rounded-2xl hover:bg-muted transition-all flex items-center shadow-lg border border-border/50 uppercase tracking-widest text-sm">
              <Video className="mr-3 text-blue-500" size={20} /> Watch Intelligence Stream
            </a>
          </div>

          {/* Hero Image Preview */}
          <div className="mt-20 relative max-w-5xl mx-auto p-4 bg-white/5 backdrop-blur-md rounded-[2.5rem] border border-white/10 shadow-2xl animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300">
             <img 
               src="file:///C:/Users/Vijay Sri V/.gemini/antigravity/brain/7fc8c34a-7518-47cf-8fb9-7d7f7b0753e6/predictive_analytics_hero_1775059084689.png" 
               alt="SmartLife Analytic Interface" 
               className="rounded-[2rem] w-full h-auto shadow-2xl border border-white/10"
             />
             <div className="absolute -top-10 -right-10 w-48 h-48 bg-emerald-500/20 blur-3xl rounded-full"></div>
             <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-blue-600/20 blur-3xl rounded-full"></div>
          </div>
        </div>
      </header>

      {/* Feature Grid: Neural Assets */}
      <section id="features" className="py-24 px-8 border-t border-border/20 bg-secondary/10 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="group space-y-6">
               <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 group-hover:translate-y-[-5px] transition-transform shadow-lg border border-blue-500/20">
                  <Zap size={32} />
               </div>
               <h3 className="text-2xl font-black tracking-tight">Intercept Procrastination</h3>
               <p className="text-muted-foreground font-medium text-sm leading-relaxed tracking-wide">Predictive lag detection intercepts distraction loops. If the engine detects a focus slip, it redirects you instantly.</p>
            </div>
            <div className="group space-y-6">
               <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500 group-hover:translate-y-[-5px] transition-transform shadow-lg border border-emerald-500/20">
                  <Activity size={32} />
               </div>
               <h3 className="text-2xl font-black tracking-tight">Biometric Scheduling</h3>
               <p className="text-muted-foreground font-medium text-sm leading-relaxed tracking-wide">Dynamic time-blocks synchronized with your energy peaks. High-intensity tasks are locked into your flow windows.</p>
            </div>
            <div className="group space-y-6">
               <div className="w-16 h-16 bg-purple-500/10 rounded-2xl flex items-center justify-center text-purple-500 group-hover:translate-y-[-5px] transition-transform shadow-lg border border-purple-500/20">
                  <Layers size={32} />
               </div>
               <h3 className="text-2xl font-black tracking-tight">Encrypted Integrity</h3>
               <p className="text-muted-foreground font-medium text-sm leading-relaxed tracking-wide">End-to-end neural encryption ensures your life data is never accessible to agents outside your neural core.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Breakdowns */}
      <section id="dashboards" className="py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
             <h2 className="text-5xl font-black tracking-tighter mb-4">Core Orchestration Modules</h2>
             <p className="text-muted-foreground max-w-xl mx-auto font-bold uppercase tracking-widest text-[11px]">Comprehensive 2-Tier Permission Environment</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
             <div className="order-2 lg:order-1">
                <div className="space-y-12">
                   <div className="flex gap-6 animate-in slide-in-from-left duration-700">
                      <div className="mt-1 flex-shrink-0"><div className="w-10 h-10 rounded-lg bg-blue-600/10 flex items-center justify-center text-blue-600"><PieChart /></div></div>
                      <div>
                         <h4 className="text-xl font-bold mb-2">Predictive Analytics Dash</h4>
                         <p className="text-sm text-muted-foreground font-medium">Visualization of your life momentum. Trends, energy dips, and burnout risk radars updated in real-time.</p>
                      </div>
                   </div>
                   <div className="flex gap-6 animate-in slide-in-from-left duration-700 delay-100">
                      <div className="mt-1 flex-shrink-0"><div className="w-10 h-10 rounded-lg bg-emerald-600/10 flex items-center justify-center text-emerald-600"><HeartPulse /></div></div>
                      <div>
                         <h4 className="text-xl font-bold mb-2">Cognitive State Intelligence System</h4>
                         <p className="text-sm text-muted-foreground font-medium">AI-driven mental state monitoring. Real-time cognitive load detection and intelligent recovery sessions.</p>
                      </div>
                   </div>
                   <div className="flex gap-6 animate-in slide-in-from-left duration-700 delay-200">
                      <div className="mt-1 flex-shrink-0"><div className="w-10 h-10 rounded-lg bg-indigo-600/10 flex items-center justify-center text-indigo-600"><MessageSquare /></div></div>
                      <div>
                         <h4 className="text-xl font-bold mb-2">Multilingual AI Assistant</h4>
                         <p className="text-sm text-muted-foreground font-medium">Command based intelligence. Voice record, file upload, and dialect detection for global life management.</p>
                      </div>
                   </div>
                </div>
             </div>
             <div className="order-1 lg:order-2 relative group hover:scale-[1.02] transition-transform duration-700">
                <div className="absolute inset-0 bg-blue-600/20 blur-[100px] -z-10 group-hover:bg-blue-600/30 transition-colors"></div>
                <img src="file:///C:/Users/Vijay Sri V/.gemini/antigravity/brain/7fc8c34a-7518-47cf-8fb9-7d7f7b0753e6/ai_life_dashboard_preview_1775059045739.png" alt="User Dashboard Preview" className="rounded-3xl shadow-2xl border border-white/10" />
                <div className="absolute -bottom-8 -right-8 bg-card border border-border/50 p-6 rounded-2xl shadow-xl animate-bounce-slow">
                   <p className="text-xs font-black uppercase tracking-widest text-blue-600 mb-1">User Status</p>
                   <p className="font-bold text-lg">Productivity: 94%</p>
                </div>
             </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
             <div className="relative group hover:scale-[1.02] transition-transform duration-700">
                <div className="absolute inset-0 bg-red-600/20 blur-[100px] -z-10 group-hover:bg-red-600/30 transition-colors"></div>
                <div className="p-8 bg-card rounded-3xl border border-border/50 shadow-2xl">
                   <div className="flex justify-between items-center mb-8 border-b border-border/50 pb-4">
                      <h5 className="font-black text-lg uppercase tracking-widest flex items-center text-red-500"><ShieldCheck className="mr-2" size={20}/> Admin Database Preview</h5>
                      <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
                   </div>
                   <div className="space-y-4 opacity-80">
                      <div className="h-4 w-full bg-secondary rounded-full"></div>
                      <div className="h-4 w-[80%] bg-secondary rounded-full"></div>
                      <div className="h-4 w-[90%] bg-secondary rounded-full"></div>
                      <div className="h-4 w-[60%] bg-secondary rounded-full"></div>
                   </div>
                </div>
                <div className="absolute -top-8 -left-8 bg-card border border-border/50 p-6 rounded-2xl shadow-xl">
                   <p className="text-xs font-black uppercase tracking-widest text-red-600 mb-1">System Load</p>
                   <p className="font-bold text-lg">Active Connections: 1.2k</p>
                </div>
             </div>
             <div>
                <h3 className="text-4xl font-black tracking-tight mb-8">Elevated Admin Governance</h3>
                <p className="text-muted-foreground font-medium mb-12 text-lg leading-relaxed">Admins manage the core infrastructure with 100% transparency. Approve new registrants, resolve encrypted support tickets, and analyze global telemetry averages.</p>
                <div className="grid grid-cols-2 gap-8">
                   <div>
                      <h4 className="font-bold border-b border-primary/20 pb-2 mb-4 text-primary uppercase text-xs tracking-widest">Account Control</h4>
                      <p className="text-sm text-muted-foreground font-medium">Activate/Deactivate endpoints instantly. Approve pending registrations.</p>
                   </div>
                   <div>
                      <h4 className="font-bold border-b border-red-500/20 pb-2 mb-4 text-red-500 uppercase text-xs tracking-widest">Global Analytics</h4>
                      <p className="text-sm text-muted-foreground font-medium">Monitor system-wide stress indices and productivity spikes.</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* System FAQ */}
      <section id="faq" className="py-32 px-8 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-600/[0.02] -z-10"></div>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
             <h2 className="text-5xl font-black tracking-tighter">Neural Protocol FAQ</h2>
             <p className="text-muted-foreground mt-4 font-bold uppercase tracking-widest text-[11px] text-blue-600">Standard Operating Procedures</p>
          </div>
          <div className="space-y-4">
             {[
               { q: "Is the AI assistant multilingual?", a: "Affirmative. SmartLife AI detects your local dialect automatically. We support over 40 languages including Spanish, French, German, and Hindi with high-fidelity contextual understanding." },
               { q: "How are tasks dynamically scheduled?", a: "Tasks are weighted by priority and estimated mental load. If a task is missed, the ML engine recalculates your entire week, moving lower-priority items into 'Passive Slots' and protecting your 'Golden Flow' hours." },
               { q: "What happens during a stress intervention?", a: "When biometric load exceeds 85%, the UI locks productivity features. You are prompted into a Sympathetic Reset mode where you must complete a guided breathing session to unlock the system." },
               { q: "How can I report a bug or suggest a feature?", a: "Users can submit encrypted reports from their Settings dashboard. These are routed directly to the System Admin's Issue Triage panel for rapid resolution." }
             ].map((item, i) => (
                <div key={i} className="group bg-card border border-border/50 p-8 rounded-[2rem] hover:shadow-2xl hover:border-blue-500/20 transition-all cursor-pointer">
                   <h4 className="text-xl font-black tracking-tight group-hover:text-blue-500 transition-colors mb-3">{item.q}</h4>
                   <p className="text-muted-foreground font-medium leading-relaxed tracking-wide opacity-80">{item.a}</p>
                </div>
             ))}
          </div>
        </div>
      </section>

      {/* Sync Module & QR */}
      <section id="sync" className="py-32 px-8 border-t border-border/20">
        <div className="max-w-7xl mx-auto rounded-[3.5rem] bg-gradient-to-br from-blue-600 to-indigo-700 p-16 relative overflow-hidden shadow-[0_50px_100px_-20px_rgba(37,99,235,0.4)]">
           <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
           <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>
           
           <div className="flex flex-col lg:flex-row items-center justify-between relative z-10 gap-16 text-white text-center lg:text-left">
              <div className="lg:w-1/2">
                 <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-black tracking-widest uppercase mb-8 border border-white/20">
                    <Smartphone size={16} />
                    <span>Neural Mobile Sync</span>
                 </div>
                 <h2 className="text-5xl md:text-7xl font-black leading-[1] tracking-tighter mb-8">
                    Your Life, <br/> Everywhere.
                 </h2>
                 <p className="text-lg font-bold text-white/80 leading-relaxed max-w-md mx-auto lg:mx-0">
                    Seamlessly authenticate your session onto your mobile device. Scan and sync in milliseconds. No passwords, just neural frequency matching.
                 </p>
                 <div className="mt-12 flex flex-wrap gap-4 justify-center lg:justify-start">
                    <div className="bg-white/10 border border-white/20 p-4 rounded-2xl backdrop-blur-md w-32 h-32 flex flex-col items-center justify-center">
                       <Zap size={32} className="mb-2" />
                       <span className="text-[10px] font-black uppercase">Instant</span>
                    </div>
                    <div className="bg-white/10 border border-white/20 p-4 rounded-2xl backdrop-blur-md w-32 h-32 flex flex-col items-center justify-center">
                       <ShieldCheck size={32} className="mb-2" />
                       <span className="text-[10px] font-black uppercase">Secure</span>
                    </div>
                 </div>
              </div>

              <div className="lg:w-1/2 flex justify-center">
                 <div className="p-10 bg-white rounded-[3rem] shadow-[-20px_40px_80px_rgba(0,0,0,0.3)] relative group hover:rotate-2 transition-transform duration-500">
                    <div className="absolute -top-5 -right-5 bg-emerald-500 text-white font-black px-4 py-1.5 rounded-full text-xs shadow-lg animate-bounce">READY TO SCAN</div>
                    {currentUrl ? (
                       <img 
                         src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(currentUrl)}`} 
                         alt="Authentication Token" 
                         className="w-[250px] h-[250px] rounded-2xl group-hover:scale-105 transition-transform"
                       />
                    ) : (
                       <div className="w-[250px] h-[250px] bg-secondary animate-pulse rounded-2xl"></div>
                    )}
                    <div className="mt-8 flex items-center justify-center space-x-3 text-blue-600">
                       <Activity size={20} className="animate-pulse" />
                       <span className="text-[11px] font-black tracking-[0.3em] uppercase">Auth Sync Protocol Active</span>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-32 px-8 text-center bg-background border-t border-border/20">
         <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-10">Stop Living by Default. <br className="md:hidden"/> Design Your Day.</h2>
         <Link to="/auth?mode=register" className="px-12 py-6 bg-foreground text-background font-black rounded-2xl hover:bg-foreground/90 transition-all text-xl uppercase tracking-widest shadow-2xl hover:scale-105 inline-flex items-center group">
            Start Orchestrating <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" />
         </Link>
      </section>

      {/* Footer */}
      <footer className="bg-secondary/20 py-20 border-t border-border/20 px-8">
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center space-x-3">
               <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white"><Brain size={18} /></div>
               <span className="text-xl font-black tracking-tighter">SmartLife AI</span>
            </div>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest opacity-60">© 2026 Neural Analytics Core. All Rights Reserved.</p>
            <div className="flex space-x-6 text-muted-foreground font-black uppercase text-[10px] tracking-widest">
               <a href="#" className="hover:text-primary transition-colors">Privacy</a>
               <a href="#" className="hover:text-primary transition-colors">Neural Security</a>
               <a href="#" className="hover:text-primary transition-colors">Terms</a>
            </div>
         </div>
      </footer>
    </div>
  );
}
