import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, CheckCircle2, ArrowLeft } from 'lucide-react';
import { AuthShell } from '../../components/AuthShell';

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSent(true);
  };

  return (
    <AuthShell
      title={sent ? 'Check your inbox' : 'Reset password'}
      subtitle={
        sent
          ? 'A demo reset link preview has been triggered for your email.'
          : 'Enter your registered email to receive a secure reset link.'
      }
    >
      {sent ? (
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="card-surface rounded-2xl p-6 text-center"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <p className="mt-4 text-sm font-semibold text-ink">{email}</p>
          <p className="mt-1 text-xs text-muted">Prototype mode — no email was actually sent.</p>
          <Link
            to="/patient/login"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-900 py-3 text-sm font-semibold text-white hover:bg-brand-800"
          >
            Back to Sign In
          </Link>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              required
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-line bg-white py-3 pl-10 pr-4 text-sm focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/15"
            />
          </div>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-900 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-800"
          >
            Send Reset Link <ArrowRight className="h-4 w-4" />
          </button>
          <Link
            to="/patient/login"
            className="inline-flex w-full items-center justify-center gap-1.5 pt-2 text-xs font-semibold text-muted hover:text-brand-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Return to login
          </Link>
        </form>
      )}
    </AuthShell>
  );
}
