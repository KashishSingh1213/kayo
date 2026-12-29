import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Compass, Building2, MessageCircle } from 'lucide-react';

export function NotFoundPage() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/70 blur-3xl"
      />
      <div className="relative mx-auto max-w-2xl px-4 text-center sm:px-6">
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-900 text-white shadow-xl shadow-brand-950/20"
        >
          <Compass className="h-10 w-10 text-emerald-300" />
        </motion.div>

        <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-brand-700">Error 404</p>
        <h1 className="mt-2 font-display text-4xl font-medium text-ink sm:text-5xl">
          Looks like this route took a detour.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
          The page you tried to open isn’t available. Jump back into Kayo Care’s main pathways below.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-900 px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-brand-800"
          >
            <Home className="h-4 w-4" /> Public Home
          </Link>
          <Link
            to="/hospitals"
            className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-5 py-3 text-sm font-semibold text-ink hover:border-brand-700"
          >
            <Building2 className="h-4 w-4" /> Hospitals
          </Link>
          <Link
            to="/patient/dashboard"
            className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-5 py-3 text-sm font-semibold text-ink hover:border-brand-700"
          >
            Patient Portal
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-5 py-3 text-sm font-semibold text-ink hover:border-brand-700"
          >
            <MessageCircle className="h-4 w-4" /> Contact Desk
          </Link>
        </div>
      </div>
    </section>
  );
}
