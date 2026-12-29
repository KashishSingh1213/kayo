import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Mail, ArrowRight, Sparkles, ArrowLeft } from 'lucide-react';
import { BRAND } from '../../data/mockData';

export function AdminLoginPage() {
  const [email, setEmail] = useState('admin@kayocare.example');
  const [password, setPassword] = useState('••••••••••');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/admin/dashboard');
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#071F1D] p-6 text-white">
      {/* Ambient Animated Glowing Orbs */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand-700/40 blur-3xl"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-emerald-500/30 blur-3xl"
      />

      <Link
        to="/"
        className="absolute left-6 top-6 inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-brand-100 backdrop-blur-md hover:bg-white/12"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Public Site
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md rounded-3xl border border-white/15 bg-white/8 p-8 shadow-2xl backdrop-blur-xl"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-300 to-brand-600 text-[#071F1D] shadow-md">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-medium text-white">{BRAND.name} Admin</h1>
            <p className="text-xs text-emerald-200">Operations Command Center</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-100/60" />
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-white/8 py-3 pl-10 pr-4 text-sm text-white placeholder-brand-100/40 focus:border-emerald-300 focus:outline-none"
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-100/60" />
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-white/8 py-3 pl-10 pr-4 text-sm text-white placeholder-brand-100/40 focus:border-emerald-300 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-300 to-teal-300 py-3.5 text-sm font-bold text-[#071F1D] shadow-lg transition-transform hover:-translate-y-0.5"
          >
            Enter Console <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <button
          type="button"
          onClick={() => navigate('/admin/dashboard')}
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/6 py-3 text-xs font-semibold text-white transition-colors hover:bg-white/12"
        >
          <Sparkles className="h-3.5 w-3.5 text-emerald-300" /> Quick Demo Access
        </button>

        <p className="mt-6 text-center text-[11px] text-brand-100/55">
          Prototype operations UI · Sample non-production metrics
        </p>
      </motion.div>
    </div>
  );
}
