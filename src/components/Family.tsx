import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  UserPlus, 
  Mail, 
  Hash, 
  X, 
  CheckCircle2, 
  AlertCircle,
  ChevronRight,
  ShieldCheck,
  MoreVertical,
  Trash2,
  Edit2
} from 'lucide-react';
import { db, joinFamily, inviteFamilyMember } from '../firebase';
import { collection, query, where, onSnapshot } from 'firebase/firestore';

interface FamilyProps {
  user: any;
}

export const Family: React.FC<FamilyProps> = ({ user }) => {
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [option, setOption] = useState<'join' | 'invite' | null>(null);
  const [familyIdInput, setFamilyIdInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [status, setStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    if (!user.familyId) return;

    const q = query(collection(db, 'users'), where('familyId', '==', user.familyId));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const membersList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setMembers(membersList);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user.familyId]);

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionLoading(true);
    setStatus(null);
    try {
      await joinFamily(user.uid, familyIdInput.trim().toUpperCase());
      setStatus({ type: 'success', message: 'Successfully joined the family!' });
      setTimeout(() => setShowModal(false), 2000);
    } catch (err: any) {
      setStatus({ type: 'error', message: err.message || 'Failed to join family.' });
    } finally {
      setActionLoading(false);
    }
  };

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionLoading(true);
    setStatus(null);
    try {
      await inviteFamilyMember(user.email, user.familyId, emailInput.trim().toLowerCase());
      setStatus({ type: 'success', message: 'Invitation sent successfully!' });
      setEmailInput('');
      setTimeout(() => setShowModal(false), 2000);
    } catch (err: any) {
      setStatus({ type: 'error', message: 'Failed to send invitation.' });
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="p-8 pb-32 max-w-7xl mx-auto">
      <header className="flex items-center justify-between mb-12">
        <div>
          <h1 className="text-5xl font-bold text-slate-900 mb-2 tracking-tight">Family Network</h1>
          <p className="text-xl text-slate-500 font-medium">Manage your family health circle</p>
        </div>
        <button 
          onClick={() => { setShowModal(true); setOption(null); setStatus(null); }}
          className="btn-primary flex items-center gap-3 px-8 py-4 text-lg"
        >
          <UserPlus className="w-6 h-6" />
          Add Family Member
        </button>
      </header>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-24">
          <div className="w-12 h-12 border-4 border-blue-100 border-t-blue-500 rounded-full animate-spin mb-4" />
          <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">Syncing family data...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {members.map((member) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="premium-card p-8 group"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-blue-500/20">
                  {member.name.charAt(0)}
                </div>
                <button className="p-2 hover:bg-slate-50 rounded-xl transition-colors">
                  <MoreVertical className="text-slate-400 w-6 h-6" />
                </button>
              </div>
              
              <h3 className="text-2xl font-bold text-slate-900 mb-1">{member.name}</h3>
              <p className="text-slate-500 font-medium mb-6">{member.email}</p>
              
              <div className="flex items-center gap-4 pt-6 border-t border-slate-100">
                <div className="flex-1">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Role</p>
                  <span className="inline-flex items-center gap-1 text-sm font-bold text-blue-600">
                    <ShieldCheck className="w-4 h-4" />
                    {member.uid === user.uid ? 'Primary' : 'Member'}
                  </span>
                </div>
                <button className="p-3 hover:bg-slate-50 rounded-xl text-slate-400 hover:text-blue-500 transition-all">
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative premium-card max-w-lg w-full p-12 bg-white"
            >
              <button 
                onClick={() => setShowModal(false)}
                className="absolute top-8 right-8 p-2 hover:bg-slate-50 rounded-xl transition-colors"
              >
                <X className="text-slate-400 w-6 h-6" />
              </button>

              {!option ? (
                <>
                  <h2 className="text-4xl font-bold text-slate-900 mb-4">Add Family Member</h2>
                  <p className="text-slate-500 mb-12 text-lg">Choose how you want to connect with your family.</p>
                  
                  <div className="space-y-6">
                    <button
                      onClick={() => setOption('join')}
                      className="w-full premium-card p-8 flex items-center gap-6 hover:bg-blue-50 border-2 border-transparent hover:border-blue-200 transition-all group text-left"
                    >
                      <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-all">
                        <Hash className="w-8 h-8" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-slate-900">Join via Family ID</p>
                        <p className="text-slate-500 font-medium">Enter a unique ID to join an existing family circle.</p>
                      </div>
                    </button>

                    <button
                      onClick={() => setOption('invite')}
                      className="w-full premium-card p-8 flex items-center gap-6 hover:bg-purple-50 border-2 border-transparent hover:border-purple-200 transition-all group text-left"
                    >
                      <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center group-hover:bg-purple-500 group-hover:text-white transition-all">
                        <Mail className="w-8 h-8" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-slate-900">Invite via Email</p>
                        <p className="text-slate-500 font-medium">Send an invitation link to your family member's email.</p>
                      </div>
                    </button>
                  </div>
                </>
              ) : (
                <div className="space-y-8">
                  <button 
                    onClick={() => setOption(null)}
                    className="text-blue-600 font-bold flex items-center gap-2 hover:underline mb-4"
                  >
                    Back to options
                  </button>
                  
                  <h2 className="text-4xl font-bold text-slate-900">
                    {option === 'join' ? 'Join Family' : 'Invite Member'}
                  </h2>
                  
                  {status && (
                    <div className={`p-6 rounded-2xl flex items-center gap-4 ${
                      status.type === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-rose-50 text-rose-700 border border-rose-100'
                    }`}>
                      {status.type === 'success' ? <CheckCircle2 className="w-6 h-6" /> : <AlertCircle className="w-6 h-6" />}
                      <p className="font-bold">{status.message}</p>
                    </div>
                  )}

                  <form onSubmit={option === 'join' ? handleJoin : handleInvite} className="space-y-8">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                        {option === 'join' ? 'Family ID' : 'Email Address'}
                      </label>
                      <input
                        required
                        type={option === 'join' ? 'text' : 'email'}
                        placeholder={option === 'join' ? 'e.g. FH-ABC123XY' : 'family@example.com'}
                        value={option === 'join' ? familyIdInput : emailInput}
                        onChange={(e) => option === 'join' ? setFamilyIdInput(e.target.value) : setEmailInput(e.target.value)}
                        className="input-field text-xl py-4"
                      />
                    </div>
                    
                    <button
                      type="submit"
                      disabled={actionLoading}
                      className="w-full btn-primary py-4 text-xl flex items-center justify-center gap-3"
                    >
                      {actionLoading ? (
                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        option === 'join' ? 'Join Now' : 'Send Invite'
                      )}
                    </button>
                  </form>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
