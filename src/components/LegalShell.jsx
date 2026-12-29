import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, Printer, ArrowRight } from 'lucide-react';
import { Breadcrumb } from './ui';

const LEGAL_LINKS = [
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/terms-and-conditions', label: 'Terms & Conditions' },
  { to: '/refund-policy', label: 'Refund Policy' },
  { to: '/disclaimer', label: 'Disclaimer' },
  { to: '/cookie-policy', label: 'Cookie Policy' },
];

export function LegalShell({ title, subtitle, updated = 'December 2026', badge = 'Governance & Trust', icon: Icon, sections = [] }) {
  const location = useLocation();

  return (
    <div>
      {/* Header */}
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-br from-brand-50 via-white to-[#EEF5F4]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-brand-100/60 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="mb-5">
            <Breadcrumb items={[{ label: 'Legal & Policies' }, { label: title }]} />
          </div>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white px-3 py-1 text-xs font-semibold text-brand-900">
                {Icon && <Icon className="h-3.5 w-3.5 text-brand-700" />}
                {badge}
              </span>
              <h1 className="mt-4 font-display text-3xl font-medium text-ink sm:text-4xl lg:text-5xl">
                {title}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-muted">{subtitle}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-xl border border-line bg-white px-3.5 py-2 text-xs font-semibold text-muted">
                Updated: <span className="text-ink">{updated}</span>
              </span>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-white px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-700"
              >
                <Printer className="h-3.5 w-3.5" /> Print
              </button>
            </div>
          </div>

          {/* Quick Legal Switcher Pills */}
          <div className="mt-8 flex flex-wrap gap-2">
            {LEGAL_LINKS.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-brand-900 bg-brand-900 text-white'
                      : 'border-line bg-white text-muted hover:border-brand-700 hover:text-brand-900'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Body with Sticky TOC */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-5">
              <div className="card-surface rounded-2xl p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-700">On This Page</p>
                <nav className="mt-3 space-y-1.5">
                  {sections.map((sec, i) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted transition-colors hover:bg-brand-50 hover:text-brand-900"
                    >
                      <span className="font-bold text-brand-700">{String(i + 1).padStart(2, '0')}</span>
                      <span>{sec.heading}</span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="rounded-2xl border border-brand-100 bg-brand-50/80 p-5 text-xs leading-relaxed text-brand-950">
                <div className="flex items-center gap-2 font-bold">
                  <ShieldCheck className="h-4 w-4 text-brand-800" />
                  Template Draft Notice
                </div>
                <p className="mt-1.5 opacity-90">
                  Review and finalise these policies with a qualified Indian legal & privacy advisor before launching
                  live commercial operations.
                </p>
                <Link
                  to="/contact"
                  className="mt-3 inline-flex items-center gap-1 font-semibold text-brand-900 hover:underline"
                >
                  Contact Grievance Desk <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </aside>

          <div className="space-y-5 lg:col-span-8">
            {sections.map((sec, idx) => (
              <motion.article
                key={sec.id}
                id={sec.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 * idx, duration: 0.4 }}
                className="card-surface scroll-mt-24 rounded-2xl p-6 sm:p-7"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-xs font-bold text-brand-900 ring-1 ring-brand-100">
                    {idx + 1}
                  </span>
                  <h2 className="font-display text-xl font-medium text-ink sm:text-2xl">{sec.heading}</h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">{sec.body}</p>
                {sec.bullets && (
                  <ul className="mt-3 space-y-2 text-sm text-ink/85">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-700" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
