import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, HeartHandshake } from 'lucide-react';
import { SERVICES, PACKAGE_BREAKDOWN } from '../data/mockData';
import { PAGE_HERO_IMAGES, SERVICE_MEDIA } from '../data/media';
import {
  PageHero,
  SectionHeading,
  DisclaimerBanner,
  CTASection,
} from '../components/ui';
import { ICON_MAP, formatCurrency } from '../utils/format';

export function ServicesPage() {
  return (
    <div>
      <PageHero
        eyebrow="Complete Coordination"
        title="One contact for your entire India care journey."
        description="Hospitals, estimates, visas, flights, recovery stays, pickups & language support."
        breadcrumbs={[{ label: 'Our Services' }]}
        image={PAGE_HERO_IMAGES.services}
        actions={
          <Link
            to="/request-consultation"
            className="inline-flex items-center gap-2 rounded-xl bg-[#071F1D] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-brand-900"
          >
            Request Plan <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {SERVICES.map((srv, idx) => {
            const Icon = ICON_MAP[srv.icon] || HeartHandshake;
            const meta = SERVICE_MEDIA[srv.id];
            return (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: 0.045 * idx, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  to={meta?.to || '/request-consultation'}
                  className="card-surface group flex h-full flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-600/60 hover:shadow-xl hover:shadow-[#071F1D]/10"
                >
                  {/* Visual Photo Header */}
                  <div className="relative h-36 overflow-hidden bg-brand-50">
                    <img
                      src={meta?.image}
                      alt={srv.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071F1D]/55 via-transparent to-black/10" />
                    <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#071F1D] shadow-xs backdrop-blur-sm">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Overlapping Icon Badge + Content */}
                  <div className="relative flex flex-1 flex-col px-4 pb-4 pt-7">
                    <div className="absolute -top-5 left-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-[#071F1D] text-white shadow-lg ring-4 ring-white transition-transform duration-300 group-hover:scale-110 group-hover:bg-brand-800">
                      <Icon className="h-4.5 w-4.5" />
                    </div>

                    <h3 className="text-[15px] font-bold leading-snug text-ink transition-colors group-hover:text-brand-800">
                      {srv.title}
                    </h3>
                    <p className="mt-1.5 flex-1 text-xs leading-relaxed text-muted">
                      {srv.short}
                    </p>

                    <span className="mt-4 inline-flex items-center gap-1 border-t border-line/70 pt-3 text-xs font-bold text-brand-900 transition-all group-hover:gap-2">
                      {meta?.cta || 'Learn More'} <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Transparent Billing Model */}
      <section className="border-y border-line bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Revenue & Payment Transparency"
            title="How our direct-payment model works"
            description="Wherever possible, you pay the hospital directly for treatment and pay travel suppliers directly. Kayo Care invoices its coordination services separately."
          />
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="card-surface overflow-hidden rounded-2xl">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-line bg-canvas text-xs uppercase tracking-wider text-muted">
                    <tr>
                      <th className="px-5 py-3.5">Expense Category</th>
                      <th className="px-5 py-3.5">Who You Pay</th>
                      <th className="px-5 py-3.5 text-right">Illustrative Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {PACKAGE_BREAKDOWN.items.map((row) => (
                      <tr key={row.item} className={row.direct ? '' : 'bg-brand-50/70 font-semibold'}>
                        <td className="px-5 py-3.5 text-ink">{row.item}</td>
                        <td className="px-5 py-3.5 text-xs text-muted">
                          {row.direct ? 'Hospital / Supplier Directly' : 'Kayo Care Invoice'}
                        </td>
                        <td className="px-5 py-3.5 text-right font-semibold text-ink">
                          {formatCurrency(row.amount, 'INR')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="border-t border-line bg-canvas font-bold text-ink">
                    <tr>
                      <td className="px-5 py-3.5" colSpan={2}>
                        Total Hypothetical Patient Expenditure
                      </td>
                      <td className="px-5 py-3.5 text-right">{formatCurrency(PACKAGE_BREAKDOWN.total, 'INR')}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
              <div className="mt-4">
                <DisclaimerBanner title="Hypothetical Example">
                  These figures demonstrate the transparent fee separation structure only. They are not actual hospital
                  quotations.
                </DisclaimerBanner>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="card-surface rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-ink">Helpful quick links</h3>
                <div className="mt-4 space-y-2.5">
                  {[
                    ['/medical-visa', 'Medical Visa Assistance', 'e-Medical Visa checklist & portal'],
                    ['/accommodation', 'Accommodation Options', 'Serviced apartments & hotels'],
                    ['/transportation', 'Transportation Services', 'Airport pickups & hospital transfers'],
                    ['/how-it-works', '7-Step Process', 'From enquiry to return follow-up'],
                  ].map(([to, title, desc]) => (
                    <Link
                      key={to}
                      to={to}
                      className="flex items-center justify-between rounded-xl border border-line bg-canvas p-3.5 transition-colors hover:border-brand-700 hover:bg-brand-50"
                    >
                      <div>
                        <p className="text-sm font-semibold text-ink">{title}</p>
                        <p className="text-xs text-muted">{desc}</p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-brand-800" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
