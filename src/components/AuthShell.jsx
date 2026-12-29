import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, FileCheck2, Plane, MessageCircle, ArrowLeft } from 'lucide-react';
import { BRAND } from '../data/mockData';

export function AuthShell({ children, title, subtitle }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-12 bg-canvas">
      {/* Left Visual Hero Panel */}
      <div className="relative hidden overflow-hidden bg-animated-teal p-10 text-white lg:col-span-6 lg:flex lg:flex-col lg:justify-between xl:p-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full bg-brand-600/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-emerald-400/15 blur-3xl"
        />

        {/* Brand */}
        <div className="relative z-10 flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25 backdrop-blur-md">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                <circle cx="12" cy="12" r="9.5" strokeOpacity="0.45" strokeWidth="1.5" />
              </svg>
            </div>
            <div>
              <span className="block text-lg font-extrabold uppercase tracking-[0.06em]">{BRAND.name}</span>
              <span className="block text-[10px] font-semibold text-emerald-200">
                {BRAND.tagline}
              </span>
            </div>
          </Link>
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-medium backdrop-blur-md">
            Demo Preview
          </span>
        </div>

        {/* Center Floating Glass Cards Visual */}
        <div className="relative z-10 my-12 flex flex-1 flex-col items-center justify-center">
          <div className="relative h-80 w-full max-w-md">
            {/* Main Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-6 right-6 top-8 rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-xl"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-100">
                  Care Journey
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> On Track
                </span>
              </div>
              <p className="mt-3 font-display text-2xl font-medium text-white">Dhaka → Mumbai</p>
              <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/15">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '68%' }}
                  transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-gradient-to-r from-brand-600 to-emerald-300"
                />
              </div>
              <div className="mt-3 flex justify-between text-xs text-brand-100/80">
                <span>Estimate Ready</span>
                <span className="font-semibold text-white">68% Complete</span>
              </div>
            </motion.div>

            {/* Floating Pill 1 */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="animate-float-slow absolute -left-2 bottom-10 flex items-center gap-3 rounded-2xl border border-white/20 bg-white/14 px-4 py-3 shadow-xl backdrop-blur-xl"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/20 text-emerald-200">
                <FileCheck2 className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Visa Checklist</p>
                <p className="text-[11px] text-brand-100/80">3 of 4 ready</p>
              </div>
            </motion.div>

            {/* Floating Pill 2 */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="animate-float-reverse absolute -right-2 bottom-20 flex items-center gap-3 rounded-2xl border border-white/20 bg-white/14 px-4 py-3 shadow-xl backdrop-blur-xl"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-300/20 text-amber-200">
                <Plane className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Pickup Reserved</p>
                <p className="text-[11px] text-brand-100/80">CSMIA Terminal 2</p>
              </div>
            </motion.div>

            {/* Floating Pill 3 */}
            <motion.div
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="absolute right-10 top-0 flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-xl"
            >
              <MessageCircle className="h-3.5 w-3.5 text-emerald-300" />
              Coordinator Online
            </motion.div>
          </div>

          <div className="max-w-sm text-center">
            <h2 className="font-display text-3xl font-medium leading-tight text-white">
              Your entire care journey, in one calm place.
            </h2>
          </div>
        </div>

        {/* Bottom Trust Note */}
        <div className="relative z-10 flex items-center gap-2 text-xs text-brand-100/80">
          <ShieldCheck className="h-4 w-4 text-emerald-300" />
          <span>Consent-first DPDP ready · Direct hospital billing · Non-clinical facilitator</span>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6 xl:p-14">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-white px-3.5 py-2 text-xs font-semibold text-muted transition-colors hover:border-brand-700 hover:text-brand-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Public Site
          </Link>
          <span className="text-xs font-semibold text-brand-800 lg:hidden">{BRAND.name} Portal</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto my-8 w-full max-w-md"
        >
          <h1 className="font-display text-3xl font-medium text-ink sm:text-4xl">{title}</h1>
          {subtitle && <p className="mt-2 text-sm text-muted">{subtitle}</p>}
          <div className="mt-7">{children}</div>
        </motion.div>

        <p className="text-center text-[11px] text-muted">
          Prototype UI with illustrative sample data · © {new Date().getFullYear()} {BRAND.name}
        </p>
      </div>
    </div>
  );
}
