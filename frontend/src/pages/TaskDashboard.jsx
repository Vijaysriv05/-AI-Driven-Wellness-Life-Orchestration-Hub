import { useState, useEffect, useRef } from 'react';
import { 
  Plus, Check, Clock, AlertCircle, Trash2, X, Zap, 
  Calendar, Timer, Repeat, Bell, Mail, Send, 
  ChevronRight, ArrowRight, Play, AlarmClock,
  LayoutGrid, ListTodo, History, Music, Music2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../utils/cn';

export default function TaskDashboard() {
  const [activeView, setActiveView] = useState('orbit'); // orbit, daily, scheduler
  const [taskSyncMode, setTaskSyncMode] = useState('daily'); // daily, strategic
  const [tasks, setTasks] = useState([]);
  const [scheduledEmails, setScheduledEmails] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [isAlarmActive, setIsAlarmActive] = useState(false);
  
  const [newTask, setNewTask] = useState({ 
    title: '', 
    category: 'Work', 
    priority: 'Medium', 
    dueDate: new Date().toISOString().split('T')[0], 
    fromTime: '09:00', 
    toTime: '10:00', 
    isDaily: true,
    isScheduled: true,
    scheduledTime: '09:00',
    reminderEnabled: false,
    reminderTime: ''
  });

  const alarmAudioRef = useRef(null);
  const [newMail, setNewMail] = useState({
    recipientEmail: '',
    subject: '',
    body: '',
    sendTime: new Date().toISOString().slice(0, 16),
    isRecurring: false
  });

  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user'));
  const userEmail = user?.email;

  useEffect(() => {
    fetchTasks();
    fetchScheduledEmails();
    
    // Neural Alarm Sync
    const alarmInterval = setInterval(() => {
      const now = new Date();
      const currentMoment = now.toISOString().slice(0, 16); // "YYYY-MM-DDTHH:mm"
      
      tasks.forEach(task => {
        if (task.reminderEnabled && !task.isCompleted && task.reminderTime) {
          const reminderSlot = task.reminderTime.slice(0, 16);
          if (reminderSlot === currentMoment) {
             triggerAlarm(task);
          }
        }
      });
    }, 30000); // Check every 30s

    return () => clearInterval(alarmInterval);
  }, [tasks]);

  const triggerAlarm = (task) => {
    // 1. Visual Alert
    setIsAlarmActive(true);
    if (Notification.permission === "granted") {
      new Notification(`⏰ Neural Alert: ${task.title}`, {
        body: `It is currently ${task.fromTime}. Time to seal this objective.`,
      });
    }

    // 2. Music Alarm
    if (alarmAudioRef.current) {
       alarmAudioRef.current.play().catch(e => console.warn("Interpreting Neural Silence — Browser blocked auto-play sound."));
    }
    
    // Auto-clear after 30s
    setTimeout(() => setIsAlarmActive(false), 30000);
  };

  const fetchTasks = async () => {
    try {
      const response = await fetch(`http://localhost:8081/api/tasks?email=${encodeURIComponent(userEmail)}`);
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchScheduledEmails = async () => {
    try {
      const response = await fetch(`http://localhost:8081/api/emails/user/${encodeURIComponent(userEmail)}`);
      const data = await response.json();
      setScheduledEmails(data);
    } catch (error) {
      console.error("Error fetching mails:", error);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;

    try {
      // Logic for Reminder Moment
      const finalReminderTime = newTask.reminderEnabled ? newTask.reminderTime : null;
      
      const payload = {
        ...newTask,
        isDaily: taskSyncMode === 'daily',
        dueDate: taskSyncMode === 'daily' ? new Date().toISOString() : `${newTask.dueDate}T${newTask.fromTime}:00`,
        reminderTime: finalReminderTime,
        scheduledTime: newTask.fromTime,
        isCompleted: false
      };

      const response = await fetch(`http://localhost:8081/api/tasks?email=${encodeURIComponent(userEmail)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      const data = await response.json();
      setTasks([data, ...tasks]);
      resetTaskForm();
      
      // Success Tone
      const successAudio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-software-interface-start-2574.mp3');
      successAudio.volume = 0.3;
      successAudio.play();
    } catch (error) {
       console.error("Error creating task:", error);
    }
  };

  const resetTaskForm = () => {
     setNewTask({ 
        title: '', category: 'Work', priority: 'Medium', 
        dueDate: new Date().toISOString().split('T')[0], 
        fromTime: '08:00', toTime: '09:00', 
        isDaily: taskSyncMode === 'daily', isScheduled: true, scheduledTime: '08:00',
        reminderEnabled: false, reminderTime: ''
      });
  };

  const toggleTaskStatus = async (id, task) => {
    try {
      const currentStat = task.completed !== undefined ? task.completed : task.isCompleted;
      const response = await fetch(`http://localhost:8081/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...task, isCompleted: !currentStat })
      });
      const updated = await response.json();
      setTasks(tasks.map(t => t.id === id ? updated : t));
      if (selectedTask?.id === id) setSelectedTask(updated);
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  const deleteTask = async (e, id) => {
    e.stopPropagation();
    try {
      await fetch(`http://localhost:8081/api/tasks/${id}`, { method: 'DELETE' });
      setTasks(tasks.filter(t => t.id !== id));
      if (selectedTask?.id === id) setSelectedTask(null);
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const todayLabel = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8 space-y-8 animate-in fade-in duration-700">
      
      {/* Audio Engine (Hidden) */}
      <audio ref={alarmAudioRef} src="https://assets.mixkit.co/sfx/preview/mixkit-digital-clock-alarm-987.mp3" preload="auto" />

      {/* Neural Header with View Selector */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 bg-slate-900 rounded-2xl shadow-xl shadow-slate-200">
              <Zap className="text-primary italic" size={24} />
            </div>
            <h1 className="text-3xl font-black tracking-tighter text-slate-900 uppercase italic">Neural <span className="text-primary">Orchestra</span></h1>
          </div>
          <div className="flex items-center gap-4 mt-2">
            <div className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2">
              Pulse Sync: {new Date().toLocaleTimeString()} 
              {isAlarmActive && <span className="text-red-500 animate-pulse font-bold"> • ALARM_ACTIVE</span>}
            </div>
            <button 
              onClick={() => {
                const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
                audio.play();
              }}
              className="px-3 py-1 bg-slate-900 shadow-lg shadow-slate-200 border border-slate-800 rounded-full text-[9px] font-black text-primary uppercase tracking-widest transition-all cursor-pointer hover:scale-105 active:scale-95"
            >
               TEST NEURAL PULSE
            </button>
          </div>
        </div>

        <div className="flex gap-2 p-1.5 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto w-full md:w-auto">
          {[
            { id: 'orbit', label: 'Current Orbit', icon: ListTodo },
            { id: 'daily', label: 'Daily Habits', icon: Repeat },
            { id: 'scheduler', label: 'Neural Outbox', icon: Send }
          ].map(view => (
            <button
              key={view.id}
              onClick={() => setActiveView(view.id)}
              className={cn(
                "px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-all whitespace-nowrap",
                activeView === view.id ? "bg-slate-900 text-white shadow-xl shadow-slate-200" : "text-slate-400 hover:text-slate-900"
              )}
            >
              <view.icon size={16} /> {view.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Creation Interface - Reimagined */}
        <div className="lg:col-span-4 space-y-6">
           <motion.div 
             initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
             className="bg-white border border-slate-200 rounded-[2.5rem] p-8 shadow-xl shadow-slate-200/50 h-fit"
           >
             <div className="flex items-center justify-between mb-8">
                <h3 className="font-black text-xl italic uppercase tracking-tight flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-xl text-primary"><Plus size={20} /></div> 
                  Deploy
                </h3>
                {/* Dual Mode Switcher */}
                {activeView !== 'scheduler' && (
                  <div className="flex bg-slate-100 p-1 rounded-xl">
                    <button onClick={() => setTaskSyncMode('daily')} className={cn("px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all", taskSyncMode === 'daily' ? "bg-white text-slate-900 shadow-sm" : "text-slate-400")}>Daily</button>
                    <button onClick={() => setTaskSyncMode('strategic')} className={cn("px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all", taskSyncMode === 'strategic' ? "bg-white text-slate-900 shadow-sm" : "text-slate-400")}>Strategic</button>
                  </div>
                )}
             </div>
             
             {activeView !== 'scheduler' ? (
               <form onSubmit={handleCreateTask} className="space-y-6">
                 <div>
                   <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-2">Subject Objective</label>
                   <input 
                     type="text" required value={newTask.title} onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                     placeholder="e.g. Master Neural Flow" 
                     className="w-full bg-slate-50 border-2 border-transparent rounded-2xl px-5 py-4 focus:border-primary focus:bg-white outline-none transition-all font-bold"
                   />
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-2">Category</label>
                      <select value={newTask.category} onChange={(e) => setNewTask({...newTask, category: e.target.value})} className="w-full bg-slate-50 border-transparent rounded-2xl px-4 py-3 font-bold text-sm">
                        <option>Work</option><option>Health</option><option>Habit</option><option>Personal</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-2">Priority</label>
                      <select value={newTask.priority} onChange={(e) => setNewTask({...newTask, priority: e.target.value})} className="w-full bg-slate-50 border-transparent rounded-2xl px-4 py-3 font-bold text-sm">
                        <option>High</option><option>Medium</option><option>Low</option>
                      </select>
                    </div>
                 </div>

                 {/* Mode Dependent Date Section */}
                 <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                    {taskSyncMode === 'daily' ? (
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1">Rhythm Date</span>
                        <p className="font-black text-slate-900 italic flex items-center gap-2"><Calendar size={14} className="text-primary" /> {todayLabel}</p>
                      </div>
                    ) : (
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1">Mission Date</span>
                        <input type="date" value={newTask.dueDate} onChange={e => setNewTask({...newTask, dueDate: e.target.value})} className="bg-transparent border-none outline-none font-black text-slate-900 w-full" />
                      </div>
                    )}
                 </div>

                 <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 space-y-4">
                    <div className="flex items-center justify-between">
                       <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Proactive Reminder?</span>
                       <button type="button" onClick={() => setNewTask({...newTask, reminderEnabled: !newTask.reminderEnabled})} className={cn("w-12 h-6 rounded-full transition-all relative", newTask.reminderEnabled ? "bg-rose-500" : "bg-slate-200")}>
                          <div className={cn("absolute top-1 w-4 h-4 bg-white rounded-full transition-all", newTask.reminderEnabled ? "left-7" : "left-1")} />
                       </button>
                    </div>
                    
                    <AnimatePresence>
                       {newTask.reminderEnabled && (
                         <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="pt-4 border-t border-slate-200 overflow-hidden">
                           <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-2 flex items-center gap-2"><AlarmClock size={12} /> Sync Moment (Music Alarm)</label>
                           <input 
                             type="datetime-local" 
                             required={newTask.reminderEnabled}
                             value={newTask.reminderTime} 
                             onChange={e => setNewTask({...newTask, reminderTime: e.target.value})} 
                             className="w-full bg-white rounded-xl px-4 py-3 font-bold text-sm border border-slate-200" 
                           />
                         </motion.div>
                       )}
                    </AnimatePresence>
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-2">Focus Time</label>
                      <input type="time" value={newTask.fromTime} onChange={e => setNewTask({...newTask, fromTime:e.target.value})} className="w-full bg-slate-50 rounded-xl px-4 py-3 font-bold text-sm" />
                    </div>
                    <div>
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-2">Duration (Min)</label>
                      <input type="number" value={newTask.estimatedMinutes} onChange={e => setNewTask({...newTask, estimatedMinutes:e.target.value})} className="w-full bg-slate-50 rounded-xl px-4 py-3 font-bold text-sm" />
                    </div>
                 </div>

                 <button type="submit" className="w-full bg-slate-900 text-white py-5 rounded-[1.5rem] font-black text-sm uppercase tracking-widest shadow-xl shadow-slate-200 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                   DEPLOY TO TIMELINE <ArrowRight size={16} />
                 </button>
               </form>
             ) : (
               <form onSubmit={handleScheduleMail} className="space-y-6">
                  {/* Mail form remains consistent but follows same premium style */}
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-2">Recipient Email</label>
                    <input 
                      type="email" required value={newMail.recipientEmail} onChange={(e) => setNewMail({...newMail, recipientEmail: e.target.value})}
                      placeholder="target@neural.com" 
                      className="w-full bg-slate-50 border-2 border-transparent rounded-2xl px-5 py-4 focus:border-primary focus:bg-white outline-none transition-all font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-2">Subject</label>
                    <input 
                      type="text" required value={newMail.subject} onChange={(e) => setNewMail({...newMail, subject: e.target.value})}
                      placeholder="Autonomous Briefing" 
                      className="w-full bg-slate-50 border-2 border-transparent rounded-2xl px-5 py-4 focus:border-primary focus:bg-white outline-none transition-all font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-2">Instruction Body</label>
                    <textarea 
                      required value={newMail.body} onChange={(e) => setNewMail({...newMail, body: e.target.value})}
                      className="w-full bg-slate-50 border-2 border-transparent rounded-2xl px-5 py-4 focus:border-primary focus:bg-white outline-none transition-all font-bold min-h-[120px]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-2">Delivery Timestamp</label>
                    <input type="datetime-local" value={newMail.sendTime} onChange={e => setNewMail({...newMail, sendTime:e.target.value})} className="w-full bg-slate-50 rounded-xl px-4 py-3 font-bold text-sm" />
                  </div>
                  <button type="submit" className="w-full bg-primary text-white py-5 rounded-[1.5rem] font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                     PRIME DISPATCH <Send size={16} />
                  </button>
               </form>
             )}
           </motion.div>
        </div>

        {/* Dynamic Display Area */}
        <div className="lg:col-span-8 space-y-6">
           <AnimatePresence mode="wait">
              {activeView === 'orbit' && (
                <motion.div key="orbit" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                   <SectionHeader title="Active Orbital Queue" count={tasks.filter(t => !t.isDaily).length} />
                   {loading ? (
                     <div className="h-64 flex items-center justify-center text-slate-300 font-black italic uppercase tracking-widest animate-pulse">Scanning Neural Paths...</div>
                   ) : tasks.filter(t => !t.isDaily).length === 0 ? (
                      <EmptyState icon={LayoutGrid} msg="Orbit Clear. Deploy a Strategic Mission." />
                   ) : (
                      tasks.filter(t => !t.isDaily).map(task => <TaskItem key={task.id} task={task} toggle={toggleTaskStatus} del={deleteTask} select={setSelectedTask} />)
                   )}
                </motion.div>
              )}

              {activeView === 'daily' && (
                <motion.div key="daily" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                   <SectionHeader title="Recurring Daily Habits" count={tasks.filter(t => t.isDaily).length} />
                   {loading ? (
                      <div className="h-64 flex items-center justify-center text-slate-300 font-black italic uppercase tracking-widest animate-pulse">Fetching Rhythm...</div>
                   ) : tasks.filter(t => t.isDaily).length === 0 ? (
                      <EmptyState icon={Repeat} msg="No Rhythm Detected. Add a Daily Habit." />
                   ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                         {tasks.filter(t => t.isDaily).map(task => <DailyHabitItem key={task.id} task={task} toggle={toggleTaskStatus} del={deleteTask} />)}
                      </div>
                   )}
                </motion.div>
              )}

              {activeView === 'scheduler' && (
                <motion.div key="scheduler" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                   <SectionHeader title="Neural Outbox (Strategic Mails)" count={scheduledEmails.length} />
                   {scheduledEmails.length === 0 ? (
                     <EmptyState icon={Send} msg="Outbox Empty. Prime a Dispatch." />
                   ) : (
                     scheduledEmails.map(mail => (
                       <div key={mail.id} className="bg-white p-6 rounded-[2rem] border border-slate-200 flex justify-between items-center group shadow-sm hover:shadow-md transition-all">
                          <div className="flex items-center gap-4">
                             <div className={cn("p-4 rounded-2xl", mail.isSent ? "bg-emerald-50 text-emerald-500" : "bg-indigo-50 text-indigo-500")}>
                                {mail.isSent ? <Check size={24} /> : <Clock size={24} />}
                             </div>
                             <div>
                                <h4 className="font-black text-slate-900 italic tracking-tight">{mail.subject}</h4>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">To: {mail.recipientEmail} • Scheduled: {new Date(mail.sendTime).toLocaleString()}</p>
                             </div>
                          </div>
                          <span className={cn("px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest", mail.isSent ? "bg-emerald-500 text-white" : "bg-amber-500 text-white")}>
                             {mail.isSent ? 'Dispatched' : 'Pending'}
                          </span>
                       </div>
                     ))
                   )}
                </motion.div>
              )}
           </AnimatePresence>
        </div>
      </div>

      {/* Task Modal */}
      <AnimatePresence>
         {selectedTask && (
           <TaskModal task={selectedTask} close={() => setSelectedTask(null)} toggle={toggleTaskStatus} />
         )}
      </AnimatePresence>
    </div>
  );
}

function SectionHeader({ title, count }) {
  return (
    <div className="flex items-center justify-between px-2 mb-4">
       <h3 className="font-black text-xl italic uppercase tracking-tighter text-slate-900 border-l-4 border-primary pl-4">{title}</h3>
       <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-white px-4 py-1.5 rounded-full border border-slate-100 shadow-sm">{count} Units</span>
    </div>
  );
}

function EmptyState({ icon: Icon, msg }) {
  return (
    <div className="p-20 border-4 border-dashed border-slate-200 rounded-[3rem] flex flex-col items-center justify-center text-center text-slate-300">
       <Icon size={48} className="mb-4 opacity-20" />
       <p className="font-black text-lg italic tracking-tight text-slate-400">{msg}</p>
    </div>
  );
}

function TaskItem({ task, toggle, del, select }) {
  const isDone = task.completed || task.isCompleted;
  return (
    <motion.div 
      layout initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      onClick={() => select(task)}
      className={cn(
        "flex items-center justify-between p-6 rounded-[2.5rem] bg-white border-2 border-transparent shadow-xl shadow-slate-200/50 hover:border-primary/20 transition-all cursor-pointer group relative overflow-hidden",
        isDone && "opacity-50 grayscale"
      )}
    >
        <div className="flex items-center gap-6 relative z-10">
           <button onClick={(e) => { e.stopPropagation(); toggle(task.id, task); }} className={cn("w-8 h-8 rounded-full border-4 flex items-center justify-center transition-all", isDone ? "bg-emerald-500 border-emerald-100" : "border-slate-100 hover:border-primary")}>
              {isDone && <Check size={16} className="text-white" />}
           </button>
           <div>
              <h4 className={cn("text-lg font-black tracking-tight italic", isDone && "line-through")}>{task.title}</h4>
              <div className="flex items-center mt-1 gap-4">
                 <span className={cn("px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest", task.priority === 'High' ? "bg-rose-500 text-white" : "bg-slate-100 text-slate-500")}>{task.priority}</span>
                 <span className="text-[10px] font-black text-slate-400 flex items-center gap-1.5">
                    <Clock size={12} /> {task.fromTime}
                 </span>
                 {task.reminderEnabled && <Bell size={12} className="text-rose-500 animate-bounce" />}
              </div>
           </div>
        </div>
        <button onClick={(e) => del(e, task.id)} className="p-3 text-slate-300 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all"><Trash2 size={20} /></button>
    </motion.div>
  );
}

function DailyHabitItem({ task, toggle, del }) {
  const isDone = task.completed || task.isCompleted;
  return (
    <div className="bg-white p-8 rounded-[3rem] border border-slate-200 relative group overflow-hidden shadow-soft-xl hover:shadow-primary/5 transition-all">
       <div className="flex justify-between items-start mb-6">
          <div className="p-4 bg-slate-900 text-white rounded-2xl shadow-lg"><Repeat size={24} /></div>
          <button onClick={(e) => del(e, task.id)} className="p-2 text-slate-200 hover:text-rose-500 transition-colors"><Trash2 size={20} /></button>
       </div>
       <h4 className="text-xl font-black italic tracking-tighter text-slate-900 mb-2">{task.title}</h4>
       <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">Daily Sync: {task.fromTime}</p>
       <button onClick={() => toggle(task.id, task)} className={cn("w-full py-4 rounded-3xl font-black text-[11px] uppercase tracking-[0.1em] transition-all", isDone ? "bg-emerald-500 text-white shadow-emerald-200 shadow-xl" : "bg-slate-100 text-slate-400 hover:bg-primary hover:text-white hover:shadow-primary/20 shadow-lg")}>
          {isDone ? 'Habit Sealed' : 'Execute Cycle'}
       </button>
    </div>
  );
}

function TaskModal({ task, close, toggle }) {
  const isDone = task.completed || task.isCompleted;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
       <div onClick={close} className="absolute inset-0 bg-slate-900/60 backdrop-blur-xl" />
       <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative w-full max-w-xl bg-white rounded-[3rem] p-12 shadow-full space-y-10">
          <div className="flex justify-between items-start">
             <div className="p-4 bg-primary/10 rounded-3xl text-primary"><Zap size={32} /></div>
             <button onClick={close} className="p-3 bg-slate-50 rounded-2xl hover:text-rose-500 transition-all"><X size={24} /></button>
          </div>
          <div>
             <h2 className="text-4xl font-black tracking-tighter text-slate-900 mb-4 italic leading-none">{task.title}</h2>
             <div className="flex gap-2">
                <span className="px-4 py-1.5 bg-slate-900 text-white rounded-full text-[10px] font-black uppercase tracking-widest">{task.priority} Priority</span>
                {task.reminderEnabled && <span className="px-4 py-1.5 bg-rose-500 text-white rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1"><Bell size={10} /> SyncMoment: {new Date(task.reminderTime).toLocaleString()}</span>}
             </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
             <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                <label className="text-[9px] font-black tracking-widest text-slate-400 uppercase block mb-1">Time Alignment</label>
                <div className="text-xl font-black text-slate-900 flex items-center gap-2 italic"><Clock className="text-primary" size={20} />{task.fromTime}</div>
             </div>
             <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                <label className="text-[9px] font-black tracking-widest text-slate-400 uppercase block mb-1">Orchestration</label>
                <div className="text-xl font-black text-slate-900 flex items-center gap-2 italic"><Repeat className="text-primary" size={20} />{task.isDaily ? 'Daily Rhythm' : 'Strategic Mission'}</div>
             </div>
          </div>
          <button onClick={() => { toggle(task.id, task); close(); }} className={cn("w-full py-5 rounded-[1.5rem] font-black text-sm uppercase tracking-widest shadow-xl transition-all", isDone ? "bg-slate-100 text-slate-400" : "bg-emerald-500 text-white shadow-emerald-500/20")}>
             {isDone ? 'Restore to Queue' : 'Complete Objective'}
          </button>
       </motion.div>
    </div>
  );
}
