import React from 'react';
import { motion } from 'motion/react';
import { 
  Activity, 
  Heart, 
  Stethoscope, 
  Pill, 
  Users, 
  Utensils, 
  PlusCircle, 
  Copy, 
  CheckCircle2,
  TrendingUp,
  Calendar,
  Bell
} from 'lucide-react';

interface DashboardProps {
  user: any;
}

export const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const [copied, setCopied] = React.useState(false);

  const copyFamilyId = () => {
    navigator.clipboard.writeText(user.familyId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const stats = [
    { label: 'Family Members', value: '4', icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Health Score', value: '92%', icon: Activity, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { label: 'Active Alerts', value: '0', icon: Bell, color: 'text-amber-500', bg: 'bg-amber-50' },
  ];

  const quickActions = [
    { label: 'Symptoms', icon: Stethoscope, color: 'bg-blue-500' },
    { label: 'Medications', icon: Pill, color: 'bg-purple-500' },
    { label: 'Diet Plan', icon: Utensils, color: 'bg-emerald-500' },
    { label: 'Appointments', icon: Calendar, color: 'bg-rose-500' },
  ];

  return (
    <div className="p-8 pb-32 max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-5xl font-bold text-slate-900 mb-2 tracking-tight">Family Health Hub</h1>
          <p className="text-xl text-slate-500 font-medium">Welcome back, {user.name.split(' ')[0]}!</p>
        </div>
        
        <div className="premium-card px-8 py-4 flex items-center gap-6 bg-white/40">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Family ID</p>
            <p className="text-2xl font-mono font-bold text-blue-600 tracking-wider">{user.familyId}</p>
          </div>
          <button 
            onClick={copyFamilyId}
            className="p-3 hover:bg-blue-50 rounded-2xl transition-all active:scale-90"
          >
            {copied ? <CheckCircle2 className="text-emerald-500 w-6 h-6" /> : <Copy className="text-blue-500 w-6 h-6" />}
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="premium-card p-8 flex items-center gap-6"
          >
            <div className={`w-16 h-16 ${stat.bg} rounded-2xl flex items-center justify-center shadow-sm`}>
              <stat.icon className={`${stat.color} w-8 h-8`} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          <section>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                <TrendingUp className="text-blue-500 w-8 h-8" />
                Health Trends
              </h2>
              <button className="text-blue-600 font-bold hover:underline">View All</button>
            </div>
            <div className="premium-card p-12 h-80 flex items-center justify-center bg-slate-50/50 border-dashed border-2 border-slate-200">
              <div className="text-center">
                <Activity className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-400 font-medium">Syncing health data from connected devices...</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-3">
              <Heart className="text-rose-500 w-8 h-8" />
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {quickActions.map((action) => (
                <button
                  key={action.label}
                  className="premium-card p-8 flex flex-col items-center gap-4 hover:bg-slate-50 transition-all group"
                >
                  <div className={`w-16 h-16 ${action.color} rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-500/10 group-hover:scale-110 transition-transform`}>
                    <action.icon className="w-8 h-8" />
                  </div>
                  <span className="font-bold text-slate-700 text-sm">{action.label}</span>
                </button>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-12">
          <section>
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Recent Activity</h2>
            <div className="premium-card p-8 space-y-8">
              {[1, 2, 3].map((_, i) => (
                <div key={i} className="flex gap-4 pb-8 border-b border-slate-100 last:border-0 last:pb-0">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                    <Stethoscope className="text-blue-500 w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-800">Symptom Check</p>
                    <p className="text-sm text-slate-500 mb-1">AI analyzed symptoms for Sarah</p>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">2 hours ago</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
