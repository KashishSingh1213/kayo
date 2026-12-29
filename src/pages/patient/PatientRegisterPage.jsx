import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, User, Mail, Phone, Globe2, Lock, CheckCircle2 } from 'lucide-react';
import { AuthShell } from '../../components/AuthShell';
import { usePortal } from '../../context/PortalContext';

export function PatientRegisterPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    country: 'Bangladesh',
    password: '',
    consent: true,
  });
  const navigate = useNavigate();
  const { updatePatient, setIsSignedIn } = usePortal();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.consent) return;
    const initials = form.name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('');
    updatePatient({
      name: form.name || 'New Patient',
      initials: initials || 'NP',
      email: form.email,
      phone: form.phone,
      country: form.country,
    });
    setIsSignedIn(true);
    navigate('/patient/dashboard');
  };

  return (
    <AuthShell
      title="Create patient account"
      subtitle="One secure hub for hospital quotes, documents, and travel support."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            required
            type="text"
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-xl border border-line bg-white py-3 pl-10 pr-4 text-sm focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-700/15"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              required
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl border border-line bg-white py-3 pl-10 pr-3 text-sm focus:border-brand-700 focus:outline-none"
            />
          </div>
          <div className="relative">
            <Phone className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              required
              type="tel"
              placeholder="WhatsApp / Phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full rounded-xl border border-line bg-white py-3 pl-10 pr-3 text-sm focus:border-brand-700 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="relative">
            <Globe2 className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <select
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
              className="w-full rounded-xl border border-line bg-white py-3 pl-10 pr-3 text-sm focus:border-brand-700 focus:outline-none"
            >
              <option>Bangladesh</option>
              <option>Nepal</option>
              <option>Nigeria</option>
              <option>Kenya</option>
              <option>Other</option>
            </select>
          </div>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              required
              type="password"
              placeholder="Create Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full rounded-xl border border-line bg-white py-3 pl-10 pr-3 text-sm focus:border-brand-700 focus:outline-none"
            />
          </div>
        </div>

        <label className="flex items-start gap-2.5 rounded-xl border border-line bg-white p-3 text-xs text-muted">
          <input
            required
            type="checkbox"
            checked={form.consent}
            onChange={(e) => setForm({ ...form, consent: e.target.checked })}
            className="mt-0.5 accent-brand-800"
          />
          <span>I agree to consent-first DPDP data privacy & non-clinical facilitation terms.</span>
        </label>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-900 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-800"
        >
          Create Account <ArrowRight className="h-4 w-4" />
        </button>

        <div className="flex items-center justify-center gap-4 pt-1 text-[11px] text-muted">
          <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> Free account</span>
          <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> Direct billing</span>
          <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> Zero obligation</span>
        </div>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Already registered?{' '}
        <Link to="/patient/login" className="font-semibold text-brand-800 hover:underline">
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}
