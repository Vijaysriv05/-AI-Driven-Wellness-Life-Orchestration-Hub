import { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  Brain, Timer, Zap, Trophy, Target, RefreshCw, 
  Play, Pause, ChevronRight, Activity, Heart, 
  Dumbbell, Wind, CircleCheck, Info, RotateCcw,
  User, Cpu, Sparkles, LayoutGrid, MousePointer2,
  Hash, ArrowRight, Layers, Gauge, AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../utils/cn';

// --- GAME LOGIC UTILS ---

const generateSudoku = (difficulty = 'easy') => {
  const boards = {
    easy: [
      [5, 3, null, null, 7, null, null, null, null],
      [6, null, null, 1, 9, 5, null, null, null],
      [null, 9, 8, null, null, null, null, 6, null],
      [8, null, null, null, 6, null, null, null, 3],
      [4, null, null, 8, null, 3, null, null, 1],
      [7, null, null, null, 2, null, null, null, 6],
      [null, 6, null, null, null, null, 2, 8, null],
      [null, null, null, 4, 1, 9, null, null, 5],
      [null, null, null, null, 8, null, null, 7, 9]
    ]
  };
  return JSON.parse(JSON.stringify(boards.easy));
};

const checkSudoku = (board) => {
  const isValid = (arr) => {
    const nums = arr.filter(n => n !== null);
    return new Set(nums).size === nums.length;
  };
  for (let i = 0; i < 9; i++) {
    if (!isValid(board[i])) return false;
    if (!isValid(board.map(row => row[i]))) return false;
  }
  return true;
};

// --- CORE DASHBOARD ---

export default function GamificationDashboard() {
  const [activeTab, setActiveTab] = useState('games'); 
  const [activeGame, setActiveGame] = useState(null); // null means show library
  const [stats, setStats] = useState({ focusScore: 88, streak: 5, sessions: 12, stress: 20 });

  // AI Recommendation Logic
  const recommendation = useMemo(() => {
    if (stats.stress > 60) return { id: 'breath', label: 'Breathing Sync', reason: 'Stress is High', icon: Wind, color: 'text-teal-500' };
    if (stats.focusScore < 70) return { id: 'reaction', label: 'Reaction Speed', reason: 'Focus is Low', icon: Zap, color: 'text-amber-500' };
    return { id: 'math', label: 'Mental Math', reason: 'High Processing Power', icon: Hash, color: 'text-indigo-600' };
  }, [stats]);

  const GAMES = [
    { id: 'sudoku', label: 'Neural Sudoku', icon: Brain, color: 'text-indigo-600', description: 'Logic & Patterns' },
    { id: 'xo', label: 'Logic Duel', icon: Activity, color: 'text-rose-500', description: 'Strategy' },
    { id: 'matrix', label: 'Memory Matrix', icon: Layers, color: 'text-blue-500', description: 'Visual Memory' },
    { id: 'reaction', label: 'Reaction Test', icon: Zap, color: 'text-amber-500', description: 'Speed & Reflex' },
    { id: 'flip', label: 'Tile Match', icon: LayoutGrid, color: 'text-emerald-500', description: 'Focus & Memory' },
    { id: 'math', label: 'Math Sprint', icon: Hash, color: 'text-indigo-500', description: 'Processing' },
    { id: 'pattern', label: 'Sequence Game', icon: RefreshCw, color: 'text-violet-500', description: 'Logic Flow' },
    { id: 'target', label: 'Focus Target', icon: Target, color: 'text-rose-600', description: 'Attention' },
    { id: 'breath', label: 'Breathing Sync', icon: Wind, color: 'text-teal-500', description: 'Calm & Reset' },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8 space-y-8 animate-in fade-in duration-700 pb-20">
      
      {/* Dynamic Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
           <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 bg-indigo-600 rounded-2xl shadow-xl shadow-indigo-200">
                <Brain className="text-white" size={24} />
              </div>
              <h1 className="text-3xl font-black tracking-tighter text-slate-900 uppercase italic">Cognitive <span className="text-indigo-600">Evolution</span></h1>
           </div>
           <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2">
             <Sparkles size={14} className="text-amber-500" /> Neural Performance Matrix Active
           </p>
        </div>

        <div className="flex gap-2 p-1.5 bg-white rounded-2xl border border-slate-200 shadow-sm transition-all overflow-x-auto w-full md:w-auto">
          {[
            { id: 'games', label: 'Cognitive Lab', icon: LayoutGrid },
            { id: 'focus', label: 'Deep Focus', icon: Timer },
            { id: 'yoga', label: 'Presence Hub', icon: Wind }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-all whitespace-nowrap",
                activeTab === tab.id ? "bg-slate-900 text-white shadow-xl shadow-slate-200" : "text-slate-400 hover:text-slate-900"
              )}
            >
              <tab.icon size={16} /> {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Main Interface */}
        <div className="lg:col-span-8 space-y-8">
           <AnimatePresence mode="wait">
              {activeTab === 'games' && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                  className="space-y-8"
                >
                   {/* AI Recommendation Banner */}
                   {!activeGame && (
                     <motion.div 
                       initial={{ scale: 0.95 }} animate={{ scale: 1 }}
                       className="bg-indigo-50 border border-indigo-100 rounded-[2.5rem] p-8 flex flex-col md:flex-row items-center gap-6 relative overflow-hidden"
                     >
                        <div className="absolute right-0 top-0 opacity-10 -rotate-12 translate-x-4">
                           <Brain size={180} />
                        </div>
                        <div className="p-4 bg-white rounded-3xl shadow-xl shadow-indigo-100 relative z-10">
                           <Sparkles className="text-indigo-600" size={32} />
                        </div>
                        <div className="flex-1 text-center md:text-left relative z-10">
                           <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                              <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400">AI Intelligence Core</span>
                              <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                           </div>
                           <h3 className="text-xl font-black text-slate-900 uppercase italic tracking-tight">Recommended: {recommendation.label}</h3>
                           <p className="text-slate-500 text-xs font-medium">Evolution Logic: <span className="text-indigo-600 font-bold">{recommendation.reason}</span>. Calibrating neural pathways for optimal synchronization.</p>
                        </div>
                        <button 
                          onClick={() => setActiveGame(recommendation.id)}
                          className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl shadow-indigo-200 hover:scale-105 transition-all flex items-center gap-2 group"
                        >
                          Initiate <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                     </motion.div>
                   )}

                   {/* Game Interface */}
                   {activeGame ? (
                     <div className="bg-white p-8 rounded-[3rem] border border-slate-200 shadow-full min-h-[600px] flex flex-col relative overflow-hidden">
                        <button 
                          onClick={() => setActiveGame(null)}
                          className="absolute top-8 left-8 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-all z-50 group"
                        >
                          <RotateCcw size={14} className="group-hover:rotate-180 transition-all duration-500" /> Return to Lab
                        </button>

                        <div className="flex-1 flex items-center justify-center pt-8">
                           {activeGame === 'sudoku' && <SudokuGame />}
                           {activeGame === 'xo' && <TicTacToeGame />}
                           {activeGame === 'matrix' && <MemoryMatrixGame />}
                           {activeGame === 'reaction' && <ReactionSpeedGame />}
                           {activeGame === 'flip' && <MemoryFlipGame />}
                           {activeGame === 'math' && <MathSprintGame />}
                           {activeGame === 'pattern' && <PatternSequenceGame />}
                           {activeGame === 'target' && <FocusTargetGame />}
                           {activeGame === 'breath' && <YogaZenHub inGame={true} />}
                        </div>
                     </div>
                   ) : (
                     <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pb-10">
                        {GAMES.map(game => (
                          <button 
                            key={game.id}
                            onClick={() => setActiveGame(game.id)}
                            className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-soft hover:shadow-xl hover:border-indigo-100 hover:-translate-y-1 transition-all flex flex-col items-center text-center gap-4 group"
                          >
                             <div className={cn("p-4 rounded-2xl group-hover:bg-white transition-all", game.color.replace('text', 'bg').split('-')[0] + '-' + game.color.split('-')[1] + '-50')}>
                                <game.icon className={cn("transition-transform group-hover:scale-125 duration-300 drop-shadow-[0_0_8px_rgba(0,0,0,0.1)]", game.color)} size={32} />
                             </div>
                             <div>
                                <h4 className="text-[11px] font-black uppercase tracking-widest text-slate-900">{game.label}</h4>
                                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter mt-1">{game.description}</p>
                             </div>
                          </button>
                        ))}
                     </div>
                   )}
                </motion.div>
              )}

              {activeTab === 'focus' && (
                 <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full"><PomodoroTimer /></motion.div>
              )}

              {activeTab === 'yoga' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}><YogaZenHub /></motion.div>
              )}
           </AnimatePresence>
        </div>

        {/* Predictive Sidebar */}
        <div className="lg:col-span-4 space-y-6">
           <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-soft">
              <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 mb-6 italic flex items-center gap-2">
                <Trophy size={18} className="text-amber-500" /> Pulse Stats
              </h3>
              <div className="space-y-6">
                 <StatBar label="Neural Speed" value={stats.focusScore} color="bg-indigo-600" />
                 <StatBar label="Logic Consistency" value={72} color="bg-emerald-500" />
                 <StatBar label="Stress Resilience" value={45} color="bg-rose-500" />
              </div>
           </div>

           <div className="bg-[#0B1221] p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group border border-white/5">
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-2 w-2 rounded-full bg-indigo-500 animate-pulse" />
                   <p className="text-[10px] font-black uppercase tracking-widest text-white/40 italic">Daily Quest</p>
                </div>
                <h4 className="text-xl font-black text-white italic leading-tight">Complete <span className="text-indigo-400 border-b-2 border-indigo-500 shadow-[0_4px_12px_rgba(99,102,241,0.3)]">3 focus cycles</span> to unlock elite predictive depth.</h4>
                <div className="mt-8 flex items-center gap-4">
                   <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div className="w-[66%] h-full bg-indigo-500 shadow-[0_0_12px_rgba(99,102,241,0.5)]" />
                   </div>
                   <span className="text-xs font-black text-white/50 whitespace-nowrap">2 / 3</span>
                </div>
              </div>
              <Activity className="absolute -right-4 -bottom-4 text-white/5 group-hover:scale-150 transition-transform duration-700" size={120} />
           </div>
        </div>
      </div>
    </div>
  );
}

// --- NEW COGNITIVE GAMES ---

function MemoryMatrixGame() {
  const [level, setLevel] = useState(1);
  const [grid, setGrid] = useState(3); // 3x3 initially
  const [targetCells, setTargetCells] = useState([]);
  const [userSelection, setUserSelection] = useState([]);
  const [gameState, setGameState] = useState('start'); // start, show, playing, result

  const startNewLevel = useCallback(() => {
    setGameState('show');
    setUserSelection([]);
    const cellCount = level + 2;
    const newTargets = [];
    while (newTargets.length < cellCount) {
      const idx = Math.floor(Math.random() * (grid * grid));
      if (!newTargets.includes(idx)) newTargets.push(idx);
    }
    setTargetCells(newTargets);
    setTimeout(() => setGameState('playing'), 1500);
  }, [level, grid]);

  const handleCellClick = (idx) => {
    if (gameState !== 'playing' || userSelection.includes(idx)) return;
    const newSelection = [...userSelection, idx];
    setUserSelection(newSelection);
    
    if (!targetCells.includes(idx)) {
      setGameState('result');
      return;
    }

    if (newSelection.length === targetCells.length) {
      setLevel(l => l + 1);
      if ((level + 1) % 3 === 0) setGrid(g => Math.min(g + 1, 6));
      startNewLevel();
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 py-4">
       <div className="text-center">
          <h3 className="text-2xl font-black text-slate-900 uppercase">Memory Matrix</h3>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mt-1">Level {level}</p>
       </div>

       <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${grid}, 1fr)` }}>
          {Array.from({ length: grid * grid }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => handleCellClick(idx)}
              className={cn(
                "w-12 h-12 md:w-16 md:h-16 rounded-xl transition-all duration-300",
                gameState === 'show' && targetCells.includes(idx) ? "bg-indigo-600 scale-105" : 
                gameState === 'playing' && userSelection.includes(idx) ? "bg-indigo-500" :
                "bg-slate-100 hover:bg-slate-200"
              )}
            />
          ))}
       </div>

       {gameState === 'start' && <button onClick={startNewLevel} className="px-10 py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase text-xs tracking-widest">Connect Neural Path</button>}
       {gameState === 'result' && (
         <div className="text-center animate-in zoom-in duration-300">
            <p className="text-rose-500 font-black uppercase tracking-widest text-xs mb-4">Neural Feedback Error</p>
            <button onClick={() => { setLevel(1); setGrid(3); setGameState('start'); }} className="px-10 py-4 bg-slate-900 text-white rounded-2xl font-black uppercase text-xs tracking-widest">Re-Calibrate</button>
         </div>
       )}
    </div>
  );
}

function ReactionSpeedGame() {
  const [state, setState] = useState('idle'); // idle, waiting, click, result
  const [startTime, setStartTime] = useState(0);
  const [reactionTime, setReactionTime] = useState(null);

  const startTest = () => {
    setState('waiting');
    const delay = Math.random() * 3000 + 2000;
    setTimeout(() => {
      setState('click');
      setStartTime(Date.now());
    }, delay);
  };

  const handleClick = () => {
    if (state === 'idle' || state === 'result') {
      startTest();
    } else if (state === 'waiting') {
      setState('idle');
      alert("Too fast! Accuracy sync failed.");
    } else if (state === 'click') {
      setReactionTime(Date.now() - startTime);
      setState('result');
    }
  };

  return (
    <div className="w-full max-w-lg h-full flex items-center justify-center cursor-pointer select-none" onClick={handleClick}>
       <div className={cn(
         "w-full h-[400px] rounded-[3rem] shadow-2xl flex flex-col items-center justify-center transition-all duration-100 text-center p-8",
         state === 'idle' ? "bg-indigo-50 text-indigo-600" :
         state === 'waiting' ? "bg-rose-500 text-white" :
         state === 'click' ? "bg-emerald-500 text-white" :
         "bg-white text-slate-900 border-2 border-slate-100"
       )}>
          {state === 'idle' && (
            <>
              <Zap size={60} className="mb-6 animate-bounce" />
              <h4 className="text-2xl font-black uppercase italic tracking-tighter">Initiate Reflex Protocol</h4>
              <p className="text-[10px] font-bold uppercase tracking-widest mt-2 opacity-60">Click anywhere to start</p>
            </>
          )}
          {state === 'waiting' && <h4 className="text-3xl font-black uppercase animate-pulse">Wait for Signal...</h4>}
          {state === 'click' && <h4 className="text-4xl font-black uppercase tracking-tighter shadow-text">SYNC NOW!</h4>}
          {state === 'result' && (
            <>
              <Gauge size={60} className="text-indigo-600 mb-6" />
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Neural Reaction Velocity</p>
              <h4 className="text-5xl font-black italic tracking-tighter text-slate-900 mb-2">{reactionTime}ms</h4>
              <p className="text-emerald-500 font-bold uppercase tracking-widest text-[10px] mb-8">Performance Optimized</p>
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-300">Click to re-test</span>
            </>
          )}
       </div>
    </div>
  );
}

function MemoryFlipGame() {
  const icons = [Heart, Zap, Sparkles, Brain, Trophy, Activity, Wind, Target];
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);

  useEffect(() => {
    const freshCards = [...icons, ...icons]
      .sort(() => Math.random() - 0.5)
      .map((icon, i) => ({ id: i, icon }));
    setCards(freshCards);
  }, []);

  const handleFlip = (i) => {
    if (flipped.length === 2 || matched.includes(i) || flipped.includes(i)) return;
    const newFlipped = [...flipped, i];
    setFlipped(newFlipped);
    
    if (newFlipped.length === 2) {
      if (cards[newFlipped[0]].icon === cards[newFlipped[1]].icon) {
        setMatched([...matched, ...newFlipped]);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 800);
      }
    }
  };

  return (
    <div className="grid grid-cols-4 gap-3 md:gap-4">
       {cards.map((card, i) => {
         const isFlipped = flipped.includes(i) || matched.includes(i);
         return (
           <button
             key={i}
             onClick={() => handleFlip(i)}
             className={cn(
               "w-16 h-16 md:w-20 md:h-20 rounded-2xl transition-all duration-500 transform-gpu preserve-3d relative",
               isFlipped ? "rotate-y-180" : ""
             )}
           >
              <div className={cn(
                "absolute inset-0 bg-slate-100 rounded-2xl border border-slate-200 flex items-center justify-center backface-hidden",
                !isFlipped && "hover:bg-indigo-50 hover:border-indigo-200"
              )}>
                 <span className="text-xs font-black text-slate-300">??</span>
              </div>
              <div className="absolute inset-0 bg-indigo-600 rounded-2xl flex items-center justify-center text-white rotate-y-180 backface-hidden shadow-xl shadow-indigo-100">
                 <card.icon size={32} />
              </div>
           </button>
         );
       })}
    </div>
  );
}

function MathSprintGame() {
  const [problem, setProblem] = useState({ a: 12, b: 15, res: 27 });
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);

  const genProblem = () => {
    const a = Math.floor(Math.random() * 20) + 1;
    const b = Math.floor(Math.random() * 20) + 1;
    setProblem({ a, b, res: a + b });
    setInput('');
  };

  useEffect(() => {
    if (timeLeft > 0) {
      const t = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [timeLeft]);

  const checkInput = (e) => {
    const val = e.target.value;
    setInput(val);
    if (parseInt(val) === problem.res) {
      setScore(s => s + 10);
      genProblem();
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 py-8 w-full max-w-sm">
       <div className="flex justify-between w-full px-4">
          <div>
            <p className="text-[10px] font-black uppercase text-slate-400">Time-Sync</p>
            <p className="text-lg font-black text-rose-500 italic">{timeLeft}s</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-black uppercase text-slate-400">Total Score</p>
            <p className="text-lg font-black text-indigo-600 italic">+{score}</p>
          </div>
       </div>

       <div className="p-12 bg-slate-50 border border-slate-100 rounded-[3rem] w-full text-center relative overflow-hidden group">
          <div className="text-5xl font-black text-slate-900 tracking-tighter italic">
             {problem.a} + {problem.b} = ?
          </div>
       </div>

       <input
         type="number"
         autoFocus
         value={input}
         onChange={checkInput}
         className="w-full p-6 text-3xl font-black text-center bg-white border-2 border-indigo-200 rounded-[2rem] outline-none focus:ring-4 focus:ring-indigo-100 transition-all placeholder:text-slate-100"
         placeholder="Enter Logic Result"
       />

       {timeLeft === 0 && (
         <div className="absolute inset-0 bg-white/95 z-50 flex flex-col items-center justify-center text-center p-8">
            <Trophy className="text-amber-500 mb-4" size={60} />
            <h4 className="text-3xl font-black uppercase italic tracking-tighter">Processing Complete</h4>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mt-2 mb-8">Final Efficiency: {score} Power Units</p>
            <button onClick={() => { setTimeLeft(30); setScore(0); genProblem(); }} className="px-12 py-5 bg-slate-900 text-white rounded-2xl font-black uppercase text-xs tracking-widest">Re-Initiate Sprint</button>
         </div>
       )}
    </div>
  );
}

function PatternSequenceGame() {
  const [sequence, setSequence] = useState([]);
  const [answer, setAnswer] = useState(0);
  const [level, setLevel] = useState(1);
  const [input, setInput] = useState('');

  const generate = useCallback(() => {
    const start = Math.floor(Math.random() * 10);
    const diff = Math.floor(Math.random() * 5) + 1;
    const seq = [start, start + diff, start + (diff * 2), start + (diff * 3)];
    setSequence(seq);
    setAnswer(start + (diff * 4));
    setInput('');
  }, []);

  useEffect(() => generate(), [generate]);

  const verify = () => {
    if (parseInt(input) === answer) {
      setLevel(l => l + 1);
      generate();
    } else {
      alert("Logic mismatch detected. Sequence interrupted.");
      setInput('');
    }
  };

  return (
    <div className="flex flex-col items-center gap-10 py-4 w-full">
       <div className="flex justify-center gap-4">
          {sequence.map((n, i) => (
             <div key={i} className="w-14 h-14 md:w-20 md:h-20 bg-slate-50 rounded-[1.5rem] border border-slate-100 flex items-center justify-center text-xl md:text-2xl font-black text-slate-900 shadow-soft">
                {n}
             </div>
          ))}
          <div className="w-14 h-14 md:w-20 md:h-20 bg-indigo-50 rounded-[1.5rem] border-2 border-dashed border-indigo-200 flex items-center justify-center text-xl md:text-2xl font-black text-indigo-600">
             ?
          </div>
       </div>

       <div className="flex flex-col items-center gap-6 w-full max-w-xs">
          <input
            type="number"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full p-6 bg-white border border-slate-200 rounded-[2rem] text-2xl font-black text-center focus:ring-4 focus:ring-indigo-100 outline-none"
            placeholder="Next Sequence"
          />
          <button onClick={verify} className="w-full py-5 bg-indigo-600 text-white rounded-[2rem] font-black uppercase text-[10px] tracking-widest shadow-xl shadow-indigo-200">Verify Logic Hub</button>
       </div>
    </div>
  );
}

function FocusTargetGame() {
  const [target, setTarget] = useState({ x: 50, y: 50 });
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);

  const moveTarget = () => {
    setTarget({
      x: Math.random() * 80 + 10,
      y: Math.random() * 80 + 10
    });
  };

  useEffect(() => {
    if (timeLeft > 0) {
      const t = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [timeLeft]);

  const handleHit = () => {
    if (timeLeft > 0) {
      setScore(s => s + 1);
      moveTarget();
    }
  };

  return (
    <div className="relative w-full h-full min-h-[400px] bg-slate-50 rounded-[2rem] border border-slate-100 overflow-hidden cursor-crosshair">
       <div className="absolute top-6 left-6 flex gap-8 z-10">
          <div>
            <p className="text-[9px] font-black uppercase text-slate-400">Target Efficiency</p>
            <p className="text-xl font-black text-indigo-600">{score}</p>
          </div>
          <div>
            <p className="text-[9px] font-black uppercase text-slate-400">Time Hub</p>
            <p className="text-xl font-black text-rose-500 italic">{timeLeft}s</p>
          </div>
       </div>

       <motion.button 
         animate={{ x: `${target.x}%`, y: `${target.y}%` }}
         transition={{ type: 'spring', stiffness: 300, damping: 20 }}
         onClick={handleHit}
         className="absolute w-12 h-12 md:w-16 md:h-16 bg-rose-500 rounded-full shadow-[0_0_20px_rgba(244,63,94,0.5)] border-4 border-white flex items-center justify-center text-white"
       >
          <Target size={24} />
       </motion.button>

       {timeLeft === 0 && (
         <div className="absolute inset-0 bg-slate-900/90 z-50 flex flex-col items-center justify-center text-center p-8">
            <Activity className="text-rose-500 mb-6" size={80} />
            <h4 className="text-3xl font-black uppercase italic tracking-tighter text-white">Focus Calibration Sync</h4>
            <p className="text-white/60 font-bold uppercase tracking-widest text-[10px] mt-4 mb-10">Neural Precision Score: {score * 50} Logic Units</p>
            <button onClick={() => { setTimeLeft(20); setScore(0); moveTarget(); }} className="px-12 py-5 bg-white text-slate-900 rounded-2xl font-black uppercase text-xs tracking-widest">Re-Sync Targets</button>
         </div>
       )}
    </div>
  );
}

// --- SUDOKU GAME ---

function SudokuGame() {
  const [board, setBoard] = useState(generateSudoku());
  const [selected, setSelected] = useState(null);

  const handleCellClick = (r, c) => {
    if (board[r][c] === null || typeof board[r][c] === 'string') {
      setSelected([r, c]);
    }
  };

  const handleInput = (val) => {
    if (!selected) return;
    const [r, c] = selected;
    const newBoard = [...board];
    newBoard[r][c] = val === null ? null : val;
    setBoard(newBoard);
  };

  return (
    <div className="flex flex-col items-center gap-8 py-4">
       <div className="grid grid-cols-9 border-2 border-slate-900 rounded-lg overflow-hidden shadow-2xl">
          {board.map((row, r) => row.map((val, c) => (
            <button
              key={`${r}-${c}`}
              onClick={() => handleCellClick(r, c)}
              className={cn(
                "w-8 h-8 md:w-11 md:h-11 border border-slate-100 flex items-center justify-center font-black text-sm md:text-lg transition-all",
                (r % 3 === 2 && r !== 8) && "border-b-2 border-b-slate-900",
                (c % 3 === 2 && c !== 8) && "border-r-2 border-r-slate-900",
                typeof val === 'number' && board[r][c] !== null ? "bg-slate-50 text-slate-400 cursor-not-allowed" : "bg-white text-indigo-600",
                selected?.[0] === r && selected?.[1] === c && "bg-indigo-50 ring-2 ring-indigo-500 z-10"
              )}
            >
              {val}
            </button>
          )))}
       </div>

       <div className="flex gap-2 justify-center flex-wrap max-w-sm">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => (
            <button
               key={n}
               onClick={() => handleInput(n)}
               className="w-9 h-9 bg-slate-900 text-white rounded-xl font-bold hover:scale-110 active:scale-95 transition-transform"
            >
              {n}
            </button>
          ))}
          <button onClick={() => handleInput(null)} className="h-9 bg-slate-100 text-slate-500 rounded-xl font-bold px-4 hover:bg-slate-200">Clear</button>
       </div>

       <div className="flex gap-4">
          <button 
           onClick={() => setBoard(generateSudoku())}
           className="px-6 py-3 bg-indigo-50 text-indigo-600 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2 hover:bg-indigo-100 transition-all shadow-lg"
          >
           <RotateCcw size={16} /> New Puzzle
          </button>
          <button 
           onClick={() => alert(checkSudoku(board) ? "Success! Neural sync complete." : "Wait, logic errors detected.")}
           className="px-6 py-3 bg-indigo-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200"
          >
           <CircleCheck size={16} /> Verify Logic
          </button>
       </div>
    </div>
  );
}

// --- TIC TAC TOE GAME ---

function TicTacToeGame() {
  const [cells, setCells] = useState(Array(9).fill(null));
  const [turn, setTurn] = useState('X'); 
  const [winner, setWinner] = useState(null);

  const checkWinner = (squares) => {
    const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    for (let line of lines) {
      const [a,b,c] = line;
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) return squares[a];
    }
    if (squares.every(s => s)) return 'Draw';
    return null;
  };

  const handleClick = (i) => {
    if (cells[i] || winner || turn === 'O') return;
    const newCells = [...cells];
    newCells[i] = 'X';
    setCells(newCells);
    const win = checkWinner(newCells);
    if (win) setWinner(win);
    else {
      setTurn('O');
      setTimeout(() => {
        const available = newCells.map((v, idx) => v === null ? idx : null).filter(v => v !== null);
        if (available.length > 0) {
          const move = available[Math.floor(Math.random() * available.length)];
          newCells[move] = 'O';
          setCells(newCells);
          setWinner(checkWinner(newCells));
          setTurn('X');
        }
      }, 600);
    }
  };

  const reset = () => { setCells(Array(9).fill(null)); setTurn('X'); setWinner(null); };

  return (
    <div className="flex flex-col items-center gap-10">
       <div className="flex gap-12 items-center">
          <div className={cn("flex flex-col items-center gap-2 p-4 rounded-3xl transition-all", turn === 'X' ? "bg-rose-50 ring-2 ring-rose-200 shadow-lg" : "opacity-40")}>
             <User className="text-rose-500" size={24} />
             <span className="text-[10px] font-black uppercase tracking-widest">Player</span>
          </div>
          <div className="text-slate-300 font-black italic tracking-tighter text-xl uppercase">VS</div>
          <div className={cn("flex flex-col items-center gap-2 p-4 rounded-3xl transition-all", turn === 'O' ? "bg-indigo-50 ring-2 ring-indigo-200 shadow-lg" : "opacity-40")}>
             <Cpu className="text-indigo-500" size={24} />
             <span className="text-[10px] font-black uppercase tracking-widest">Neural AI</span>
          </div>
       </div>

       <div className="grid grid-cols-3 gap-4">
          {cells.map((val, i) => (
            <button
               key={i}
               onClick={() => handleClick(i)}
               className={cn(
                 "w-20 h-20 md:w-24 md:h-24 bg-white border border-slate-100 rounded-[2rem] shadow-full flex items-center justify-center text-4xl font-black transition-all active:scale-95",
                 val === 'X' ? "text-rose-500" : "text-indigo-500",
                 !val && !winner && "hover:bg-slate-50 cursor-pointer"
               )}
            >
              {val}
            </button>
          ))}
       </div>

       {winner && (
         <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center gap-4">
            <h4 className="text-2xl font-black italic text-slate-900 uppercase tracking-tighter">
              {winner === 'Draw' ? "Parity Reached" : `${winner === 'X' ? 'Sync' : 'AI'} Victory`}
            </h4>
            <button onClick={reset} className="px-10 py-4 bg-slate-900 text-white rounded-2xl font-black uppercase text-xs tracking-[0.2em] shadow-2xl">Re-Initiate</button>
         </motion.div>
       )}
    </div>
  );
}

// --- POMODORO TIMER ---

function PomodoroTimer() {
  const [time, setTime] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval;
    if (isActive && time > 0) interval = setInterval(() => setTime(t => t - 1), 1000);
    else if (time === 0) setIsActive(false);
    return () => clearInterval(interval);
  }, [isActive, time]);

  return (
    <div className="h-full flex flex-col items-center justify-center space-y-12 bg-white rounded-[3rem] border border-slate-200 shadow-full p-12">
        <div className="relative">
           <div className="text-[120px] md:text-[160px] font-black text-slate-900 tracking-tighter leading-none italic font-mono">
             {Math.floor(time / 60)}:{String(time % 60).padStart(2, '0')}
           </div>
           <div className="absolute -top-4 -right-4 w-4 h-4 bg-rose-500 rounded-full animate-ping" />
        </div>
        
        <div className="flex gap-6">
           <button 
             onClick={() => setIsActive(!isActive)}
             className={cn(
               "w-20 h-20 rounded-full flex items-center justify-center transition-all shadow-2xl",
               isActive ? "bg-rose-500 text-white" : "bg-indigo-600 text-white"
             )}
           >
              {isActive ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
           </button>
           <button 
             onClick={() => { setIsActive(false); setTime(25 * 60); }}
             className="w-20 h-20 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center hover:bg-slate-200 transition-all"
           >
             <RotateCcw size={32} />
           </button>
        </div>

        <div className="grid grid-cols-3 gap-8 w-full max-w-md pt-8 border-t border-slate-100">
           <div className="text-center">
              <p className="text-[10px] font-black uppercase text-slate-300 mb-1">State</p>
              <p className="text-sm font-black text-indigo-600 uppercase">Focusing</p>
           </div>
           <div className="text-center">
              <p className="text-[10px] font-black uppercase text-slate-300 mb-1">Streak</p>
              <p className="text-sm font-black text-slate-900 uppercase">04</p>
           </div>
           <div className="text-center">
              <p className="text-[10px] font-black uppercase text-slate-300 mb-1">Concentration</p>
              <p className="text-sm font-black text-rose-500 uppercase">88%</p>
           </div>
        </div>
    </div>
  );
}

// --- PRESENCE HUB & BREATHING SYNC ---

function YogaZenHub({ inGame = false }) {
  const [breathState, setBreathState] = useState('Inhale');

  useEffect(() => {
    const i = setInterval(() => {
      setBreathState(s => s === 'Inhale' ? 'Exhale' : 'Inhale');
    }, 4000);
    return () => clearInterval(i);
  }, []);

  return (
    <div className={cn("space-y-8 w-full", inGame && "py-8")}>
       <div className="bg-[#0B1221] p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden text-white group border border-white/5">
          <div className="relative z-10 flex flex-col items-center text-center">
             <motion.div 
               animate={{ scale: breathState === 'Inhale' ? 1.5 : 0.8 }}
               transition={{ duration: 4, ease: "easeInOut" }}
               className="w-32 h-32 bg-indigo-600/30 rounded-full flex items-center justify-center mb-10 border-4 border-indigo-500/50 relative"
             >
                <div className="absolute inset-0 bg-indigo-500/20 rounded-full animate-ping" />
                <Wind size={40} className="text-indigo-400" />
             </motion.div>
             <h3 className="text-3xl font-black italic mb-2 uppercase tracking-tighter">{breathState}</h3>
             <p className="text-white/40 max-w-sm font-bold text-[10px] uppercase tracking-[0.2em] mb-10">Neural Breath Sync Active</p>
             <p className="text-white/60 max-w-md font-medium text-sm leading-relaxed mb-8 italic">Follow the biometric expansion. Aligning your neural frequencies with cosmic parity.</p>
             {!inGame && <button className="px-12 py-5 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-all shadow-xl shadow-indigo-200">Start Session</button>}
          </div>
          <motion.div 
            animate={{ opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 blur-[100px] rounded-full" 
          />
       </div>

       {!inGame && (
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-10">
            <YogaCard title="Theta Alignment" duration="15 mins" intensity="Calm" icon={<Activity />} />
            <YogaCard title="Deep Presence" duration="10 mins" intensity="Reset" icon={<Heart />} />
         </div>
       )}
    </div>
  );
}

function YogaCard({ title, duration, intensity, icon }) {
  return (
    <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-soft flex items-center justify-between group hover:border-indigo-500 transition-all cursor-pointer">
       <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-indigo-500 group-hover:bg-indigo-50 group-hover:scale-110 transition-all">
             {icon}
          </div>
          <div>
             <h4 className="font-black text-xl text-slate-900 italic uppercase leading-none mb-2 tracking-tighter">{title}</h4>
             <div className="flex gap-4">
                <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-1"><Timer size={10} /> {duration}</span>
                <span className="text-[10px] font-black uppercase text-indigo-400 tracking-widest flex items-center gap-1"><Zap size={10} /> {intensity}</span>
             </div>
          </div>
       </div>
       <ChevronRight className="text-slate-200 group-hover:text-indigo-500 transition-colors" size={32} />
    </div>
  );
}

function StatBar({ label, value, color }) {
  return (
    <div className="space-y-3">
       <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-400 italic">
          <span>{label}</span>
          <span className="text-slate-900">{value}%</span>
       </div>
       <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <motion.div initial={{ width: 0 }} animate={{ width: `${value}%` }} className={cn("h-full shadow-[0_0_8px_rgba(0,0,0,0.1)]", color)} />
       </div>
    </div>
  );
}
