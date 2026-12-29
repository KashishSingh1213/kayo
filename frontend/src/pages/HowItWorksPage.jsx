import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  MessageSquareText,
  FileLock2,
  Building2,
  ReceiptText,
  PlaneTakeoff,
  HeartHandshake,
  CalendarCheck2,
  Clock,
  Sparkles,
  PhoneCall,
  ClipboardList,
  UserCheck,
  Plane,
  Globe2,
  Home,
} from 'lucide-react';
import { PROCESS_STEPS } from '../data/mockData';
import { PAGE_HERO_IMAGES } from '../data/media';
import { PageHero, SectionHeading, DisclaimerBanner, CTASection } from '../components/ui';

const STEP_META = [
  {
    phase: 'Phase 1 · Pre-Travel',
    timing: 'Day 1',
    deliverable: 'Dedicated coordinator assigned',
    icon: MessageSquareText,
  },
  {
    phase: 'Phase 1 · Pre-Travel',
    timing: 'Day 1–2',
    deliverable: 'Signed consent & encrypted upload',
    icon: FileLock2,
  },
  {
    phase: 'Phase 1 · Pre-Travel',
    timing: '2–4 Business Days',
    deliverable: 'Doctor-reviewed clinical opinion',
    icon: Building2,
  },
  {
    phase: 'Phase 1 · Pre-Travel',
    timing: 'Pre-Booking',
    deliverable: 'Itemised direct-pay estimate',
    icon: ReceiptText,
  },
  {
    phase: 'Phase 2 · Visa & Travel',
    timing: 'Upon Approval',
    deliverable: 'Invitation letter & travel checklist',
    icon: PlaneTakeoff,
  },
  {
    phase: 'Phase 3 · In-India Care',
    timing: 'Arrival – Discharge',
    deliverable: 'On-ground Mumbai coordination',
    icon: HeartHandshake,
  },
  {
    phase: 'Phase 3 · Aftercare',
    timing: 'Post-Return',
    deliverable: 'Discharge file & follow-up check-in',
    icon: CalendarCheck2,
  },
];

const PHASES = [
  {
    num: '01–04',
    title: 'Enquiry & Clinical Review',
    desc: 'Consent-first report sharing, hospital opinions, and itemised budgets before you spend on travel.',
  },
  {
    num: '05',
    title: 'Visa & Logistics Setup',
    desc: 'Hospital invitation letters, e-Medical Visa checklist, flights, accessible stays, and interpreter booking.',
  },
  {
    num: '06–07',
    title: 'Mumbai Care & Aftercare',
    desc: 'CSMIA airport pickup, outpatient & admission coordination, discharge summary, and return follow-up.',
  },
];

const INFOGRAPHIC_STEPS = [
  {
    title: 'CONTACT US',
    desc: 'Reach out via website form, WhatsApp, or email.',
    position: 'bottom',
    icon: PhoneCall,
  },
  {
    title: 'SHARE RECORDS',
    desc: 'Send health reports securely with consent for doctor review.',
    position: 'top',
    icon: ClipboardList,
  },
  {
    title: 'GET A PLAN & QUOTE',
    desc: 'Receive doctor-reviewed options & itemised estimates.',
    position: 'bottom',
    icon: UserCheck,
  },
  {
    title: 'CONFIRM YOUR VISIT',
    desc: 'We assist with visa letters, flights, stays & pickup.',
    position: 'top',
    icon: Plane,
  },
  {
    title: 'RECEIVE TREATMENT',
    desc: 'Coordinated care at leading Mumbai hospitals.',
    position: 'bottom',
    icon: Globe2,
  },
  {
    title: 'FOLLOW-UP CARE',
    desc: 'Discharge files & ongoing support after returning home.',
    position: 'top',
    icon: Home,
  },
];

export function HowItWorksPage() {
  return (
    <div>
      <PageHero
        eyebrow="Medical Tourism Process"
        title="7 steps from enquiry to aftercare"
        description="One coordinator manages every non-clinical step — before you book a single flight."
        breadcrumbs={[{ label: 'How It Works' }]}
        image={PAGE_HERO_IMAGES.howItWorks}
        actions={
          <Link
            to="/request-consultation"
            className="inline-flex items-center gap-2 rounded-xl bg-[#071F1D] px-5 py-3 text-sm font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-brand-900"
          >
            Start Step 01 <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Stethoscope Wave Journey Infographic */}
        <div className="mb-14 overflow-hidden rounded-3xl border border-brand-100 bg-gradient-to-b from-[#EFF6F8] via-[#F5FAFB] to-white p-6 shadow-sm sm:p-10">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">
              At a Glance
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-medium text-ink sm:text-3xl">
              Your complete care journey, connected
            </h2>
          </div>

          {/* Desktop Stethoscope Wave */}
          <div className="relative mt-10 hidden lg:block">
            {/* SVG Stethoscope Curve */}
            <svg
              viewBox="0 0 1100 180"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 top-1/2 h-36 w-full -translate-y-1/2"
            >
              <defs>
                <linearGradient id="stethGrad" x1="0" y1="0" x2="1100" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#0B332F" />
                  <stop offset="50%" stopColor="#14635C" />
                  <stop offset="100%" stopColor="#5E8FA0" />
                </linearGradient>
              </defs>
              {/* Earpieces */}
              <path
                d="M42 22 C42 72, 74 86, 74 86 M106 22 C106 72, 74 86, 74 86"
                stroke="#0B332F"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <circle cx="42" cy="18" r="5" fill="#0B332F" />
              <circle cx="106" cy="18" r="5" fill="#0B332F" />
              {/* Alternating Wave */}
              <path
                d="M74 86 C74 155, 200 155, 200 90 C200 25, 360 25, 360 90 C360 155, 520 155, 520 90 C520 25, 680 25, 680 90 C680 155, 840 155, 840 90 C840 25, 1000 25, 1000 90 C1000 128, 1030 142, 1052 142"
                stroke="url(#stethGrad)"
                strokeWidth="6"
                strokeLinecap="round"
              />
              {/* Chestpiece */}
              <circle cx="1064" cy="142" r="18" fill="#E6EFF2" stroke="#5E8FA0" strokeWidth="4" />
              <circle cx="1064" cy="142" r="6" fill="#5E8FA0" />
            </svg>

            <div className="relative z-10 grid grid-cols-6 gap-3 py-6">
              {INFOGRAPHIC_STEPS.map((item, idx) => {
                const Icon = item.icon;
                const isTop = item.position === 'top';
                return (
                  <div key={item.title} className="flex flex-col items-center">
                    {/* Top Callout */}
                    <div className={`mb-5 w-full ${isTop ? 'visible' : 'invisible'}`}>
                      <div className="rounded-xl border border-brand-700/35 bg-white p-3 text-center shadow-xs">
                        <p className="text-[11px] font-bold tracking-wide text-brand-900">
                          {item.title}
                        </p>
                        <p className="mt-1 text-[11px] leading-snug text-muted">{item.desc}</p>
                      </div>
                    </div>

                    {/* Center Teal Circle */}
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0E9F93] text-white shadow-md ring-4 ring-white transition-transform hover:scale-105">
                      <Icon className="h-7 w-7" />
                    </div>
                    <span className="mt-1 text-[10px] font-bold text-brand-800/70">0{idx + 1}</span>

                    {/* Bottom Callout */}
                    <div className={`mt-4 w-full ${!isTop ? 'visible' : 'invisible'}`}>
                      <div className="rounded-xl border border-brand-700/35 bg-white p-3 text-center shadow-xs">
                        <p className="text-[11px] font-bold tracking-wide text-brand-900">
                          {item.title}
                        </p>
                        <p className="mt-1 text-[11px] leading-snug text-muted">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile/Tablet Grid */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:hidden">
            {INFOGRAPHIC_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-2xl border border-brand-700/25 bg-white p-4 shadow-xs"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0E9F93] text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-wide text-brand-900">
                      0{idx + 1}. {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3-Phase Overview Strip */}
        <div className="grid gap-4 md:grid-cols-3">
          {PHASES.map((p, idx) => (
            <div
              key={p.num}
              className="card-surface relative overflow-hidden rounded-2xl p-5"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-bold text-brand-900 ring-1 ring-brand-100">
                  <Sparkles className="h-3 w-3 text-brand-700" />
                  Steps {p.num}
                </span>
                <span className="font-display text-2xl font-medium text-brand-100">0{idx + 1}</span>
              </div>
              <h2 className="mt-3 text-base font-bold text-ink">{p.title}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* 7-Step Connected Vertical Timeline */}
        <div className="mt-14">
          <SectionHeading
            eyebrow="Step-by-Step Journey"
            title="Predictable milestones with clear boundaries"
            description="Every stage is structured so your family knows what happens next, who holds your data, and what costs are paid directly."
          />

          <div className="relative space-y-5 before:absolute before:bottom-8 before:left-6 before:top-8 before:w-0.5 before:bg-gradient-to-b before:from-brand-700 before:via-brand-200 before:to-brand-100 sm:before:left-7">
            {PROCESS_STEPS.map((item, idx) => {
              const meta = STEP_META[idx] || STEP_META[0];
              const Icon = meta.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="relative flex gap-4 sm:gap-7"
                >
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-950 text-xs font-bold text-white shadow-md ring-4 ring-canvas sm:h-14 sm:w-14 sm:text-sm">
                    {item.step}
                  </div>

                  <div className="card-surface card-hover group flex-1 rounded-2xl p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-900 ring-1 ring-brand-100">
                          {meta.phase}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-canvas px-2.5 py-0.5 text-[11px] font-medium text-muted ring-1 ring-line">
                          <Clock className="h-3 w-3 text-brand-700" />
                          {meta.timing}
                        </span>
                      </div>

                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50/80 text-brand-800 ring-1 ring-brand-100 transition-colors group-hover:bg-brand-900 group-hover:text-white">
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>

                    <h3 className="mt-3 text-lg font-bold text-ink">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.desc}</p>

                    <div className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-emerald-50/80 px-2.5 py-1 text-xs font-semibold text-emerald-900 ring-1 ring-emerald-200/70">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
                      <span>Output: {meta.deliverable}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Safety & Privacy */}
        <div className="mt-16">
          <SectionHeading
            eyebrow="Safety & Privacy"
            title="Consent-first handling of every medical file"
            description="Built in readiness for India’s Digital Personal Data Protection (DPDP) Act and 2025 Rules."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {[
              [
                'Explicit Consent',
                'No report is shared with any hospital until you approve written authorisation.',
                FileLock2,
              ],
              [
                'Direct Payments',
                'Pay hospitals directly for treatment; receive official hospital invoices.',
                ReceiptText,
              ],
              [
                'Clear Boundaries',
                'Only treating doctors advise on diagnosis, surgery, or fit-to-fly timing.',
                ShieldCheck,
              ],
            ].map(([title, desc, CardIcon]) => (
              <div key={title} className="card-surface card-hover rounded-2xl p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-800 ring-1 ring-brand-100">
                  <CardIcon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-ink">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Travel Readiness Links */}
        <div className="mt-12 rounded-3xl border border-brand-100 bg-gradient-to-br from-brand-50/90 via-white to-brand-50/50 p-6 sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">
                Travel Readiness
              </p>
              <h3 className="mt-1 font-display text-xl font-medium text-brand-950">
                Explore logistics before you fly
              </h3>
            </div>
          </div>
          <div className="mt-5 grid gap-3.5 sm:grid-cols-3">
            {[
              ['/medical-visa', 'e-Medical Visa Guide', 'Checklist & official portal'],
              ['/accommodation', 'Accommodation Stays', 'Hospital-adjacent recovery stays'],
              ['/transportation', 'Airport & Local Transfers', 'CSMIA pickup & daily commutes'],
            ].map(([to, label, sub]) => (
              <Link
                key={to}
                to={to}
                className="group flex items-center justify-between rounded-2xl border border-line bg-white p-4 shadow-xs transition-all hover:-translate-y-0.5 hover:border-brand-700 hover:shadow-md"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <div>
                    <p className="text-sm font-bold text-brand-950">{label}</p>
                    <p className="text-xs text-muted">{sub}</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-brand-700 transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <DisclaimerBanner>
            Visa approvals, flight schedules, clinical reviews, and hospital slot confirmations depend on external
            authorities and hospitals. Timelines shared during planning are indicative targets.
          </DisclaimerBanner>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
