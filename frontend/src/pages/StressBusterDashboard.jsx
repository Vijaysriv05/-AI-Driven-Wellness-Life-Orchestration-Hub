import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Wind, Coffee, Zap, MessageSquare, Music, BookOpen, 
  Smile, RefreshCw, Activity, ArrowRight, Play, 
  Battery, Brain, Camera, Heart, HelpCircle, Dumbbell,
  Loader2, AlertCircle, Trophy, ListTodo, List
} from 'lucide-react';
import Webcam from 'react-webcam';
import { cn } from '../utils/cn';

const MODELS_URL = 'https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights/';
const FACE_API_LIB = 'https://cdn.jsdelivr.net/npm/face-api.js@0.22.2/dist/face-api.min.js';

export default function StressBusterDashboard() {
  const [activeTab, setActiveTab] = useState('mood'); // mood, qa, zen
  const [isScanning, setIsScanning] = useState(false);
  const [mood, setMood] = useState(null); // happy, sad, moderate, stressed
  const [qaTopic, setQaTopic] = useState(null);
  const [zenActivity, setZenActivity] = useState(null); // breathing, yoga
  const [timer, setTimer] = useState(0);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]); // Array of { question, selected, correct, isTrue }
  const [activeQuestions, setActiveQuestions] = useState([]);
  
  // Derived State (Data-Driven Logic)
  const isChallengeDone = userAnswers.length >= 5;
  const currentQuestion = userAnswers.length;
  const score = userAnswers.filter(ua => ua.isTrue).length * 10;
  
  // Neural Models State
  const [isModelsLoaded, setIsModelsLoaded] = useState(false);
  const [modelError, setModelError] = useState(null);

  const [currentSignal, setCurrentSignal] = useState(null); // Real-time feedback during scan
  const [biometrics, setBiometrics] = useState({ bpm: 72, focus: 88 });
  const webcamRef = useRef(null);

  // Load Models on Mount
  useEffect(() => {
    const loadFaceApi = async () => {
      try {
        if (!window.faceapi) {
          const script = document.createElement('script');
          script.src = FACE_API_LIB;
          script.async = true;
          script.onload = () => initModels();
          document.body.appendChild(script);
        } else {
          initModels();
        }
      } catch (err) {
        console.error("Failed to load face-api script", err);
        setModelError("Neural Engine Link Failed");
      }
    };

    const initModels = async () => {
      try {
        const { faceapi } = window;
        // Upgrading to SSD MobileNet V1 for high-precision
        await Promise.all([
          faceapi.nets.ssdMobilenetv1.loadFromUri(MODELS_URL),
          faceapi.nets.faceExpressionNet.loadFromUri(MODELS_URL)
        ]);
        setIsModelsLoaded(true);
      } catch (err) {
        console.error("Failed to load neural models", err);
        setModelError("Neural Core Weights Offline");
      }
    };

    loadFaceApi();
  }, []);

  // Expanded Neural Library
  const categories = {
    'Education': [
      { q: "What is the primary language used for Android development?", a: "Kotlin", options: ["Java", "Kotlin", "Swift", "C++"] },
      { q: "Which planet is known as the Red Planet?", a: "Mars", options: ["Earth", "Mars", "Venus", "Jupiter"] },
      { q: "Who is known as the 'Father of Computers'?", a: "Charles Babbage", options: ["Alan Turing", "Steve Jobs", "Charles Babbage", "Bill Gates"] },
      { q: "Which language is used for web styling?", a: "CSS", options: ["HTML", "CSS", "JS", "PHP"] },
      { q: "What is the hardest natural substance on Earth?", a: "Diamond", options: ["Gold", "Iron", "Diamond", "Quartz"] },
      { q: "Who discovered Penicillin?", a: "Alexander Fleming", options: ["Marie Curie", "Alexander Fleming", "Louis Pasteur"] },
      { q: "What is the capital of France?", a: "Paris", options: ["London", "Berlin", "Paris", "Rome"] },
      { q: "Which gas do plants absorb from the atmosphere?", a: "Carbon Dioxide", options: ["Oxygen", "Nitrogen", "Carbon Dioxide"] },
      { q: "What is 15 * 6?", a: "90", options: ["80", "90", "100", "70"] },
      { q: "Which is the smallest continent?", a: "Australia", options: ["Europe", "Australia", "Antarctica"] }
    ],
    'Current Trends': [
      { q: "What does AI stand for?", a: "Artificial Intelligence", options: ["Advanced Info", "Artificial Intelligence", "Automated Input"] },
      { q: "Which company created the ChatGPT AI?", a: "OpenAI", options: ["Google", "Microsoft", "OpenAI", "Meta"] },
      { q: "Which tech is used for decentralized digital currencies?", a: "Blockchain", options: ["Cloud", "Blockchain", "NFC", "AI"] },
      { q: "What is the main focus of Elon Musk's Neuralink?", a: "Brain-Machine Interface", options: ["Electric Cars", "Brain-Machine Interface", "Space Travel"] },
      { q: "What does 'VR' stand for?", a: "Virtual Reality", options: ["Virtual Reality", "Visual Response", "Variable Rate"] },
      { q: "Which social media platform focus on professional networking?", a: "LinkedIn", options: ["Instagram", "LinkedIn", "TikTok", "X"] },
      { q: "What is the 'Metaverse' primarily concerned with?", a: "Virtual Worlds", options: ["Space", "Virtual Worlds", "E-commerce"] },
      { q: "What is 5G?", a: "Mobile Network Speed", options: ["Processor Type", "Mobile Network Speed", "Battery Logic"] },
      { q: "Who is the CEO of Meta (formerly Facebook)?", a: "Mark Zuckerberg", options: ["Elon Musk", "Mark Zuckerberg", "Jeff Bezos"] },
      { q: "What is an NFT?", a: "Non-Fungible Token", options: ["New File Type", "Non-Fungible Token", "Network Flow Tool"] }
    ],
    'Sports': [
      { q: "How many players are on a soccer field for one team?", a: "11", options: ["9", "10", "11", "12"] },
      { q: "Who is known as the King of Cricket?", a: "Virat Kohli", options: ["Sachin Tendulkar", "MS Dhoni", "Virat Kohli", "Joe Root"] },
      { q: "Which team won the FIFA World Cup 2022?", a: "Argentina", options: ["France", "Brazil", "Argentina", "Germany"] },
      { q: "How many rings are in the Olympic symbol?", a: "5", options: ["4", "5", "6", "7"] },
      { q: "In which sport would you perform a 'Slam Dunk'?", a: "Basketball", options: ["Tennis", "Basketball", "Soccer", "Golf"] },
      { q: "Who has the most Olympic Gold medals?", a: "Michael Phelps", options: ["Usain Bolt", "Michael Phelps", "Simone Biles"] },
      { q: "Which country hosts the 'Tour de France'?", a: "France", options: ["Spain", "Italy", "France", "Belgium"] },
      { q: "What is the length of a Marathon?", a: "42.195 km", options: ["20 km", "42.195 km", "50 km"] },
      { q: "Which sport uses terms like 'love' and 'serve'?", a: "Tennis", options: ["Cricket", "Tennis", "Badminton"] },
      { q: "Who won the most Grand Slam titles in Men's Tennis (as of 2023)?", a: "Novak Djokovic", options: ["Rafael Nadal", "Roger Federer", "Novak Djokovic"] }
    ],
    'Faith & Spirituality': [
      { q: "What is the common symbol of peace?", a: "Dove", options: ["Lion", "Dove", "Eagle", "Swan"] },
      { q: "Which month is known for fasting in Islam?", a: "Ramadan", options: ["Shawal", "Ramadan", "Muharram"] },
      { q: "What is the holy book of Christianity?", a: "Bible", options: ["Torah", "Bible", "Quran", "Vedas"] },
      { q: "Who is known as the enlightened one in Buddhism?", a: "Gautama Buddha", options: ["Mahavira", "Gautama Buddha", "Ashoka"] },
      { q: "Which river is considered sacred in Hinduism?", a: "Ganges", options: ["Indus", "Ganges", "Yamuna"] },
      { q: "What is 'Karma' generally referred to?", a: "Cause & Effect", options: ["Luck", "Cause & Effect", "Wealth"] },
      { q: "Where is the Vatican City located?", a: "Rome", options: ["Paris", "Madrid", "Rome"] },
      { q: "What is Zen primarily associate with?", a: "Meditation", options: ["War", "Wealth", "Meditation"] },
      { q: "Which city is sacred to Jews, Christians, and Muslims?", a: "Jerusalem", options: ["Mecca", "Vatican City", "Jerusalem"] },
      { q: "What is the main message of 'Humanism'?", a: "Human agency & reason", options: ["Fate", "Human agency & reason", "Strict laws"] }
    ],
    'General Knowledge': [
      { q: "What is the largest ocean on Earth?", a: "Pacific", options: ["Atlantic", "Indian", "Pacific", "Arctic"] },
      { q: "Which country has the most population as of 2024?", a: "India", options: ["China", "India", "USA", "Indonesia"] },
      { q: "What is the tallest mountain above sea level?", a: "Mount Everest", options: ["K2", "Mount Everest", "Kilimanjaro"] },
      { q: "Who painted the Mona Lisa?", a: "Leonardo da Vinci", options: ["Van Gogh", "Leonardo da Vinci", "Picasso"] },
      { q: "What is the currency of Japan?", a: "Yen", options: ["Yuan", "Yen", "Won", "Dollar"] },
      { q: "Which is the longest river in the world?", a: "Nile", options: ["Amazon", "Nile", "Mississippi", "Yangtze"] },
      { q: "What is the largest desert in the world?", a: "Antarctica", options: ["Sahara", "Gobi", "Antarctica", "Arabian"] },
      { q: "Who wrote 'Romeo and Juliet'?", a: "William Shakespeare", options: ["Charles Dickens", "William Shakespeare", "Mark Twain"] },
      { q: "What is the smallest country in the world?", a: "Vatican City", options: ["Monaco", "Vatican City", "San Marino"] },
      { q: "Which animal is known as the King of the Jungle?", a: "Lion", options: ["Tiger", "Elephant", "Lion", "Gorilla"] }
    ]
  };

  const startChallenge = (topic) => {
    // Neural Shuffle Algorithm (Pick 5 unique random questions)
    const shuffled = [...categories[topic]].sort(() => Math.random() - 0.5);
    setActiveQuestions(shuffled.slice(0, 5));
    setQaTopic(topic);
    setUserAnswers([]);
  };

  // Suggestions Update
  const suggestions = {
    'happy': { msg: "High dopamine state confirmed. Excellent window for rapid learning & Trivia.", tab: 'qa', detail: 'General Knowledge' },
    'sad': { msg: "Detected cognitive fatigue. I recommend a perspective reset through Zen Wisdom.", tab: 'zen', detail: 'Music' },
    'stressed': { msg: "Elevated cortisol patterns. Immediate neural reset through 4-7-8 breathing suggested.", tab: 'zen', detail: 'breathing' },
    'angry': { msg: "Neural-Arousal Peak detected. Intense yoga session recommended to release systemic tension.", tab: 'zen', detail: 'yoga' },
    'moderate': { msg: "Baseline state stable. Would you like to optimize your cognitive speed with a quiz?", tab: 'qa', detail: 'Education' },
    'Face Not Found': { msg: "Neural link lost. Ensure full facial visibility and uniform lighting.", tab: 'mood', detail: 'mood' }
  };

  const handleMoodScan = async () => {
    if (!isModelsLoaded || !webcamRef.current) return;
    
    setIsScanning(true);
    setMood(null);
    setCurrentSignal(null);

    // Simulate biometric variance
    const bioInterval = setInterval(() => {
      setBiometrics({
        bpm: 70 + Math.floor(Math.random() * 15),
        focus: 85 + Math.floor(Math.random() * 10)
      });
    }, 800);

    try {
      const samples = [];
      const scanInterval = setInterval(async () => {
        if (webcamRef.current?.video) {
          // Using High-Precision SsdMobilenetv1 with aggressive minConfidence
          const detection = await window.faceapi.detectSingleFace(
            webcamRef.current.video, 
            new window.faceapi.SsdMobilenetv1Options({ minConfidence: 0.15 })
          ).withFaceExpressions();
          
          if (detection) {
            samples.push(detection.expressions);
            const top = Object.keys(detection.expressions).reduce((a, b) => detection.expressions[a] > detection.expressions[b] ? a : b);
            setCurrentSignal(top);
          } else {
            setCurrentSignal("Tracking...");
          }
        }
      }, 150);
      
      setTimeout(() => {
        clearInterval(scanInterval);
        clearInterval(bioInterval);
        processSamples(samples);
        setIsScanning(false);
        setCurrentSignal(null);
      }, 5000); 

    } catch (err) {
      console.error("Scan failed", err);
      setIsScanning(false);
      clearInterval(bioInterval);
    }
  };

  const processSamples = (samples) => {
    if (samples.length === 0) {
      setMood('Face Not Found');
      return;
    }

    // High Sensitivity Resolution Engine
    let maxHappy = 0, maxSad = 0, maxAngry = 0, maxStressed = 0, maxNeutral = 0;

    samples.forEach(s => {
      maxHappy = Math.max(maxHappy, s.happy || 0);
      maxSad = Math.max(maxSad, s.sad || 0);
      maxAngry = Math.max(maxAngry, s.angry || 0);
      maxNeutral = Math.max(maxNeutral, s.neutral || 0);
      // Combine multiple related stress expressions
      maxStressed = Math.max(maxStressed, (s.fearful || 0), (s.disgusted || 0), (s.surprised || 0));
    });

    // Weighted decision hierarchy
    if (maxHappy > 0.3) setMood('happy');
    else if (maxAngry > 0.3) setMood('angry');
    else if (maxStressed > 0.3) setMood('stressed');
    else if (maxSad > 0.25) setMood('sad');
    else setMood('moderate');
  };

  const startZen = (type) => {
    setZenActivity(type);
    setTimer(type === 'breathing' ? 120 : 300); // 2 mins or 5 mins
    setIsTimerActive(true);
  };

  useEffect(() => {
    let interval;
    if (isTimerActive && timer > 0) {
      interval = setInterval(() => setTimer(t => t - 1), 1000);
    } else if (timer === 0) {
      setIsTimerActive(false);
    }
    return () => clearInterval(interval);
  }, [isTimerActive, timer]);

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-700">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-foreground">Stress <span className="text-orange-500 italic">Buster</span></h2>
          <p className="text-muted-foreground mt-1 text-sm font-medium">Recharge your mind and find your balance.</p>
        </div>
        
        <div className="flex bg-white/50 backdrop-blur-md p-1.5 rounded-2xl border border-border shadow-sm">
          {['mood', 'qa', 'zen'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                activeTab === tab ? "bg-orange-600 text-white shadow-lg" : "text-slate-400 hover:text-slate-900"
              )}
            >
              {tab === 'mood' ? 'Mood Scan' : tab === 'qa' ? 'Challenge' : 'Recovery'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Panel: Primary Experience */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          
          {/* Mood Scanner Tab */}
          <AnimatePresence mode="wait">
            {activeTab === 'mood' && (
              <motion.div 
                key="mood"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-[3rem] p-10 border border-border shadow-full relative overflow-hidden"
              >
                <div className="flex flex-col items-center">
                  <div className="w-full flex justify-between items-center mb-8">
                    <h3 className="text-2xl font-black flex items-center gap-3">
                      <Camera className="text-orange-500" /> Real-Time Mood Analyst
                    </h3>
                    {!isModelsLoaded && !modelError && (
                      <div className="flex items-center gap-2 text-xs font-bold text-orange-600 animate-pulse">
                        <Loader2 className="animate-spin" size={14} /> Synchronizing Neural Models...
                      </div>
                    )}
                    {modelError && (
                      <div className="flex items-center gap-2 text-xs font-bold text-red-600">
                        <AlertCircle size={14} /> {modelError}
                      </div>
                    )}
                  </div>
                  
                  <div className="relative w-full max-w-md aspect-video rounded-[2rem] overflow-hidden bg-slate-900 shadow-2xl border-4 border-white/10 group">
                    {isScanning && (
                      <div className="absolute inset-0 z-10">
                        <div className="w-full h-1 bg-orange-500 absolute animate-[scan_2s_infinite]" />
                        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] flex flex-col items-center justify-center gap-6">
                          
                          {/* Biometric Matrix */}
                          <div className="flex gap-4">
                            <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10 flex items-center gap-3">
                              <Heart className="text-red-500 animate-pulse" size={16} />
                              <div className="flex flex-col">
                                <span className="text-[8px] font-black uppercase text-white/40 leading-none">Neural BPM</span>
                                <span className="text-white font-black tabular-nums">{biometrics.bpm}</span>
                              </div>
                            </div>
                            <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10 flex items-center gap-3">
                              <Brain className="text-blue-500" size={16} />
                              <div className="flex flex-col">
                                <span className="text-[8px] font-black uppercase text-white/40 leading-none">Focus Depth</span>
                                <span className="text-white font-black tabular-nums">{biometrics.focus}%</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-col items-center gap-2">
                             <div className="text-white font-black uppercase tracking-[0.3em] text-[10px] animate-pulse">Synchronizing Neural Core...</div>
                            {currentSignal && (
                              <motion.div 
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="bg-orange-600 px-6 py-1.5 rounded-full shadow-lg shadow-orange-600/40 border border-white/20"
                              >
                                <span className="text-white font-black text-[10px] uppercase tracking-widest italic">Signal: {currentSignal}</span>
                              </motion.div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                    <Webcam 
                      ref={webcamRef}
                      screenshotFormat="image/jpeg"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {!mood && !isScanning && (
                    <button 
                      disabled={!isModelsLoaded}
                      onClick={handleMoodScan}
                      className="mt-10 px-10 py-5 bg-orange-600 text-white rounded-3xl font-black text-sm uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-orange-600/20 disabled:opacity-50 disabled:grayscale"
                    >
                      {isModelsLoaded ? "Initiate High-Precision Scan" : "Calibrating Neural Hub..."}
                    </button>
                  )}

                  {mood && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="mt-10 p-10 bg-slate-900 border-4 border-orange-500/20 rounded-[3rem] w-full text-center relative overflow-hidden"
                    >
                      <div className="relative z-10">
                        <p className="text-[10px] font-black uppercase text-orange-500 mb-2 tracking-[0.2em]">Validated Diagnostic Result</p>
                        <h4 className="text-5xl font-black text-white capitalize mb-4 tracking-tighter">{mood} Detected</h4>
                        <p className="text-sm font-medium text-slate-400 mb-10 max-w-sm mx-auto leading-relaxed">{suggestions[mood].msg}</p>
                        <div className="flex flex-wrap justify-center gap-4">
                          <button 
                            onClick={() => { setActiveTab(suggestions[mood].tab); }}
                            className="px-10 py-5 bg-orange-600 text-white rounded-[1.5rem] font-black text-xs uppercase tracking-widest hover:bg-orange-700 transition-all shadow-xl shadow-orange-600/30"
                          >
                            Optimize Current State →
                          </button>
                          <button 
                            onClick={() => setMood(null)}
                            className="px-10 py-5 bg-white/5 text-white rounded-[1.5rem] font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all border border-white/10"
                          >
                            Re-Scan Neural Mesh
                          </button>
                        </div>
                      </div>
                      <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl -mr-16 -mt-16" />
                    </motion.div>
                  )}
                </div>

                {/* Background Decor */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl -mr-32 -mt-32" />
              </motion.div>
            )}

            {/* Q&A Tab */}
            {activeTab === 'qa' && (
              <motion.div 
                key="qa"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-[3rem] p-10 border border-border shadow-full min-h-[500px] overflow-hidden relative"
              >
                {!qaTopic ? (
                  <div className="h-full flex flex-col items-center justify-center">
                    <h3 className="text-4xl font-black mb-10 tracking-tighter">Neuro-Cognitive <span className="text-orange-500 italic">Vault</span></h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                      {Object.keys(categories).map(cat => (
                        <button 
                          key={cat}
                          onClick={() => startChallenge(cat)}
                          className="p-6 bg-slate-50 rounded-[2rem] border-2 border-transparent hover:border-orange-500/30 hover:bg-orange-50 transition-all text-left group"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-black text-slate-900 group-hover:text-orange-600 transition-colors uppercase tracking-widest text-xs">{cat}</span>
                            <div className="p-2 bg-white rounded-xl group-hover:bg-orange-500 group-hover:text-white transition-all">
                              <ArrowRight size={18} />
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : isChallengeDone ? (
                  <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex flex-col items-center justify-center h-full text-center space-y-8"
                  >
                    <div className="p-8 bg-yellow-500/10 rounded-full text-yellow-500">
                      <Trophy size={64} className="animate-bounce" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.3em] mb-2 font-black italic">Assessment Verified</p>
                      <h3 className="text-5xl font-black text-slate-900 leading-none">Scored {score} Pts</h3>
                      <p className="text-sm font-medium text-slate-500 mt-4 italic">
                        {score >= 50 ? "Exceptional Neural Clarity! Your cognitive focus is at peak levels." : 
                         score >= 30 ? "Optimal performance. You're maintaining steady mental momentum." :
                         "Session concluded. Great effort on maintaining neural synchronization."}
                      </p>
                    </div>
                    <div className="w-full max-w-2xl bg-slate-50 border border-slate-200 rounded-[2rem] p-8 mt-4 overflow-hidden">
                      <h4 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2 italic">
                        <ListTodo size={14} /> Mission Debrief: Logic Analysis
                      </h4>
                      <div className="space-y-4 max-h-[300px] overflow-y-auto pr-4 scrollbar-hide">
                        {userAnswers.map((ua, i) => (
                          <div key={i} className={cn(
                            "p-5 rounded-2xl border-l-8 transition-all",
                            ua.isTrue ? "bg-emerald-50 border-emerald-500" : "bg-red-50 border-red-500"
                          )}>
                            <div className="flex justify-between items-start mb-2">
                              <p className="text-[10px] font-black uppercase tracking-widest opacity-40">Phase {i + 1}</p>
                              {ua.isTrue ? (
                                <span className="text-[10px] font-black text-emerald-600 uppercase italic">Validated Correct</span>
                              ) : (
                                <span className="text-[10px] font-black text-red-600 uppercase italic">Neural Miss</span>
                              )}
                            </div>
                            <h5 className="font-bold text-sm text-slate-900 mb-2 leading-tight">{ua.question}</h5>
                            <div className="flex flex-col gap-1">
                               <p className="text-xs font-medium">Your Choice: <span className={cn("font-black", ua.isTrue ? "text-emerald-600" : "text-red-600")}>{ua.selected}</span></p>
                               {!ua.isTrue && <p className="text-xs font-medium">Neural Correct: <span className="font-black text-emerald-600">{ua.correct}</span></p>}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <button 
                        onClick={() => startChallenge(qaTopic)}
                        className="px-8 py-4 bg-orange-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-orange-600/20 hover:scale-105 transition-all"
                      >
                        Re-Roll Questions
                      </button>
                      <button 
                        onClick={() => setQaTopic(null)}
                        className="px-8 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-200 transition-all border border-slate-200"
                      >
                        Exit to Hub
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <div className="space-y-10">
                    {!isChallengeDone && activeQuestions[currentQuestion] && (
                      <div className="space-y-10 animate-in fade-in duration-500">
                        <div className="space-y-6">
                      <div className="inline-block px-4 py-1.5 bg-orange-500/10 text-orange-600 rounded-full text-[10px] font-black uppercase tracking-widest">
                        PHASE {currentQuestion + 1} / 5
                      </div>
                      <h4 className="text-4xl font-black leading-tight tracking-tighter text-slate-900">{activeQuestions[currentQuestion]?.q}</h4>
                    </div>

                    <div className="grid gap-4">
                      {console.log('Rendering Question:', currentQuestion, 'Total Answers:', userAnswers.length)}
                      {activeQuestions[currentQuestion]?.options?.map(opt => (
                        <button 
                          key={opt}
                          onClick={() => {
                            const question = activeQuestions[currentQuestion];
                            if (!question) return;

                            const isCorrect = opt === question.a;
                            
                            // Atomic Update: Record Answer
                            const answerData = {
                                question: question.q,
                                selected: opt,
                                correct: question.a,
                                isTrue: isCorrect
                            };

                            setUserAnswers(prev => [...prev, answerData]);
                          }}
                          className="w-full p-6 bg-slate-50 rounded-[2rem] border-2 border-transparent hover:border-orange-500 hover:bg-orange-50 font-black transition-all text-left flex justify-between items-center group"
                        >
                          <span className="text-slate-700 group-hover:text-orange-600 transition-colors">{opt}</span>
                          <div className="w-6 h-6 rounded-full border-2 border-slate-200 group-hover:border-orange-500 group-hover:bg-orange-500/10 transition-all" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
                
                {/* Decorative Elements */}
                <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-orange-500/5 rounded-full blur-3xl" />
              </motion.div>
            )}

            {/* Recovery Tab (Zen) */}
            {activeTab === 'zen' && (
              <motion.div 
                key="zen"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-[3rem] p-10 border border-border shadow-full"
              >
                {!zenActivity ? (
                  <div className="flex flex-col items-center gap-8">
                    <h3 className="text-2xl font-black">Recovery Hub</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
                      <button onClick={() => startZen('breathing')} className="p-10 bg-teal-50 rounded-[2.5rem] border-2 border-transparent hover:border-teal-500/30 transition-all group text-center">
                        <div className="p-4 bg-teal-500 text-white rounded-full w-fit mx-auto mb-6 group-hover:scale-110 transition-transform"><Wind size={32} /></div>
                        <span className="font-black text-xl text-teal-900">4-7-8 Breathing</span>
                      </button>
                      <button onClick={() => startZen('yoga')} className="p-10 bg-indigo-50 rounded-[2.5rem] border-2 border-transparent hover:border-indigo-500/30 transition-all group text-center">
                        <div className="p-4 bg-indigo-500 text-white rounded-full w-fit mx-auto mb-6 group-hover:scale-110 transition-transform"><Dumbbell size={32} /></div>
                        <span className="font-black text-xl text-indigo-900">Yoga Stretching</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-10">
                    <button onClick={() => setZenActivity(null)} className="self-start text-xs font-black text-slate-400 hover:text-orange-500 transition-colors">← End Session</button>
                    
                    {zenActivity === 'breathing' && (
                      <div className="flex flex-col items-center gap-12">
                        <motion.div 
                          animate={{ scale: [1, 1.4, 1] }}
                          transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
                          className="w-48 h-48 bg-teal-500 rounded-full shadow-[0_0_80px_rgba(20,184,166,0.3)] flex items-center justify-center"
                        >
                          <p className="text-white font-black text-xl uppercase tracking-widest">Breathe</p>
                        </motion.div>
                        <div className="text-center">
                          <p className="text-3xl font-black tabular-nums">{Math.floor(timer / 60)}:{String(timer % 60).padStart(2, '0')}</p>
                          <p className="text-xs font-black uppercase text-teal-600 tracking-[0.3em] mt-2 italic">Follow the rhythm</p>
                        </div>
                      </div>
                    )}

                    {zenActivity === 'yoga' && (
                      <div className="flex flex-col items-center gap-12">
                        <div className="p-10 bg-indigo-100 rounded-[3rem] border border-indigo-200">
                           <Activity className="text-indigo-600 w-32 h-32 animate-pulse" />
                        </div>
                        <div className="text-center">
                          <h4 className="text-2xl font-black text-indigo-900 mb-2">Cat-Cow Stretch</h4>
                          <p className="text-3xl font-black tabular-nums">{Math.floor(timer / 60)}:{String(timer % 60).padStart(2, '0')}</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Panel: Daily Wisdom */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden group">
            <div className="relative z-10">
              <h4 className="text-xs font-black uppercase tracking-widest text-primary/60 mb-4 flex items-center gap-2">
                <Brain size={14} /> AI Recommendation
              </h4>
              <p className="text-lg font-bold leading-snug group-hover:translate-y-[-2px] transition-transform">
                Based on your daily routine as a {JSON.parse(localStorage.getItem('user'))?.occupation || 'User'}, simple breathing exercises are best for your lunch window.
              </p>
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16" />
          </div>

          <div className="bg-white rounded-[2.5rem] p-8 border border-border shadow-soft">
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 font-black italic">Daily Quote</h4>
            <p className="text-xl font-black italic tracking-tight leading-tight">
              "The time to relax is when you don't have time for it." 
            </p>
            <span className="block mt-4 text-[10px] font-black uppercase text-slate-300">— Sydney J. Harris</span>
          </div>

          <div className="p-8 bg-orange-50 border border-orange-200 rounded-[2.5rem] flex items-center justify-between group cursor-pointer hover:bg-orange-100 transition-colors">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white rounded-2xl text-orange-600 shadow-sm"><Music size={20} /></div>
              <span className="font-black text-xs uppercase tracking-widest text-orange-900">Relaxing Beats</span>
            </div>
            <Play size={16} className="text-orange-600" />
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes scan {
          0% { top: 0%; }
          100% { top: 100%; }
        }
      `}</style>
    </div>
  );
}

// Add these to tailwind or globals.css if not there:
// @keyframes pulse {
//   0%, 100% { transform: scale(1); opacity: 1; }
//   50% { transform: scale(1.1); opacity: 0.8; }
// }
