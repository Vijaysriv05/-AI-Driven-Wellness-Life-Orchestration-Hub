import { useState } from 'react';
import { User, Bell, Shield, LifeBuoy, Settings as SettingsIcon, Send } from 'lucide-react';
import { cn } from '../utils/cn';

export default function SettingsDashboard() {
  const [activeTab, setActiveTab] = useState('profile');
  const [supportType, setSupportType] = useState('FEEDBACK');
  const [feedback, setFeedback] = useState('');
  const [isSent, setIsSent] = useState(false);
  const user = JSON.parse(localStorage.getItem('user'));

  const handleSupportSubmit = async (e) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    
    try {
      const response = await fetch('http://localhost:8081/api/admin/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userEmail: user?.email || 'unknown',
          userName: user?.name || 'Unknown',
          type: supportType,
          message: feedback,
          status: 'PENDING'
        })
      });

      if (response.ok) {
        setFeedback('');
        setIsSent(true);
        setTimeout(() => setIsSent(false), 3000);
      }
    } catch (err) {
      console.error("Failed to send support request", err);
    }
  };

  return (
    <div className="p-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight pt-1">Settings & Support</h2>
          <p className="text-muted-foreground mt-1 text-sm font-medium">Manage your personal orchestration parameters.</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-64 space-y-2">
          <button onClick={() => setActiveTab('profile')} className={cn("w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-medium transition-colors", activeTab === 'profile' ? "bg-primary text-primary-foreground shadow-md" : "hover:bg-secondary text-muted-foreground hover:text-foreground")}>
            <User size={18} /> <span>Profile</span>
          </button>
          <button onClick={() => setActiveTab('notifications')} className={cn("w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-medium transition-colors", activeTab === 'notifications' ? "bg-primary text-primary-foreground shadow-md" : "hover:bg-secondary text-muted-foreground hover:text-foreground")}>
            <Bell size={18} /> <span>Notifications</span>
          </button>
          <button onClick={() => setActiveTab('security')} className={cn("w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-medium transition-colors", activeTab === 'security' ? "bg-primary text-primary-foreground shadow-md" : "hover:bg-secondary text-muted-foreground hover:text-foreground")}>
            <Shield size={18} /> <span>Security</span>
          </button>
          <div className="h-px bg-border/50 my-4 w-full"></div>
          <button onClick={() => setActiveTab('support')} className={cn("w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-medium transition-colors", activeTab === 'support' ? "bg-blue-500 text-white shadow-md" : "hover:bg-secondary text-muted-foreground hover:text-foreground")}>
            <LifeBuoy size={18} /> <span>Help & Feedback</span>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 bg-card border border-border/50 rounded-2xl shadow-sm p-8 min-h-[500px]">
          {activeTab === 'profile' && (
            <div className="animate-in fade-in">
              <h3 className="text-xl font-bold mb-6 flex items-center"><User className="mr-2 text-primary" /> Profile Settings</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Display Name</label>
                  <input type="text" className="w-full bg-secondary/50 border border-border/50 rounded-lg px-4 py-2" defaultValue={user?.name || ''} readOnly />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email Address</label>
                  <input type="email" className="w-full bg-secondary/50 border border-border/50 rounded-lg px-4 py-2" defaultValue={user?.email || ''} readOnly />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">AI Neural Avatar</label>
                  <div className="w-20 h-20 bg-gradient-to-tr from-primary to-accent rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                    {user?.name?.substring(0, 2).toUpperCase() || 'U'}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="animate-in fade-in">
              <h3 className="text-xl font-bold mb-6 flex items-center"><Bell className="mr-2 text-primary" /> Notification Preferences</h3>
              <div className="space-y-4">
                <label className="flex items-center justify-between p-4 bg-secondary/30 rounded-xl border border-border/50 cursor-pointer">
                   <div>
                     <p className="font-bold">AI Burnout Alerts</p>
                     <p className="text-sm text-muted-foreground">Receive critical interventions when cognitive load is high.</p>
                   </div>
                   <input type="checkbox" defaultChecked className="w-5 h-5 accent-primary" />
                </label>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="animate-in fade-in">
              <h3 className="text-xl font-bold mb-6 flex items-center"><Shield className="mr-2 text-primary" /> Security & Access</h3>
              <p className="text-muted-foreground mb-6">Manage your security tokens and active sessions.</p>
              <button className="px-6 py-3 bg-red-500/10 text-red-500 font-bold border border-red-500/20 rounded-xl hover:bg-red-500/20 transition-colors">
                 Force Logical Sign Out Everywhere
              </button>
            </div>
          )}

          {activeTab === 'support' && (
            <div className="animate-in fade-in">
              <h3 className="text-xl font-bold mb-6 flex items-center text-blue-500"><LifeBuoy className="mr-2" /> System Support</h3>
              <p className="text-muted-foreground mb-6 text-sm">Facing issues or have suggestions? Send a direct message to the System Admin.</p>
              
              <form onSubmit={handleSupportSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold mb-3 text-foreground">Message Type</label>
                  <div className="flex gap-6">
                    <label className="flex items-center space-x-3 cursor-pointer group">
                      <input type="radio" value="FEEDBACK" checked={supportType === 'FEEDBACK'} onChange={(e) => setSupportType(e.target.value)} className="w-4 h-4 text-primary focus:ring-primary" />
                      <span className="text-sm font-medium group-hover:text-primary transition-colors">General Feedback</span>
                    </label>
                    <label className="flex items-center space-x-3 cursor-pointer group">
                      <input type="radio" value="ISSUE" checked={supportType === 'ISSUE'} onChange={(e) => setSupportType(e.target.value)} className="w-4 h-4 text-primary focus:ring-primary" />
                      <span className="text-sm font-medium group-hover:text-red-500 transition-colors text-red-600 font-bold">Report an Issue</span>
                    </label>
                  </div>
                </div>

                <div>
                  <textarea 
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder={supportType === 'ISSUE' ? "Describe the technical problem you encountered..." : "How can we improve your experience?"}
                    rows={6}
                    className="w-full bg-secondary/30 border border-border/50 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none shadow-inner"
                    required
                  ></textarea>
                </div>
                <button type="submit" className={cn(
                  "px-8 py-3 font-bold rounded-xl shadow-lg transition-all flex items-center justify-center transform hover:scale-105 active:scale-95",
                  supportType === 'ISSUE' ? "bg-red-600 hover:bg-red-700 text-white" : "bg-blue-600 hover:bg-blue-700 text-white"
                )}>
                   <Send size={18} className="mr-2" /> {supportType === 'ISSUE' ? 'Submit Issue Report' : 'Send Feedback'}
                </button>

                {isSent && (
                  <div className="mt-4 p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 rounded-xl flex items-center font-bold animate-in fade-in zoom-in-95">
                    Transmission Successful. The Admin will review your {supportType === 'ISSUE' ? 'critical report' : 'feedback'} shortly.
                  </div>
                )}
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
