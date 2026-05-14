import { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { Target, TrendingUp, AlertCircle, Clock } from 'lucide-react';

export default function AnalyticsDashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem('user'));
  const userEmail = user?.email;

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        if (!userEmail) return;
        const response = await fetch(`http://localhost:8081/api/tasks?email=${encodeURIComponent(userEmail)}`);
        const data = await response.json();
        setTasks(data);
      } catch (error) {
        console.error("Error fetching tasks for analytics:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, [userEmail]);

  // Aggregate Data for Recharts
  const completedTasks = tasks.filter(t => t.completed).length;
  const totalTasks = tasks.length;
  const completionRate = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  // Individual task segments — each task gets its own color slice
  const pieData = tasks.map((task, index) => ({
    name: task.title || task.description || `Task ${index + 1}`,
    value: 1, // each task = equal slice
    completed: task.completed || task.isCompleted,
    category: task.category,
    index,
  }));

  // 15-color task palette — one distinct color per task slot
  const TASK_PALETTE = [
    { bg: '#3B82F6', light: '#EFF6FF', text: '#1D4ED8' }, // Blue
    { bg: '#10B981', light: '#ECFDF5', text: '#065F46' }, // Emerald
    { bg: '#8B5CF6', light: '#F5F3FF', text: '#6D28D9' }, // Purple
    { bg: '#F59E0B', light: '#FFFBEB', text: '#92400E' }, // Amber
    { bg: '#EF4444', light: '#FEF2F2', text: '#991B1B' }, // Red
    { bg: '#EC4899', light: '#FDF2F8', text: '#9D174D' }, // Pink
    { bg: '#14B8A6', light: '#F0FDFA', text: '#0F766E' }, // Teal
    { bg: '#F97316', light: '#FFF7ED', text: '#C2410C' }, // Orange
    { bg: '#6366F1', light: '#EEF2FF', text: '#4338CA' }, // Indigo
    { bg: '#84CC16', light: '#F7FEE7', text: '#3F6212' }, // Lime
    { bg: '#06B6D4', light: '#ECFEFF', text: '#0E7490' }, // Cyan
    { bg: '#A855F7', light: '#FAF5FF', text: '#7E22CE' }, // Violet
    { bg: '#F43F5E', light: '#FFF1F2', text: '#BE123C' }, // Rose
    { bg: '#22C55E', light: '#F0FDF4', text: '#166534' }, // Green
    { bg: '#EAB308', light: '#FEFCE8', text: '#854D0E' }, // Yellow
  ];

  const getColor = (name, index) => TASK_PALETTE[index % TASK_PALETTE.length].bg;
  const getLightColor = (name, index) => TASK_PALETTE[index % TASK_PALETTE.length].light;
  const getTextColor = (name, index) => TASK_PALETTE[index % TASK_PALETTE.length].text;

  // Custom label for pie slices
  const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, name, percent }) => {
    if (percent < 0.06) return null; // skip tiny slices
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);
    return (
      <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central"
        style={{ fontSize: '11px', fontWeight: 800, textShadow: '0 1px 3px rgba(0,0,0,0.4)' }}>
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  // Custom tooltip — shows task name + completion status
  const CustomPieTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const item = payload[0];
      const entry = item.payload;
      const pct = ((1 / totalTasks) * 100).toFixed(1);
      return (
        <div style={{ background: '#1e293b', border: 'none', borderRadius: '12px', padding: '10px 16px', color: 'white', fontSize: '12px', fontWeight: 700, boxShadow: '0 8px 24px rgba(0,0,0,0.2)', maxWidth: '220px' }}>
          <p style={{ margin: 0, color: item.payload.fill, fontSize: '13px', wordBreak: 'break-word' }}>{item.name}</p>
          <p style={{ margin: '4px 0 0', opacity: 0.6, fontSize: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>{entry.category}</p>
          <p style={{ margin: '6px 0 0', opacity: 0.8 }}>{entry.completed ? '✓ Completed' : '○ Pending'} &nbsp;·&nbsp; {pct}% of tasks</p>
        </div>
      );
    }
    return null;
  };

  // Mocking 7-Day Productivity Trend based on real task size (Line/Area Chart Data)
  const areaData = tasks.length === 0 ? [
    { day: 'Mon', completion: 0 },
    { day: 'Tue', completion: 0 },
    { day: 'Wed', completion: 0 },
    { day: 'Thu', completion: 0 },
    { day: 'Fri', completion: 0 },
    { day: 'Sat', completion: 0 },
    { day: 'Sun', completion: 0 }
  ] : [
    { day: 'Mon', completion: Math.min(100, Math.floor(Math.random() * 20) + 10) },
    { day: 'Tue', completion: Math.min(100, Math.floor(Math.random() * 20) + 20) },
    { day: 'Wed', completion: Math.min(100, Math.floor(Math.random() * 20) + 30) },
    { day: 'Thu', completion: Math.min(100, Math.floor(Math.random() * 20) + 40) },
    { day: 'Fri', completion: Math.min(100, Math.floor(Math.random() * 20) + 60) },
    { day: 'Sat', completion: Math.min(100, Math.floor(Math.random() * 20) + 50) },
    { day: 'Sun', completion: completionRate }
  ];

  const peakHour = tasks.length > 0 ? "09:00 AM" : "Awaiting Data";
  const missedTasks = totalTasks - completedTasks;

  return (
    <div className="p-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-indigo-500 pt-1">Analytics Hub</h2>
          <p className="text-muted-foreground mt-1 text-sm font-medium">Real-time telemetrics on your productivity and life balance.</p>
        </div>
      </div>

      {loading ? (
        <div className="h-40 flex items-center justify-center text-muted-foreground animate-pulse">Gathering intelligence...</div>
      ) : (
        <>
          {/* Top Metrics Row */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-6 bg-card border border-border/50 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
               <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4">
                 <Target className="text-blue-500" size={20} />
               </div>
               <h3 className="text-muted-foreground font-medium text-sm">Completion Rate</h3>
               <p className="text-3xl font-black mt-1 tabular-nums">{completionRate}%</p>
            </div>
            <div className="p-6 bg-card border border-border/50 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
               <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center mb-4">
                 <TrendingUp className="text-green-500" size={20} />
               </div>
               <h3 className="text-muted-foreground font-medium text-sm">Tasks Done</h3>
               <p className="text-3xl font-black mt-1 tabular-nums">{completedTasks} <span className="text-sm font-medium text-muted-foreground">/ {totalTasks}</span></p>
            </div>
            <div className="p-6 bg-card border border-border/50 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
               <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center mb-4">
                 <Clock className="text-purple-500" size={20} />
               </div>
               <h3 className="text-muted-foreground font-medium text-sm">Peak Performance</h3>
               <p className="text-2xl font-black mt-1 uppercase tracking-tighter">{peakHour}</p>
            </div>
            <div className="p-6 bg-card border border-border/50 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
               <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center mb-4">
                 <AlertCircle className="text-amber-500" size={20} />
               </div>
               <h3 className="text-muted-foreground font-medium text-sm">Pending Load</h3>
               <p className="text-3xl font-black mt-1 tabular-nums">{missedTasks}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mt-6">
            
            {/* 7-Day Trend Chart */}
            <div className="lg:col-span-3 bg-card border border-border/50 rounded-2xl p-6 shadow-sm">
              <h3 className="font-semibold text-lg mb-6">Productivity Trend (Past 7 Days)</h3>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={areaData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorCompletion" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border) / 0.5)" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px', padding: '12px' }}
                      itemStyle={{ color: 'hsl(var(--foreground))', fontWeight: 'bold' }}
                    />
                    <Area type="monotone" dataKey="completion" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorCompletion)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Life Balance Pie Chart */}
            <div className="lg:col-span-2 bg-card border border-border/50 rounded-2xl p-6 shadow-sm flex flex-col">
              <h3 className="font-semibold text-lg mb-1">Life Balance Score</h3>
              <p className="text-sm text-muted-foreground mb-4">Task distribution across categories</p>

              {pieData.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground opacity-70 gap-2">
                  <div className="w-16 h-16 rounded-full border-4 border-dashed border-border flex items-center justify-center">
                    <Target size={24} className="opacity-40" />
                  </div>
                  <p className="text-sm font-medium">No tasks yet</p>
                  <p className="text-xs opacity-60">Add tasks to see your life balance</p>
                </div>
              ) : (
                <div className="flex-1 flex flex-col">
                  {/* Pie chart with center label */}
                  <div className="relative" style={{ height: '220px' }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="50%"
                          innerRadius={55}
                          outerRadius={88}
                          paddingAngle={3}
                          dataKey="value"
                          stroke="none"
                          labelLine={false}
                          label={renderCustomLabel}
                        >
                          {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={getColor(entry.name, index)} />
                          ))}
                        </Pie>
                        <Tooltip content={<CustomPieTooltip />} />
                      </PieChart>
                    </ResponsiveContainer>
                    {/* Center label */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-3xl font-black text-foreground">{totalTasks}</span>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Tasks</span>
                    </div>
                  </div>

                  {/* Rich color-coded legend — per task */}
                  <div className="mt-4 grid grid-cols-1 gap-2 max-h-48 overflow-y-auto pr-1">
                    {pieData.map((entry, index) => {
                      const bg = getLightColor(entry.name, index);
                      const color = getColor(entry.name, index);
                      const textColor = getTextColor(entry.name, index);
                      return (
                        <div key={`${entry.name}-${index}`}
                          style={{ backgroundColor: bg, border: `1px solid ${color}30` }}
                          className="flex items-center justify-between px-4 py-2.5 rounded-xl transition-all hover:scale-[1.01]"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}80` }} />
                            <div className="min-w-0">
                              <span className="text-sm font-bold block truncate" style={{ color: textColor }}>{entry.name}</span>
                              <span className="text-[10px] opacity-60 font-medium">{entry.category}</span>
                            </div>
                          </div>
                          <div className="flex-shrink-0 ml-2">
                            <span className="text-[10px] font-black px-2.5 py-1 rounded-full text-white" style={{ backgroundColor: entry.completed ? '#10B981' : color }}>
                              {entry.completed ? '✓ Done' : '○ Todo'}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Completion bar at bottom */}
                  <div className="mt-4 p-4 bg-muted/30 rounded-2xl">
                    <div className="flex justify-between mb-2">
                      <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Overall Completion</span>
                      <span className="text-xs font-black text-foreground">{completionRate}%</span>
                    </div>
                    <div className="w-full h-2 bg-border rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-1000"
                        style={{ width: `${completionRate}%`, background: 'linear-gradient(90deg, #3B82F6, #8B5CF6)' }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

          </div>
        </>
      )}
    </div>
  );
}
