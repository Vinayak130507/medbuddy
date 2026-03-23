import React, { useState } from 'react';
import { loginWithGoogle, provisionUser } from '../firebase';
import { motion } from 'motion/react';
import { LogIn, ShieldCheck } from 'lucide-react';

interface AuthProps {
  onLogin: (userData: any) => void;
}

export const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      const user = await loginWithGoogle();
      const userData = await provisionUser(user);
      onLogin(userData);
    } catch (err: any) {
      console.error(err);
      setError('Failed to sign in with Google. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="premium-card max-w-md w-full p-12 text-center"
      >
        <div className="w-24 h-24 gradient-primary rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-blue-500/20">
          <ShieldCheck className="text-white w-12 h-12" />
        </div>
        
        <h1 className="text-4xl font-bold mb-4 text-slate-900">Family Health Hub</h1>
        <p className="text-slate-500 mb-12 text-lg">Your family's health, synchronized and secured.</p>

        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100">
            {error}
          </div>
        )}

        <button
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full btn-primary flex items-center justify-center gap-3 py-4 text-lg"
        >
          {loading ? (
            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <LogIn className="w-6 h-6" />
              Continue with Google
            </>
          )}
        </button>
        
        <p className="mt-8 text-slate-400 text-sm">
          Secure authentication powered by Firebase
        </p>
      </motion.div>
    </div>
  );
};
