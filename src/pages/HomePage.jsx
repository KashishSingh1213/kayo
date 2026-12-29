import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ShieldCheck,
  ReceiptText,
  Languages,
  HeartHandshake,
  Calculator,
  ChevronDown,
  Plane,
  Quote,
} from 'lucide-react';
import {
  SERVICES,
  HOSPITALS,
  TREATMENTS,
  PROCESS_STEPS,
  PACKAGE_BREAKDOWN,
  TARGET_MARKETS,
  TESTIMONIALS,
  FAQS,
  BLOG_POSTS,
} from '../data/mockData';
import { BLOG_IMAGES, MARKET_MEDIA, SERVICE_MEDIA } from '../data/media';
import {
  SectionHeading,
  HospitalCard,
  TreatmentCard,
  DisclaimerBanner,
  CTASection,
  StatusPill,
} from '../components/ui';
import { HeroSlider } from '../components/HeroSlider';
import { CostDonutChart } from '../components/PortalVisuals';
import { ICON_MAP, formatCurrency } from '../utils/format';

const DONUT_COLORS = ['#0B332F', '#14635C', '#1E847A', '#4FA89F', '#8CC4BD', '#C77C28'];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
};

export function HomePage({ lang }) {
  const [currency, setCurrency] = useState('INR');
  const [estTreatment, setEstTreatment] = useState(TREATMENTS[0].slug);
  const [estDays, setEstDays] = useState(14);
  const [estAttendants, setEstAttendants] = useState(1);
  const [openFaq, setOpenFaq] = useState(0);

  const selectedTreatment = TREATMENTS.find((item) => item.slug === estTreatment) || TREATMENTS[0];
  const hotelNightInr = 3800;
  const hotelEstInr = estDays * hotelNightInr;
  const localTransportInr = Math.min(18000, 4000 + estDays * 650);
  const coordFeeInr = 10000;
  const flightEstInr = (1 + estAttendants) * 22000;
  const totalMinInr =
    selectedTreatment.indicativeInr[0] + hotelEstInr + localTransportInr + coordFeeInr + flightEstInr;
  const totalMaxInr =
    selectedTreatment.indicativeInr[1] + hotelEstInr + localTransportInr + coordFeeInr + flightEstInr;

  const usdRate = 83.5;
  const displayAmt = (inr) =>
    currency === 'USD' ? formatCurrency(Math.round(inr / usdRate), 'USD') : formatCurrency(inr, 'INR');

  const packageDonut = PACKAGE_BREAKDOWN.items.map((row, idx) => ({
    label: row.item.split(' (')[0],
    value: row.amount,
    color: DONUT_COLORS[idx % DONUT_COLORS.length],
    direct: row.direct,
  }));

  return (
    <div>
      {/* 1. CINEMATIC HERO SLIDER + OVERLAPPING SEARCH DOCK */}
      <HeroSlider lang={lang} />

      {/* 2. COMPACT VISUAL TRUST STRIP */}
      <section className="mx-auto max-w-7xl px-4 pb-6 pt-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {[
            { icon: ShieldCheck, title: 'NABH MVTF Aligned', sub: 'Quality track' },
            { icon: ReceiptText, title: 'Direct Hospital Pay', sub: 'Zero markups' },
            { icon: HeartHandshake, title: '1 Coordinator', sub: 'Non-clinical' },
            { icon: Languages, title: 'BD & NP Ready', sub: 'DPDP consent' },
          ].map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.06 * idx, duration: 0.4 }}
              className="card-surface flex items-center gap-3.5 rounded-2xl p-4"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-900">
                <item.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-ink">{item.title}</p>
                <p className="text-xs text-muted">{item.sub}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. POPULAR TREATMENTS — PHOTO CARDS */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <SectionHeading
          eyebrow="Specialities"
          title="Popular treatment pathways"
          action={
            <div className="flex items-center gap-3">
              <div className="inline-flex rounded-xl border border-line bg-white p-1">
                {['INR', 'USD'].map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setCurrency(code)}
                    className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                      currency === code ? 'bg-brand-900 text-white' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
              <Link
                to="/treatments"
                className="hidden items-center gap-1 text-sm font-semibold text-brand-800 hover:underline sm:inline-flex"
              >
                All <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          }
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TREATMENTS.filter((item) => item.isInitialFocus).map((tr, idx) => (
            <motion.div
              key={tr.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: 0.06 * idx, duration: 0.45 }}
            >
              <TreatmentCard treatment={tr} currency={currency} />
            </motion.div>
          ))}
        </div>
        <div className="mt-5">
          <DisclaimerBanner title="Indicative Only">
            Final medical suitability and quotations are issued directly by the hospital after doctor review.
          </DisclaimerBanner>
        </div>
      </section>

      {/* 4. VISUAL 7-STEP JOURNEY STRIP */}
      <section className="border-y border-line bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How It Works"
            title="7 steps from enquiry to aftercare"
            action={
              <Link
                to="/how-it-works"
                className="inline-flex items-center gap-1 text-sm font-semibold text-brand-800 hover:underline"
              >
                Full journey <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {PROCESS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * idx, duration: 0.4 }}
                className="card-surface card-hover relative flex flex-col items-center rounded-2xl p-4 text-center"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-900 text-xs font-bold text-emerald-200 shadow-sm">
                  {item.step}
                </span>
                <h3 className="mt-3 text-xs font-bold leading-snug text-ink">{item.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROSPECTIVE HOSPITALS PHOTO SHOWCASE */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <SectionHeading
          eyebrow="Mumbai & Navi Mumbai"
          title="Featured prospective hospitals"
          action={
            <Link
              to="/hospitals"
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand-800 hover:underline"
            >
              Compare all <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {HOSPITALS.map((h, idx) => (
            <motion.div
              key={h.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: 0.06 * idx, duration: 0.45 }}
            >
              <HospitalCard hospital={h} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. INTERACTIVE BUDGET PLANNER + ANIMATED DONUT BREAKDOWN */}
      <section className="border-y border-line bg-brand-50/45 py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Calculator */}
            <motion.div {...fadeUp} className="card-surface rounded-3xl p-6 sm:p-7 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-900 text-white">
                    <Calculator className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-medium text-ink">Budget Planner</h2>
                    <p className="text-[11px] text-muted">Indicative estimate only</p>
                  </div>
                </div>
                <div className="inline-flex rounded-lg border border-line bg-canvas p-0.5">
                  {['INR', 'USD'].map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setCurrency(code)}
                      className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                        currency === code ? 'bg-white text-brand-900 shadow-xs' : 'text-muted'
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <select
                    value={estTreatment}
                    onChange={(e) => setEstTreatment(e.target.value)}
                    aria-label="Treatment Pathway"
                    className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm font-medium text-ink focus:border-brand-700 focus:bg-white focus:outline-none"
                  >
                    {TREATMENTS.map((tr) => (
                      <option key={tr.slug} value={tr.slug}>
                        {tr.name} ({tr.department})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="rounded-xl bg-canvas p-3">
                  <div className="flex justify-between text-xs font-semibold text-muted">
                    <span>Days in India</span>
                    <span className="text-brand-900">{estDays}d</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={28}
                    value={estDays}
                    onChange={(e) => setEstDays(Number(e.target.value))}
                    className="mt-2 w-full accent-brand-800"
                  />
                </div>
                <div className="rounded-xl bg-canvas p-3">
                  <div className="flex justify-between text-xs font-semibold text-muted">
                    <span>Attendants</span>
                    <span className="text-brand-900">{estAttendants}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={2}
                    value={estAttendants}
                    onChange={(e) => setEstAttendants(Number(e.target.value))}
                    className="mt-2 w-full accent-brand-800"
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-brand-950 p-5 text-white">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                    Indicative Journey Total
                  </p>
                  <p className="mt-1 text-2xl font-bold sm:text-3xl">
                    {displayAmt(totalMinInr)} – {displayAmt(totalMaxInr)}
                  </p>
                </div>
                <Link
                  to={`/request-consultation?treatment=${encodeURIComponent(selectedTreatment.name)}`}
                  className="rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-brand-950 transition-transform hover:-translate-y-0.5"
                >
                  Request Quote
                </Link>
              </div>
            </motion.div>

            {/* Visual Donut Breakdown */}
            <motion.div
              {...fadeUp}
              className="card-surface flex flex-col justify-between rounded-3xl p-6 sm:p-7 lg:col-span-5"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-medium text-ink">Transparent Split</h3>
                <StatusPill variant="teal">Example</StatusPill>
              </div>

              <div className="my-5 flex flex-col items-center gap-5 sm:flex-row">
                <CostDonutChart data={packageDonut} size={156} stroke={20} />
                <div className="w-full space-y-2 text-xs">
                  {packageDonut.map((row) => (
                    <div key={row.label} className="flex items-center justify-between gap-2">
                      <span className="inline-flex min-w-0 items-center gap-2 text-muted">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: row.color }}
                        />
                        <span className="truncate">{row.label}</span>
                      </span>
                      <span className="shrink-0 font-bold text-ink">
                        {formatCurrency(row.value, 'INR')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-[11px] text-muted">
                * Hypothetical ₹2,00,000 illustration — hospital & stay paid directly.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. 10-SERVICE COMPACT ICON GRID */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <SectionHeading
          eyebrow="Complete Package"
          title="Everything handled beyond the clinic"
          action={
            <Link to="/services" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-800 hover:underline">
              Explore services <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {SERVICES.map((srv, idx) => {
            const Icon = ICON_MAP[srv.icon] || HeartHandshake;
            const meta = SERVICE_MEDIA[srv.id];
            return (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.035 * idx, duration: 0.38 }}
              >
                <Link
                  to={meta?.to || '/services'}
                  className="card-surface group flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-brand-600/60 hover:shadow-lg hover:shadow-[#071F1D]/10"
                >
                  <div className="relative h-24 overflow-hidden bg-brand-50">
                    <img
                      src={meta?.image}
                      alt={srv.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071F1D]/55 via-transparent to-transparent" />
                    <span className="absolute left-2.5 bottom-2 flex h-7 w-7 items-center justify-center rounded-lg bg-white/95 text-[#071F1D] shadow-sm">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span className="absolute right-2.5 top-2 text-[10px] font-bold text-white/90 drop-shadow-sm">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="flex flex-1 items-center justify-between gap-2 px-3.5 py-3">
                    <h3 className="text-xs font-bold leading-snug text-ink group-hover:text-brand-800">
                      {srv.title}
                    </h3>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-brand-900" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 8. VISUAL INTERNATIONAL CORRIDORS */}
      <section className="border-y border-line bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Regional Corridors"
            title="Focused markets, warm language support"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TARGET_MARKETS.map((m, idx) => {
              const media = MARKET_MEDIA[m.country];
              return (
                <motion.div
                  key={m.country}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.06 * idx, duration: 0.45 }}
                  className="group relative h-64 overflow-hidden rounded-3xl shadow-md"
                >
                  <img
                    src={media?.image}
                    alt={m.country}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071F1D]/90 via-[#071F1D]/30 to-transparent" />
                  <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-brand-950 backdrop-blur-sm">
                      <Plane className="h-3 w-3 text-brand-700" /> {media?.route}
                    </span>
                    <StatusPill variant={m.phase.includes('Initial') ? 'emerald' : 'neutral'}>
                      {m.phase.includes('Initial') ? 'Launch' : 'Next'}
                    </StatusPill>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-display text-2xl font-medium">{m.country}</h3>
                    <p className="mt-0.5 text-xs font-medium text-emerald-200">{m.language}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. PATIENT SCENARIOS + VISUAL GUIDES + COMPACT FAQ */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <figure key={item.id} className="card-surface flex flex-col rounded-3xl p-6">
              <div className="flex items-center justify-between">
                <Quote className="h-6 w-6 text-brand-600/50" />
                <StatusPill variant="amber">Illustrative</StatusPill>
              </div>
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink/90">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-4 border-t border-line pt-3">
                <p className="text-sm font-bold text-ink">{item.country}</p>
                <p className="text-xs text-muted">{item.department}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Guides Photo Cards */}
        <div className="mt-14">
          <SectionHeading
            eyebrow="Patient Guides"
            title="Helpful reads before you fly"
            action={
              <Link to="/blog" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-800 hover:underline">
                All guides <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />
          <div className="grid gap-5 md:grid-cols-3">
            {BLOG_POSTS.slice(0, 3).map((post, idx) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="card-surface card-hover group overflow-hidden rounded-2xl"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={BLOG_IMAGES[idx]}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/92 px-2.5 py-0.5 text-[10px] font-bold text-brand-950">
                    {post.category}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="text-base font-bold leading-snug text-ink">{post.title}</h3>
                  <p className="mt-2 text-xs font-medium text-brand-700">{post.readTime} →</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Compact FAQ */}
        <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">FAQs</p>
            <h2 className="mt-2 font-display text-3xl font-medium text-ink">Quick answers</h2>
            <Link
              to="/faq"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-800 hover:underline"
            >
              View all FAQs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="space-y-2.5 lg:col-span-8">
            {FAQS.slice(0, 4).map((faq, idx) => (
              <div key={faq.q} className="card-surface overflow-hidden rounded-xl">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left text-sm font-semibold text-ink"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-brand-800 transition-transform ${
                      openFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="border-t border-line/70 px-5 py-3.5 text-sm leading-relaxed text-muted">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
