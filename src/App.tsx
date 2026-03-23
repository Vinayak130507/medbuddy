/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { auth, provisionUser } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { Auth } from './components/Auth';
import { Dashboard } from './components/Dashboard';
import { Family } from './components/Family';
import { BottomNavigation } from './components/BottomNavigation';
import { motion, AnimatePresence } from 'motion/react';
import { Activity } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const userData = await provisionUser(firebaseUser);
          setUser(userData);
        } catch (err) {
          console.error("Provisioning error:", err);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-500 rounded-full animate-spin mb-6 shadow-xl shadow-blue-500/10" />
        <p className="text-slate-400 font-bold uppercase tracking-widest text-sm animate-pulse">Syncing family data...</p>
      </div>
    );
  }

  if (!user) {
    return <Auth onLogin={(userData) => setUser(userData)} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard user={user} />;
      case 'family':
        return <Family user={user} />;
      default:
        return (
          <div className="min-h-[80vh] flex flex-col items-center justify-center p-8 text-center">
            <div className="w-24 h-24 bg-blue-50 rounded-3xl flex items-center justify-center mb-8 shadow-sm">
              <Activity className="text-blue-500 w-12 h-12" />
            </div>
            <h2 className="text-4xl font-bold text-slate-900 mb-4 capitalize">{activeTab} Module</h2>
            <p className="text-xl text-slate-500 max-w-md mx-auto">
              This module is currently being optimized for your family's health profile. 
              Check back soon for AI-powered insights.
            </p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-blue-100 selection:text-blue-600">
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-400/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-400/10 blur-[120px] rounded-full" />
      </div>

      <main className="relative z-10 pt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

