import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, Sparkles, Mail, Lock } from 'lucide-react';
import { AuthShell } from '../../components/AuthShell';
import { usePortal } from '../../context/PortalContext';

export function PatientLoginPage() {
  const [email, setEmail] = useState('tanvir.rahman@example.com');
  const [password, setPassword] = useState('••••••••••');
  const [showPwd, setShowPwd] = useState(false);
  const navigate = useNavigate();
  const { setIsSignedIn } = usePortal();

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSignedIn(true);
    navigate('/patient/dashboard');
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to track your enquiries, visa checklist, and travel plan."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-muted">Email</label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-line bg-white py-3 pl-10 pr-4 text-sm text-ink transition-colors focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/15"
            />
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="text-xs font-semibold text-muted">Password</label>
            <Link to="/patient/forgot-password" className="text-xs font-semibold text-brand-800 hover:underline">
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              required
              type={showPwd ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-line bg-white py-3 pl-10 pr-11 text-sm text-ink transition-colors focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/15"
            />
            <button
              type="button"
              onClick={() => setShowPwd(!showPwd)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
              aria-label="Toggle password visibility"
            >
              {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-900 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-800"
        >
          Sign In <ArrowRight className="h-4 w-4" />
        </button>

        <div className="relative py-2 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-line" />
          </div>
          <span className="relative bg-canvas px-3 text-[11px] font-medium text-muted">or preview instantly</span>
        </div>

        <button
          type="button"
          onClick={() => {
            setIsSignedIn(true);
            navigate('/patient/dashboard');
          }}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-brand-200 bg-brand-50 py-3 text-sm font-semibold text-brand-900 transition-colors hover:bg-brand-100"
        >
          <Sparkles className="h-4 w-4 text-brand-700" /> Launch Demo Patient Dashboard
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        New patient?{' '}
        <Link to="/patient/register" className="font-semibold text-brand-800 hover:underline">
          Create account
        </Link>
      </p>
    </AuthShell>
  );
}
