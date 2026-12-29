import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ExternalLink,
  MapPin,
  Target,
  Eye,
  Heart,
  Globe2,
  Plane,
  Stethoscope,
  Building2,
  ReceiptText,
  HeartHandshake,
  ChevronRight,
  Search,
} from 'lucide-react';
import { BRAND, LAUNCH_ROADMAP, OFFICIAL_LINKS, TREATMENTS } from '../data/mockData';
import { PAGE_HERO_IMAGES, HERO_SLIDES } from '../data/media';
import { Breadcrumb, SectionHeading, CTASection } from '../components/ui';

const PILLARS = [
  {
    icon: Building2,
    title: 'Leading Hospitals & Clinics',
    desc: 'Coordinating opinions and admissions with NABH-accredited multi-speciality hospitals across Mumbai & Thane.',
    linkLabel: 'Explore hospitals',
    to: '/hospitals',
  },
  {
    icon: ReceiptText,
    title: 'Transparent Direct Billing',
    desc: 'Itemised planning estimates where you pay hospitals and suppliers directly — with zero hidden markups.',
    linkLabel: 'How billing works',
    to: '/how-it-works',
  },
  {
    icon: Plane,
    title: 'Calm Travel & Recovery Stays',
    desc: 'e-Medical Visa checklists, CSMIA Terminal 2 meet-and-greet, and recovery-friendly suites near hospitals.',
    linkLabel: 'Travel & visa guide',
    to: '/medical-visa',
  },
  {
    icon: HeartHandshake,
    title: 'Personal Coordination',
    desc: 'One dedicated coordinator from enquiry to aftercare, with Bengali, Nepali, Hindi & English support.',
    linkLabel: 'Our services',
    to: '/services',
  },
];

const QUICK_TABS = [
  { label: 'Why Kayo Care', href: '#pillars' },
  { label: 'Mission & Values', href: '#mission' },
  { label: 'Ethical Boundaries', href: '#boundaries' },
  { label: 'NABH & Roadmap', href: '#roadmap' },
];

export function AboutPage() {
  const [selectedSlug, setSelectedSlug] = useState('');
  const navigate = useNavigate();

  const handleTreatmentGo = (e) => {
    e.preventDefault();
    if (selectedSlug) {
      navigate(`/treatments/${selectedSlug}`);
    } else {
      navigate('/treatments');
    }
  };

  return (
    <div>
      {/* Hero with Organic Translucent Overlay Card (inspired by reference) */}
      <section className="relative overflow-hidden border-b border-line bg-brand-950">
        <img
          src={PAGE_HERO_IMAGES.about}
          alt="Calm international patient care coordination"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-brand-950/65 via-brand-950/25 to-transparent"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          <div className="mb-6 inline-flex rounded-full bg-white/90 px-3.5 py-1.5 backdrop-blur-md">
            <Breadcrumb items={[{ label: 'About Us' }]} />
          </div>

          <div className="grid items-end gap-8 lg:grid-cols-12">
            {/* Organic Translucent Petal/Shield Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7"
            >
              <div className="relative overflow-hidden rounded-[2.25rem] rounded-tl-[4.5rem] rounded-br-[4.5rem] border border-white/20 bg-gradient-to-br from-brand-900/92 via-brand-950/90 to-brand-800/88 p-8 text-white shadow-2xl backdrop-blur-md sm:p-11">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-emerald-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  About Kayo Care · {BRAND.location}
                </span>

                <h1 className="mt-4 font-display text-3xl font-medium leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[2.85rem]">
                  Calm, transparent care coordination in India.
                </h1>

                <p className="mt-4 max-w-xl text-sm leading-relaxed text-brand-100/90 sm:text-base">
                  Independent Medical Value Travel Facilitator in Mumbai & Thane — connecting international families
                  with leading hospitals, never practising medicine.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    to="/request-consultation"
                    className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-brand-950 shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-brand-50"
                  >
                    Find Out More <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to="/how-it-works"
                    className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                  >
                    7-Step Process
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Compact Operating Profile Card */}
            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <div className="w-full max-w-sm rounded-2xl border border-white/25 bg-white/92 p-5 text-ink shadow-xl backdrop-blur-md">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-700">
                  Operating Profile
                </p>
                <dl className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
                  <div>
                    <dt className="text-muted">Entity</dt>
                    <dd className="mt-0.5 font-semibold text-ink">LLP / Pvt Ltd (MH)</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Base Hub</dt>
                    <dd className="mt-0.5 flex items-center gap-1 font-semibold text-ink">
                      <MapPin className="h-3 w-3 shrink-0 text-brand-700" /> Mumbai & Thane
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Quality Track</dt>
                    <dd className="mt-0.5 font-semibold text-ink">NABH MVTF Prep</dd>
                  </div>
                  <div>
                    <dt className="text-muted">Privacy</dt>
                    <dd className="mt-0.5 font-semibold text-ink">DPDP 2025 Ready</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Anchor Strip (4-column bar directly below hero) */}
      <div className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-line/70 sm:grid-cols-4 sm:divide-y-0">
          {QUICK_TABS.map((tab) => (
            <a
              key={tab.href}
              href={tab.href}
              className="flex items-center justify-center gap-1.5 px-4 py-3.5 text-xs font-semibold text-muted transition-colors hover:bg-brand-50/60 hover:text-brand-900 sm:text-sm"
            >
              <span>{tab.label}</span>
              <ChevronRight className="h-3.5 w-3.5 text-brand-600" />
            </a>
          ))}
        </div>
      </div>

      {/* "Have everything you need with Kayo Care" Airy Split Showcase */}
      <section
        id="pillars"
        className="border-b border-line bg-gradient-to-b from-[#EAF4F3] via-[#F4F9F8] to-white py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left: Heading + 2x2 Circular Icon Pillars */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">
                All-in-One Facilitation
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
                Have everything you need with Kayo Care
              </h2>

              <div className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
                {PILLARS.map((item) => (
                  <div key={item.title} className="group flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-brand-200 bg-white text-brand-800 shadow-2xs transition-colors group-hover:border-brand-700 group-hover:bg-brand-900 group-hover:text-white">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-ink">{item.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-muted">{item.desc}</p>
                      <Link
                        to={item.to}
                        className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-brand-800 hover:text-brand-950"
                      >
                        {item.linkLabel} <ChevronRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Editorial Visual Showcase */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-brand-200/50 via-brand-100/30 to-transparent blur-xl"
                />
                <div className="relative overflow-hidden rounded-3xl border border-white bg-white p-2 shadow-xl">
                  <img
                    src={HERO_SLIDES[3].image}
                    alt="Doctor and patient consultation in India"
                    className="h-72 w-full rounded-2xl object-cover sm:h-80"
                  />
                  <div className="mt-2 flex items-center justify-between rounded-2xl bg-canvas px-4 py-3 text-xs">
                    <div>
                      <p className="font-bold text-ink">One Dedicated Coordinator</p>
                      <p className="text-muted">Bengali · Nepali · Hindi · English</p>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800 ring-1 ring-emerald-200">
                      Consent-First
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Treatment Finder Bar (bottom of showcase, echoing reference) */}
          <form
            onSubmit={handleTreatmentGo}
            className="mt-12 flex flex-col gap-3 rounded-2xl border border-brand-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4"
          >
            <div className="flex items-center gap-2.5">
              <Search className="h-4 w-4 shrink-0 text-brand-700" />
              <span className="font-display text-base font-medium text-ink sm:text-lg">
                Find the treatment pathway you’re looking for
              </span>
            </div>
            <div className="flex flex-1 flex-col gap-2.5 sm:max-w-md sm:flex-row">
              <select
                value={selectedSlug}
                onChange={(e) => setSelectedSlug(e.target.value)}
                aria-label="Select a treatment pathway"
                className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-brand-700 focus:bg-white focus:outline-none"
              >
                <option value="">All treatment pathways...</option>
                {TREATMENTS.map((t) => (
                  <option key={t.slug} value={t.slug}>
                    {t.name} ({t.department})
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-brand-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
              >
                Explore <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Mission, Vision & Values */}
      <section id="mission" className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              icon: Target,
              title: 'Our Mission',
              text: 'Deliver calm, transparent, one-contact medical travel coordination so international families feel supported before, during, and after treatment in India.',
            },
            {
              icon: Eye,
              title: 'Our Vision',
              text: 'Grow from a trusted Mumbai facilitator into India’s most transparent multi-city international medical value travel platform.',
            },
            {
              icon: Heart,
              title: 'Core Values',
              text: 'Honesty in billing, zero hidden markups, consent-first privacy, strict non-clinical boundaries, and human warmth.',
            },
          ].map((card) => (
            <div key={card.title} className="card-surface card-hover rounded-2xl p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-800 ring-1 ring-brand-100">
                <card.icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-medium text-ink">{card.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{card.text}</p>
            </div>
          ))}
        </div>

        {/* Why India for Medical Travel */}
        <div className="mt-14 rounded-3xl bg-brand-950 p-7 text-white sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">Why India</p>
          <h2 className="mt-2 font-display text-2xl font-medium sm:text-3xl">
            Why international patients consider India
          </h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Stethoscope,
                title: 'Tertiary Specialists',
                desc: 'Broad access to multi-speciality hospitals across major hubs like Mumbai.',
              },
              {
                icon: Globe2,
                title: 'Indicative Affordability',
                desc: 'Transparent hospital-issued estimates help families plan budgets clearly.',
              },
              {
                icon: Plane,
                title: 'e-Medical Visa Path',
                desc: 'Dedicated e-Medical & Attendant visa pathways for eligible nationalities.',
              },
              {
                icon: HeartHandshake,
                title: 'Regional Familiarity',
                desc: 'Cultural comfort and Bengali/Nepali/English support in Mumbai.',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-white/12 bg-white/6 p-5">
                <item.icon className="h-5 w-5 text-emerald-300" />
                <h3 className="mt-3 text-sm font-bold text-white">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-brand-100/80">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we do vs never do — Photo-header + Overlapping Sheet Cards */}
      <section id="boundaries" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Clear Ethical Boundaries"
          title="We coordinate healthcare. We do not practise healthcare."
          description="Trust in international medical travel begins with honesty about who does what."
        />
        <div className="grid gap-8 md:grid-cols-2">
          {/* Card 1: What Kayo Care Does */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35 }}
            className="card-surface card-hover flex flex-col overflow-hidden rounded-[2rem] border-2 border-brand-100 bg-white shadow-lg"
          >
            <div className="relative h-52 overflow-hidden">
              <img
                src={PAGE_HERO_IMAGES.services}
                alt="Dedicated medical travel coordination"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-brand-950/75 via-brand-950/25 to-transparent"
              />
              <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 text-[11px] font-bold text-brand-950 shadow-xs backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Included in Facilitation
              </span>
              <div className="absolute bottom-9 left-1/2 flex -translate-x-1/2 items-center gap-1.5">
                <span className="h-1.5 w-5 rounded-full bg-white" />
                <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
                <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
              </div>
            </div>

            <div className="relative z-10 -mt-6 flex flex-1 flex-col rounded-t-[1.75rem] bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-medium text-ink">What Kayo Care Does</h3>
                  <p className="text-xs text-muted">End-to-end non-clinical coordination</p>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm text-ink/85">
                {[
                  'Shares your medical reports with hospitals strictly after informed consent.',
                  'Coordinates doctor-reviewed opinions and written hospital estimates.',
                  'Assists with visa documentation checklists and invitation letter requests.',
                  'Arranges flights, recovery-friendly stays, airport transfers, and interpreters.',
                  'Provides one named non-clinical coordinator from enquiry to return.',
                  'Invoices coordination services separately with transparent pricing.',
                ].map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-2.5 rounded-xl bg-canvas/80 px-3.5 py-2.5 ring-1 ring-line/60"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span className="text-xs leading-relaxed sm:text-sm">{line}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                <Link
                  to="/how-it-works"
                  className="text-xs font-semibold text-muted hover:text-brand-900"
                >
                  View 7-step process
                </Link>
                <Link
                  to="/request-consultation"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-900 px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-brand-800 sm:text-sm"
                >
                  Let’s Get Started <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.article>

          {/* Card 2: What Kayo Care Never Does */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.08 }}
            className="card-surface card-hover flex flex-col overflow-hidden rounded-[2rem] border-2 border-red-100 bg-white shadow-lg"
          >
            <div className="relative h-52 overflow-hidden">
              <img
                src={PAGE_HERO_IMAGES.hospitals}
                alt="Clinical decisions remain strictly with hospital doctors"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#2A1014]/80 via-[#2A1014]/30 to-transparent"
              />
              <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 text-[11px] font-bold text-red-900 shadow-xs backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
                Strict Non-Clinical Boundary
              </span>
              <div className="absolute bottom-9 left-1/2 flex -translate-x-1/2 items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
                <span className="h-1.5 w-5 rounded-full bg-white" />
                <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
              </div>
            </div>

            <div className="relative z-10 -mt-6 flex flex-1 flex-col rounded-t-[1.75rem] bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-700 ring-1 ring-red-200">
                  <XCircle className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-medium text-ink">What Kayo Care Never Does</h3>
                  <p className="text-xs text-muted">Medical care stays solely with treating doctors</p>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm text-ink/85">
                {[
                  'Never diagnoses medical conditions or interprets diagnostic scans.',
                  'Never prescribes medication or independently recommends surgery.',
                  'Never alters, edits, or withholds original medical records.',
                  'Never guarantees medical outcomes, cures, or savings.',
                  'Never guarantees visa approvals (decided solely by Indian authorities).',
                  'Never advertises unconfirmed hospitals as official partners.',
                ].map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-2.5 rounded-xl bg-red-50/40 px-3.5 py-2.5 ring-1 ring-red-100/80"
                  >
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                    <span className="text-xs leading-relaxed sm:text-sm">{line}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                <Link
                  to="/hospitals"
                  className="text-xs font-semibold text-muted hover:text-brand-900"
                >
                  Explore hospital partners
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-canvas px-5 py-2.5 text-xs font-bold text-ink transition-all hover:border-brand-700 hover:bg-brand-50 sm:text-sm"
                >
                  Ask Our Desk <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.article>
        </div>
      </section>

      {/* NABH MVTF Preparation */}
      <section className="border-y border-line bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-900">
                <ShieldCheck className="h-3.5 w-3.5" /> Quality & Compliance Milestone
              </span>
              <h2 className="mt-3 font-display text-3xl font-medium text-ink">
                Aligning with NABH MVTF Empanelment Standards
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                The National Accreditation Board for Hospitals & Healthcare Providers (NABH) offers a dedicated
                Medical Value Travel Facilitator (MVTF) empanelment programme assessing organisational ethics,
                patient privacy, grievance handling, and documentation quality. Kayo Care prepares its internal
                operating procedures against this benchmark from day one.
              </p>
              <a
                href={OFFICIAL_LINKS.nabh}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-800 hover:underline"
              >
                Visit official NABH MVTF programme <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="lg:col-span-5">
              <div className="card-surface rounded-2xl p-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">
                  Initial Lean Team Structure
                </h3>
                <div className="mt-4 space-y-3 text-sm">
                  {[
                    ['Founder / Managing Director', 'Hospital partnerships, compliance & oversight'],
                    ['Patient Coordinator', 'Enquiries, report routing & appointment tracking'],
                    ['Travel Coordinator', 'Flights, accommodation & airport transfer network'],
                    ['Marketing & Referral Partner Lead', 'Regional awareness for BD & NP markets'],
                  ].map(([role, desc]) => (
                    <div key={role} className="rounded-xl bg-canvas p-3">
                      <p className="font-semibold text-ink">{role}</p>
                      <p className="text-xs text-muted">{desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Year Vision */}
      <section id="roadmap" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Growth Strategy"
          title="Our five-year roadmap"
          description="Growing responsibly from a lean Mumbai facilitator to a multi-city international medical travel platform."
        />
        <div className="grid gap-4 md:grid-cols-5">
          {LAUNCH_ROADMAP.map((item) => (
            <div key={item.year} className="card-surface card-hover rounded-2xl p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-700">{item.year}</p>
              <h3 className="mt-2 text-base font-semibold text-ink">{item.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-800 hover:underline"
          >
            Explore all facilitation services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
