import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CarFront,
  PlaneLanding,
  PlaneTakeoff,
  Accessibility,
  CheckCircle2,
  ArrowRight,
  Clock,
  ShieldAlert,
  Languages,
  MapPin,
} from 'lucide-react';
import { TRANSPORT_OPTIONS } from '../data/mockData';
import { PAGE_HERO_IMAGES } from '../data/media';
import { PageHero, SectionHeading, DisclaimerBanner, CTASection } from '../components/ui';

const CARD_META = [
  {
    icon: PlaneLanding,
    badge: 'Arrival Transfer',
    highlights: ['Terminal 2 Meet & Greet', 'Name Board', 'Luggage Assistance'],
  },
  {
    icon: CarFront,
    badge: 'Outpatient Commute',
    highlights: ['Sedan / SUV Options', 'Timed to Clinic Slots', 'Round-Trip'],
  },
  {
    icon: Accessibility,
    badge: 'Accessible Mobility',
    highlights: ['Spacious Cabin', 'Post-Ortho Friendly', 'Pre-Booked'],
  },
  {
    icon: PlaneTakeoff,
    badge: 'Departure Transfer',
    highlights: ['Fit-to-Fly Aligned', 'Airline Wheelchair', 'Baggage Support'],
  },
];

const ARRIVAL_STEPS = [
  {
    step: '01',
    timing: '24 hrs prior',
    title: 'Pre-Arrival Confirmation',
    desc: 'Receive driver contact, vehicle number, and coordinator WhatsApp details before you board.',
    icon: Clock,
  },
  {
    step: '02',
    timing: 'At Terminal 2',
    title: 'Meet & Assist Point',
    desc: 'Driver waits at the designated arrival exit with a clear name board and luggage assistance.',
    icon: MapPin,
  },
  {
    step: '03',
    timing: 'Check-in',
    title: 'Optional Interpreter Pairing',
    desc: 'Bengali or Nepali language support can be scheduled for arrival briefings and hotel check-in.',
    icon: Languages,
  },
];

export function TransportationPage() {
  return (
    <div>
      <PageHero
        eyebrow="Airport & Hospital Transfers"
        title="Calm, punctual ground transit in Mumbai"
        description="CSMIA meet-and-greet, outpatient commutes & accessible recovery vehicles."
        breadcrumbs={[{ label: 'Transportation' }]}
        image={PAGE_HERO_IMAGES.transportation}
        actions={
          <Link
            to="/request-consultation"
            className="inline-flex items-center gap-2 rounded-xl bg-[#071F1D] px-5 py-3 text-sm font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-brand-900"
          >
            Include Transfers <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <DisclaimerBanner title="Partner-Operated Fleet Model">
          Kayo Care coordinates rides through licensed local transport partners rather than operating its own fleet.
          Non-emergency ground transfers only — medical emergencies or ambulance needs are handled directly by the
          hospital’s emergency response team.
        </DisclaimerBanner>

        {/* 2x2 Transport Service Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {TRANSPORT_OPTIONS.map((opt, idx) => {
            const meta = CARD_META[idx % CARD_META.length];
            const Icon = meta.icon;
            return (
              <motion.article
                key={opt.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="card-surface card-hover group flex flex-col overflow-hidden rounded-2xl"
              >
                <div className="h-1 w-full bg-gradient-to-r from-brand-900 via-brand-700 to-brand-500" />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-800 ring-1 ring-brand-100 transition-colors group-hover:bg-brand-900 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-brand-50 px-3 py-1 text-[11px] font-bold text-brand-900 ring-1 ring-brand-100">
                      {meta.badge}
                    </span>
                  </div>

                  <h2 className="mt-4 text-lg font-bold text-ink">{opt.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{opt.desc}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {meta.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 rounded-lg bg-canvas px-2.5 py-1 text-[11px] font-medium text-ink/85 ring-1 ring-line/80"
                      >
                        <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-5">
                    <div className="flex items-center justify-between rounded-xl bg-canvas/90 px-4 py-2.5 ring-1 ring-line/70">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                        Indicative Rate
                      </span>
                      <span className="text-xs font-bold text-brand-950">{opt.indicative}</span>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Arrival Day Experience at Mumbai Airport (CSMIA) */}
        <div className="mt-16">
          <SectionHeading
            eyebrow="Arrival Experience"
            title="Arrival Day Experience at Mumbai Airport (CSMIA)"
            description="A calm, pre-confirmed handoff from Terminal 2 arrivals to your hotel or hospital."
          />

          <div className="card-surface relative overflow-hidden rounded-3xl p-6 sm:p-8">
            <div className="relative grid gap-6 md:grid-cols-3">
              {/* Connecting line on desktop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-12 right-12 top-6 hidden h-px bg-gradient-to-r from-brand-200 via-brand-400 to-brand-200 md:block"
              />
              {ARRIVAL_STEPS.map((item) => {
                const StepIcon = item.icon;
                return (
                  <div key={item.step} className="relative flex flex-col">
                    <div className="flex items-center gap-3">
                      <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-950 text-xs font-bold text-white shadow-sm ring-4 ring-white">
                        {item.step}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-900 ring-1 ring-brand-100">
                        <StepIcon className="h-3 w-3 text-brand-700" />
                        {item.timing}
                      </span>
                    </div>

                    <div className="mt-4 flex-1 rounded-2xl bg-canvas/80 p-4 ring-1 ring-line/70">
                      <h3 className="text-base font-bold text-ink">{item.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-amber-200/80 bg-accent-soft/70 p-4 text-xs text-ink sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2.5">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <p className="leading-relaxed text-muted">
                  <strong className="font-semibold text-ink">Non-emergency transfers only:</strong> For urgent medical
                  transport or ambulance dispatch, contact the treating hospital’s emergency desk directly.
                </p>
              </div>
              <Link
                to="/request-consultation"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-brand-900 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-800"
              >
                Plan Arrival <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
