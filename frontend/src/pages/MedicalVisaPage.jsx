import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  Check,
  FileCheck2,
  ArrowRight,
  RotateCcw,
  CheckCheck,
  Globe2,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/mockData';
import { PAGE_HERO_IMAGES } from '../data/media';
import { PageHero, SectionHeading, DisclaimerBanner, CTASection } from '../components/ui';

const CHECKLIST_ITEMS = [
  {
    text: 'Valid passport (typically 6+ months validity remaining) with blank pages',
    tag: 'Identity',
  },
  {
    text: 'Recent digital passport-size photograph matching official e-Visa specs',
    tag: 'Photo Spec',
  },
  {
    text: 'Official hospital invitation / admission letter with treatment details',
    tag: 'Hospital Letter',
  },
  {
    text: 'Relevant recent medical reports (PDF/scans) reviewed by hospital',
    tag: 'Clinical',
  },
  {
    text: 'Passport copies & photos for accompanying e-Medical Attendant(s)',
    tag: 'Attendant',
  },
  {
    text: 'Tentative travel itinerary (avoid non-refundable flights before approval)',
    tag: 'Travel',
  },
];

const VISA_STEPS = [
  {
    step: '01',
    title: 'Submit Enquiry',
    desc: 'Send requirements with informed consent to share reports.',
  },
  {
    step: '02',
    title: 'Hospital Case Review',
    desc: 'Hospital international desk reviews reports with doctors.',
  },
  {
    step: '03',
    title: 'Invitation Letter Issued',
    desc: 'Where appropriate, hospital issues the official medical letter.',
  },
  {
    step: '04',
    title: 'Official Portal Filing',
    desc: 'Patient submits e-Medical Visa application on indianvisaonline.gov.in.',
  },
  {
    step: '05',
    title: 'Travel Coordination',
    desc: 'Once approved, finalise flights, hotel stay, and airport pickup.',
  },
];

export function MedicalVisaPage() {
  const [checked, setChecked] = useState([0, 2]);

  const toggle = (idx) => {
    setChecked((prev) => (prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]));
  };

  const progress = Math.round((checked.length / CHECKLIST_ITEMS.length) * 100);
  const allReady = checked.length === CHECKLIST_ITEMS.length;

  return (
    <div>
      <PageHero
        eyebrow="e-Medical & Attendant Visa"
        title="Clear documentation support for India"
        description="Invitation letters, interactive checklist & direct link to the official Government of India e-Visa portal."
        breadcrumbs={[{ label: 'Medical Visa Assistance' }]}
        image={PAGE_HERO_IMAGES.medicalVisa}
        actions={
          <>
            <a
              href={OFFICIAL_LINKS.evisa}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#071F1D] px-5 py-3 text-sm font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-brand-900"
            >
              Official e-Visa Portal <ExternalLink className="h-4 w-4" />
            </a>
            <Link
              to="/request-consultation"
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-white/92 px-5 py-3 text-sm font-semibold text-[#071F1D] shadow-xs hover:border-[#071F1D]"
            >
              Request Assistance
            </Link>
          </>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <DisclaimerBanner title="Important Immigration Disclaimer">
          Visa approvals, processing times, and entry conditions belong exclusively to the Government of India
          immigration authorities. Kayo Care never guarantees visa approval and recommends booking flexible or
          refundable flights until your visa is granted.
        </DisclaimerBanner>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Interactive Document Readiness Dashboard */}
          <div className="card-surface overflow-hidden rounded-3xl lg:col-span-7">
            <div className="border-b border-line/70 bg-gradient-to-r from-brand-50/90 via-white to-white p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-900 text-white shadow-xs">
                    <FileCheck2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-medium text-ink sm:text-2xl">
                      Interactive Document Checklist
                    </h2>
                    <p className="text-xs text-muted">
                      Tick off items you have prepared before starting your e-Visa filing.
                    </p>
                  </div>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ring-1 ${
                    allReady
                      ? 'bg-emerald-50 text-emerald-900 ring-emerald-200'
                      : 'bg-brand-50 text-brand-900 ring-brand-100'
                  }`}
                >
                  {allReady && <Sparkles className="h-3.5 w-3.5 text-emerald-600" />}
                  {checked.length}/{CHECKLIST_ITEMS.length} ready ({progress}%)
                </span>
              </div>

              {/* Animated Progress Bar */}
              <div className="mt-5">
                <div className="h-2 w-full overflow-hidden rounded-full bg-brand-100/70">
                  <motion.div
                    className={`h-full rounded-full ${allReady ? 'bg-emerald-600' : 'bg-brand-700'}`}
                    initial={false}
                    animate={{ width: `${progress}%` }}
                    transition={{ type: 'spring', stiffness: 180, damping: 24 }}
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between text-xs text-muted">
                  <span>
                    {allReady
                      ? 'All baseline documents checked — verify nationality rules on the official portal.'
                      : 'Hospital invitation letters are requested after clinical case review.'}
                  </span>
                  <div className="flex shrink-0 items-center gap-3 pl-3">
                    {checked.length < CHECKLIST_ITEMS.length && (
                      <button
                        type="button"
                        onClick={() => setChecked(CHECKLIST_ITEMS.map((_, i) => i))}
                        className="inline-flex items-center gap-1 font-semibold text-brand-800 hover:text-brand-950"
                      >
                        <CheckCheck className="h-3.5 w-3.5" /> Check all
                      </button>
                    )}
                    {checked.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setChecked([])}
                        className="inline-flex items-center gap-1 font-semibold text-muted hover:text-ink"
                      >
                        <RotateCcw className="h-3 w-3" /> Reset
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3 p-6 sm:p-8">
              {CHECKLIST_ITEMS.map((item, idx) => {
                const done = checked.includes(idx);
                return (
                  <button
                    key={item.text}
                    type="button"
                    onClick={() => toggle(idx)}
                    className={`group flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                      done
                        ? 'border-emerald-200 bg-emerald-50/60 text-emerald-950 shadow-2xs'
                        : 'border-line bg-canvas/70 text-ink hover:border-brand-700 hover:bg-white'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                        done
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-muted/40 bg-white text-transparent group-hover:border-brand-700'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    </span>

                    <div className="flex-1">
                      <span
                        className={`block text-sm font-medium leading-snug ${
                          done ? 'line-through opacity-75' : 'text-ink'
                        }`}
                      >
                        {item.text}
                      </span>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                        done
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-white text-muted ring-1 ring-line'
                      }`}
                    >
                      {item.tag}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Connected Vertical Stepper: Typical Visa Sequence */}
          <div className="lg:col-span-5">
            <div className="card-surface flex h-full flex-col rounded-3xl p-6 sm:p-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">
                  Workflow
                </p>
                <h2 className="mt-1 font-display text-xl font-medium text-ink sm:text-2xl">
                  Typical Visa Sequence
                </h2>
                <p className="mt-1 text-xs text-muted">
                  How hospital review connects to your official e-Medical Visa filing.
                </p>
              </div>

              <ol className="relative mt-6 space-y-5 before:absolute before:bottom-5 before:left-4 before:top-5 before:w-px before:bg-brand-100">
                {VISA_STEPS.map((item) => (
                  <li key={item.step} className="relative flex gap-4">
                    <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-900 text-[11px] font-bold text-white ring-4 ring-white">
                      {item.step}
                    </span>
                    <div className="flex-1 rounded-2xl bg-canvas/80 p-3.5 ring-1 ring-line/70">
                      <p className="text-sm font-bold text-brand-950">{item.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-auto space-y-3 pt-6">
                <Link
                  to="/request-consultation"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-950 px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-brand-800"
                >
                  Start Medical Report Review <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={OFFICIAL_LINKS.evisa}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-canvas px-4 py-2.5 text-xs font-semibold text-brand-900 transition-colors hover:border-brand-700 hover:bg-white"
                >
                  Verify eligibility on indianvisaonline.gov.in <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Regional Notes */}
        <div className="mt-16">
          <SectionHeading
            eyebrow="Regional Guidance"
            title="Initial market focus: Bangladesh & Nepal"
            description="Always double-check latest bilateral entry guidelines on the official Indian visa website before travel."
          />
          <div className="grid gap-6 md:grid-cols-2">
            <div className="card-surface card-hover rounded-2xl p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-900 text-xs font-bold text-white">
                    BD
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-ink">Travellers from Bangladesh</h3>
                    <p className="text-xs font-medium text-brand-700">Direct Mumbai flight corridor</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-900 ring-1 ring-brand-100">
                  <Globe2 className="h-3 w-3" /> Bengali Support
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Bengali-speaking coordination helps review hospital invitation details, attendant passport matching,
                and realistic recovery stay durations prior to visa submission. Check current official visa category
                instructions applicable on your travel date.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {['Invitation Letter Check', 'Attendant Matching', 'Recovery Stay Planning'].map((tag) => (
                  <span key={tag} className="rounded-lg bg-canvas px-2.5 py-1 text-[11px] font-medium text-ink ring-1 ring-line">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="card-surface card-hover rounded-2xl p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-900 text-xs font-bold text-white">
                    NP
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-ink">Travellers from Nepal</h3>
                    <p className="text-xs font-medium text-brand-700">Cross-border & air arrivals</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-900 ring-1 ring-brand-100">
                  <Globe2 className="h-3 w-3" /> Nepali Support
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Carry valid government-approved identity/passport documentation as required for cross-border travel and
                hospital registration. Our coordinator shares hospital-issued appointment confirmations ahead of your
                trip to Mumbai.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {['ID & Passport Check', 'Hospital Registration', 'Pre-Arrival Confirmation'].map((tag) => (
                  <span key={tag} className="rounded-lg bg-canvas px-2.5 py-1 text-[11px] font-medium text-ink ring-1 ring-line">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-line bg-white p-4 text-xs text-muted">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <p>
              <strong className="font-semibold text-ink">Flexible bookings recommended:</strong> Avoid purchasing
              non-refundable airfare or long-stay accommodation until your e-Medical Visa and hospital admission slot
              are confirmed.
            </p>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
