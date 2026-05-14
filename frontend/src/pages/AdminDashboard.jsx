import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Users, Activity, ShieldCheck, Database, 
  Search, Bell, Download, LifeBuoy, Gauge,
  ArrowUpRight, ArrowDownRight, MoreVertical,
  Cpu, Signal, CheckCircle, XCircle, Clock,
  UserCheck, Shield, Zap, MessageSquare,
  ChevronRight, ArrowRight
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, BarChart, Bar
} from 'recharts';

const cn = (...classes) => classes.filter(Boolean).join(' ');

const SYSTEM_TELEMETRY = [
  { time: '08:00', users: 1200, cpu: 22 },
  { time: '10:00', users: 1900, cpu: 34 },
  { time: '12:00', users: 3400, cpu: 56 },
  { time: '14:00', users: 2800, cpu: 41 },
  { time: '16:00', users: 1800, cpu: 28 },
  { time: '18:00', users: 1100, cpu: 18 },
];

const StatCard = ({ label, value, delta, icon, isPositive }) => (
  <div className="bg-white p-7 rounded-[36px] border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(37,99,235,0.08)] transition-all duration-300 group">
    <div className="flex justify-between items-start mb-6">
      <div className="p-3 bg-blue-50 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 transform group-hover:rotate-6">
        {React.cloneElement(icon, { size: 24 })}
      </div>
      <div className={cn(
        "flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded-full",
        isPositive ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
      )}>
        {isPositive ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
        {delta}
      </div>
    </div>
    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">{label}</p>
    <h4 className="text-3xl font-bold text-slate-900 tracking-tight">{value}</h4>
  </div>
);

export default function AdminDashboard() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const activeView = searchParams.get('view') || 'nexus';

  const [users, setUsers] = useState([]);
  const [performanceData, setPerformanceData] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [sysHealth, setSysHealth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const headers = { 'Authorization': `Bearer ${token}` };

      const [usersRes, performanceRes, ticketsRes, healthRes] = await Promise.all([
        fetch('http://localhost:8081/api/auth/users', { headers }),
        fetch('http://localhost:8081/api/admin/user-performance', { headers }),
        fetch('http://localhost:8081/api/admin/tickets', { headers }),
        fetch('http://localhost:8081/api/admin/system-health', { headers })
      ]);

      if (usersRes.ok) setUsers(await usersRes.json());
      if (performanceRes.ok) setPerformanceData(await performanceRes.json());
      if (ticketsRes.ok) setTickets(await ticketsRes.json());
      if (healthRes.ok) setSysHealth(await healthRes.json());
    } catch (err) {
      console.error("Neural data link failed", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, [activeView]);

  const handleStatusChange = async (userId, newStatus) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:8081/api/auth/status/${userId}`, {
        method: 'PUT',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) fetchAllData();
    } catch (err) {
      console.error("Status migration failed", err);
    }
  };

  const handleTicketAction = async (ticketId, action) => {
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`http://localhost:8081/api/admin/tickets/${ticketId}/status`, {
        method: 'PUT',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: action === 'resolve' ? 'RESOLVED' : 'DISMISSED' })
      });
      if (res.ok) fetchAllData();
    } catch (err) {
      console.error("Support protocol failed", err);
    }
  };

  const renderView = () => {
    switch(activeView) {
      case 'registry': return <RegistryView users={users} onStatusChange={handleStatusChange} query={searchQuery} />;
      case 'telemetry': return <TelemetryView performance={performanceData} health={sysHealth} loading={loading} />;
      case 'tickets': return <TicketsView tickets={tickets} onAction={handleTicketAction} loading={loading} />;
      default: return <NexusView users={users} loading={loading} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-blue-100 pb-16">
      <header className="px-10 py-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900">
            Nexus {activeView === 'nexus' ? 'Enterprise' : activeView.charAt(0).toUpperCase() + activeView.slice(1)} <span className="text-blue-600 italic">Overview</span>
          </h1>
          <p className="text-slate-500 font-medium mt-2">Neural Coordination Terminal: <span className="text-slate-900 font-bold uppercase tracking-widest text-[10px] px-3 py-1 bg-white border border-slate-100 rounded-full ml-2 shadow-sm">{activeView}</span></p>
        </div>

        <div className="flex items-center gap-4 bg-white p-2 rounded-2xl border border-slate-100 shadow-sm">
           <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={16} />
              <input 
                type="text" 
                placeholder={`Search ${activeView}...`} 
                className="pl-12 pr-6 py-3 bg-slate-50/50 border border-transparent rounded-xl text-sm w-72 focus:outline-none focus:ring-2 focus:ring-blue-600/10 focus:bg-white transition-all font-bold"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
           </div>
        </div>
      </header>

      <main className="px-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
        {renderView()}
      </main>
    </div>
  );
}

const NexusView = ({ users, loading }) => (
  <div className="space-y-10">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      <StatCard label="Total Active Souls" value={loading ? "..." : users.length} delta="+2.5%" icon={<Users />} isPositive />
      <StatCard label="Response Latency" value="38ms" delta="-4ms" icon={<Activity />} isPositive />
      <StatCard label="Sync Precision" value="99.9%" delta="+0.1%" icon={<Database />} isPositive />
      <StatCard label="Nexus Core Status" value="Stable" delta="Online" icon={<Cpu />} isPositive={true} />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
      <div className="lg:col-span-8 bg-white rounded-[36px] border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8">
        <h3 className="text-xl font-black text-slate-900 uppercase mb-8">Neural Traffic Matrix</h3>
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={SYSTEM_TELEMETRY}>
              <defs>
                <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
              <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8', fontWeight: 'bold' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94A3B8', fontWeight: 'bold' }} />
              <Tooltip />
              <Area type="monotone" dataKey="users" stroke="#2563EB" strokeWidth={4} fillOpacity={1} fill="url(#colorUsers)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="lg:col-span-4 bg-[#0B1221] rounded-[36px] shadow-2xl p-8 border border-white/5 relative overflow-hidden text-white">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 blur-[60px]" />
        <h3 className="text-xl font-black uppercase mb-8 relative z-10">System Identity List</h3>
        <div className="space-y-4 relative z-10">
          {users.slice(0, 5).map(user => (
            <div key={user.email} className="p-4 rounded-2xl bg-white/5 flex justify-between items-center group hover:bg-white/10 transition-all border border-transparent hover:border-white/10">
              <div className="flex gap-3 items-center">
                <div className="h-10 w-10 bg-blue-600/20 rounded-xl flex items-center justify-center font-black">
                   {user.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-bold text-white tracking-tight">{user.name}</p>
                  <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest">{user.role?.replace('ROLE_', '')}</p>
                </div>
              </div>
              <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.5)]" />
            </div>
          ))}
        </div>
        <button className="w-full mt-10 py-4 bg-white/5 hover:bg-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">Identity Audit History</button>
      </div>
    </div>
  </div>
);

const RegistryView = ({ users, onStatusChange, query }) => {
  const filtered = users.filter(u => u.name.toLowerCase().includes(query.toLowerCase()) || u.email.toLowerCase().includes(query.toLowerCase()));
  
  return (
    <div className="bg-white rounded-[36px] border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-10">
      <div className="flex justify-between items-center mb-12">
        <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Identity Management <span className="text-blue-600">Registry</span></h3>
        <div className="flex gap-3">
           <div className="px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-100 flex items-center gap-2 text-[10px] font-black uppercase">
             <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
             Core Synchronized
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map(user => (
          <div key={user.email} className="group p-8 rounded-[40px] border border-slate-100 bg-slate-50/30 hover:bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
             <div className="flex justify-between items-start mb-6">
                <div className="h-16 w-16 rounded-[24px] bg-blue-600 flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-blue-600/20 group-hover:scale-110 transition-transform">
                  {user.name.charAt(0)}
                </div>
                <div className="space-y-2 text-right">
                  <div className={cn(
                    "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border",
                    user.status === 'ACTIVE' ? "bg-emerald-50 text-emerald-600 border-emerald-100" : "bg-rose-50 text-rose-600 border-rose-100"
                  )}>
                    {user.status}
                  </div>
                  <div className="flex items-center gap-1.5 justify-end">
                    {user.role === 'ROLE_ADMIN' ? <Shield size={12} className="text-blue-600" /> : <UserCheck size={12} className="text-slate-400" />}
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{user.role?.replace('ROLE_', '')}</p>
                  </div>
                </div>
             </div>
             <h4 className="text-xl font-black text-slate-900 mb-1 group-hover:text-blue-600 transition-colors uppercase tracking-tight">{user.name}</h4>
             <p className="text-xs text-slate-500 font-medium mb-8 flex items-center gap-2 opacity-60">
               <span className="w-1 h-1 bg-slate-300 rounded-full" />
               {user.email}
             </p>
             
             <div className="flex gap-2">
                <button 
                  onClick={() => onStatusChange(user.id, 'ACTIVE')}
                  className={cn(
                    "flex-1 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all",
                    user.status === 'ACTIVE' ? "bg-slate-100 text-slate-400 cursor-not-allowed" : "bg-emerald-600 text-white shadow-lg shadow-emerald-600/20 hover:scale-[1.02]"
                  )}
                  disabled={user.status === 'ACTIVE'}
                >
                  Authorize 
                </button>
                <button 
                  onClick={() => onStatusChange(user.id, 'DEACTIVATED')}
                  className={cn(
                    "flex-1 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all border",
                    user.status === 'DEACTIVATED' ? "bg-slate-100 text-slate-400 border-transparent cursor-not-allowed" : "bg-white text-rose-600 border-rose-100 hover:bg-rose-600 hover:text-white"
                  )}
                  disabled={user.status === 'DEACTIVATED'}
                >
                  Suspend
                </button>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const TelemetryView = ({ performance, health, loading }) => (
  <div className="space-y-12">
    {/* SYSTEM HEALTH GRID */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
       <div className="p-10 bg-[#0B1221] rounded-[48px] shadow-2xl relative overflow-hidden group border border-white/5">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-600/20 blur-[40px] group-hover:scale-150 transition-transform duration-700" />
          <div className="flex items-center gap-3 text-blue-500 mb-6 px-1">
             <Activity size={24} />
             <span className="text-[10px] font-black uppercase tracking-widest">Global Latency</span>
          </div>
          <h4 className="text-5xl font-black text-white mb-2">{health?.latency || '38ms'}</h4>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.3em] pl-1">Prime Flow Speed</p>
       </div>
       <div className="p-10 bg-[#0B1221] rounded-[48px] shadow-2xl relative overflow-hidden group border border-white/5">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-emerald-600/20 blur-[40px] group-hover:scale-150 transition-transform duration-700" />
          <div className="flex items-center gap-3 text-emerald-500 mb-6 px-1">
             <Signal size={24} />
             <span className="text-[10px] font-black uppercase tracking-widest">Sync Precision</span>
          </div>
          <h4 className="text-5xl font-black text-white mb-2">{health?.syncRate || '99.9%'}</h4>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.3em] pl-1">Neural Data Integrity</p>
       </div>
       <div className="p-10 bg-[#2563EB] rounded-[48px] shadow-2xl relative overflow-hidden group shadow-blue-600/20">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/20 blur-[40px] group-hover:scale-150 transition-transform duration-700" />
          <div className="flex items-center gap-3 text-white/50 mb-6 px-1">
             <Zap size={24} />
             <span className="text-[10px] font-black uppercase tracking-widest">Core Power</span>
          </div>
          <h4 className="text-5xl font-black text-white mb-2">Stable</h4>
          <p className="text-[10px] text-white/40 font-bold uppercase tracking-[0.3em] pl-1">Infrastructure Load: 42%</p>
       </div>
    </div>

    {/* PERFORMANCE MATRIX TABLE */}
    <div className="bg-white rounded-[48px] border border-slate-100 shadow-[0_8px_40px_rgba(0,0,0,0.05)] overflow-hidden">
        <div className="px-10 py-10 border-b border-slate-50 flex justify-between items-center">
            <h3 className="text-2xl font-black text-slate-900 uppercase">Identity <span className="text-blue-600">Performance Matrix</span></h3>
            <button className="px-6 py-3 bg-slate-50 hover:bg-blue-600 hover:text-white transition-all text-slate-400 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-slate-100">Export Telemetry</button>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead>
                    <tr className="bg-slate-50/50">
                        <th className="px-10 py-5 text-[10px] font-bold uppercase tracking-widest text-slate-400">User Identity</th>
                        <th className="px-10 py-5 text-[10px] font-bold uppercase tracking-widest text-slate-400">Role Authority</th>
                        <th className="px-10 py-5 text-[10px] font-bold uppercase tracking-widest text-slate-400">Neural Score</th>
                        <th className="px-10 py-5 text-[10px] font-bold uppercase tracking-widest text-slate-400">Completed Tasks</th>
                        <th className="px-10 py-5 text-[10px] font-bold uppercase tracking-widest text-slate-400">Identity Status</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                    {performance.map((user, idx) => (
                        <tr key={user.email} className="hover:bg-slate-50/50 transition-colors group">
                            <td className="px-10 py-7">
                                <div className="flex items-center gap-4">
                                    <div className="h-12 w-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-black text-base group-hover:scale-110 transition-transform">
                                        {user.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="text-base font-black text-slate-900 uppercase tracking-tight">{user.name}</p>
                                        <p className="text-xs text-slate-400 font-medium">{user.email}</p>
                                    </div>
                                </div>
                            </td>
                            <td className="px-10 py-7">
                                <span className={cn(
                                    "px-4 py-1.5 rounded-xl text-[10px] font-black tracking-widest uppercase",
                                    user.role === 'ROLE_ADMIN' ? "bg-blue-600/10 text-blue-600" : "bg-slate-100 text-slate-500"
                                )}>
                                    {user.role?.replace('ROLE_', '')}
                                </span>
                            </td>
                            <td className="px-10 py-7">
                                <p className="text-lg font-black text-slate-900 group-hover:text-blue-600 transition-colors">{user.score || '750'}</p>
                            </td>
                            <td className="px-10 py-7">
                                <div className="flex items-center gap-2">
                                    <span className="text-base font-black text-slate-700">{user.tasks || '0'}</span>
                                    <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-blue-600 rounded-full" style={{ width: `${Math.min((user.tasks || 0) * 10, 100)}%` }} />
                                    </div>
                                </div>
                            </td>
                            <td className="px-10 py-7">
                                <div className="flex items-center gap-2">
                                    <div className={cn("w-2 h-2 rounded-full", user.status === 'ACTIVE' ? "bg-emerald-500" : "bg-rose-500")} />
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">{user.status}</span>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
  </div>
);

const TicketsView = ({ tickets, onAction, loading }) => {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <div className="bg-white rounded-[48px] border border-slate-100 shadow-[0_8px_40px_rgba(0,0,0,0.05)] p-12">
      <div className="flex justify-between items-center mb-12">
         <h3 className="text-2xl font-black uppercase text-slate-900">User <span className="text-blue-600">Support Matrix</span></h3>
         <div className="flex gap-2">
            <div className="px-4 py-2 bg-rose-50 text-rose-600 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 border border-rose-100">
               {tickets.filter(t => t.status === 'PENDING' || t.status === 'OPEN').length} Unsolved Neural Loops
            </div>
         </div>
      </div>

      <div className="space-y-6">
        {tickets.filter(t => t.status !== 'RESOLVED').length === 0 ? (
          <div className="p-20 text-center space-y-6">
             <div className="w-24 h-24 bg-emerald-50 rounded-[32px] flex items-center justify-center mx-auto text-emerald-500 animate-bounce">
                <CheckCircle size={48} />
             </div>
             <div>
                <p className="text-2xl font-black text-slate-900 uppercase">Neural Harmony Restored</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.3em] mt-2">Zero pending support requests detected</p>
             </div>
          </div>
        ) : tickets.filter(t => t.status !== 'RESOLVED').map(ticket => (
          <div key={ticket.id} className="group rounded-[40px] border border-slate-50 transition-all duration-500">
             <div 
               onClick={() => setExpandedId(expandedId === ticket.id ? null : ticket.id)}
               className="p-8 bg-slate-50/50 hover:bg-white cursor-pointer transition-all flex items-center justify-between rounded-[40px] group-hover:shadow-2xl overflow-hidden relative"
             >
                <div className="flex items-center gap-8 relative z-10">
                   <div className="h-16 w-16 bg-white rounded-3xl border border-slate-100 flex items-center justify-center text-blue-600 shadow-sm group-hover:scale-110 transition-transform">
                      <MessageSquare size={28} />
                   </div>
                   <div>
                      <div className="flex items-center gap-3 mb-1">
                         <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{ticket.type} loop</p>
                         <span className="px-2 py-0.5 bg-rose-50 text-rose-600 rounded-full text-[9px] font-black uppercase">{ticket.priority || 'URGENT'}</span>
                      </div>
                      <h4 className="text-xl font-black text-slate-900 uppercase tracking-tighter">{ticket.description}</h4>
                      <p className="text-xs text-slate-500 font-medium">Initiated by: <span className="font-bold text-slate-700">{ticket.userEmail}</span></p>
                   </div>
                </div>
                <div className="flex items-center gap-4 relative z-10">
                   <ChevronRight className={cn("text-slate-300 transition-transform duration-500", expandedId === ticket.id && "rotate-90 text-blue-600")} size={24} />
                </div>
             </div>

             {expandedId === ticket.id && (
                <div className="p-10 bg-white border-t border-slate-50 animate-in slide-in-from-top-4 duration-300 rounded-b-[40px]">
                   <div className="bg-slate-50 rounded-[32px] p-8 mb-8 border border-slate-100">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Detailed User Feedback</p>
                      <p className="text-slate-800 text-lg font-medium leading-relaxed italic">
                        "{ticket.description}. Please assist with my neural synchronization."
                      </p>
                   </div>
                   <div className="flex justify-end gap-3">
                      <button className="px-8 py-4 bg-slate-100 text-slate-500 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all">Reject Claim</button>
                      <button 
                        onClick={() => onAction(ticket.id, 'resolve')}
                        className="px-8 py-4 bg-blue-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-blue-600/20 hover:scale-105 transition-all flex items-center gap-2"
                      >
                         <ShieldCheck size={16} />
                         Neural Resolve
                      </button>
                   </div>
                </div>
             )}
          </div>
        ))}
      </div>
    </div>
  );
};
