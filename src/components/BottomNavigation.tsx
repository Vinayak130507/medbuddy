import React from 'react';
import { 
  LayoutDashboard, 
  Stethoscope, 
  Pill, 
  Users, 
  Utensils, 
  HeartPulse, 
  History, 
  UserCircle 
} from 'lucide-react';
import { motion } from 'motion/react';

interface NavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const BottomNavigation: React.FC<NavProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'disease', label: 'Disease', icon: Stethoscope },
    { id: 'medicine', label: 'Medicine', icon: Pill },
    { id: 'family', label: 'Family', icon: Users },
    { id: 'diet', label: 'Diet', icon: Utensils },
    { id: 'firstaid', label: 'First Aid', icon: HeartPulse },
    { id: 'history', label: 'History', icon: History },
    { id: 'profile', label: 'Profile', icon: UserCircle },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 p-6 flex justify-center pointer-events-none">
      <div className="premium-card bg-white/90 backdrop-blur-xl border border-white/20 shadow-2xl flex items-center gap-2 p-2 pointer-events-auto rounded-full max-w-full overflow-x-auto no-scrollbar">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-3 px-6 py-3 rounded-full transition-all duration-300 group ${
                isActive ? 'text-white' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 gradient-primary rounded-full shadow-lg shadow-blue-500/20"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
              <tab.icon className={`relative z-10 w-6 h-6 transition-transform group-hover:scale-110 ${isActive ? 'scale-110' : ''}`} />
              <span className={`relative z-10 font-bold text-sm whitespace-nowrap transition-all ${isActive ? 'opacity-100 w-auto' : 'opacity-0 w-0 overflow-hidden'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
