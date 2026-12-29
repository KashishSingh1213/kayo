import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileText,
  Clock,
  Sparkles,
  Upload,
  Stethoscope,
  ReceiptText,
  CarFront,
  CalendarCheck,
  ShieldCheck,
  Square,
  CheckSquare,
} from 'lucide-react';
import { TREATMENTS, HOSPITALS, DOCTORS } from '../data/mockData';
import { TREATMENT_IMAGES } from '../data/media';
import {
  PageHero,
  HospitalCard,
  DoctorCard,
  CTASection,
} from '../components/ui';
import { RadialRing } from '../components/PortalVisuals';
import { formatCurrency } from '../utils/format';

const INCLUDE_ICONS = [Stethoscope, ReceiptText, CarFront, CalendarCheck];

export function TreatmentDetailPage() {
  const { slug } = useParams();
  const [currency, setCurrency] = useState('INR');
  const [checkedReports, setCheckedReports] = useState([0]);
  const treatment = TREATMENTS.find((t) => t.slug === slug);

  if (!treatment) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl text-ink">Treatment pathway not found</h1>
        <Link to="/treatments" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-800">
          <ArrowLeft className="h-4 w-4" /> Back to treatments
        </Link>
      </div>
    );
  }

  const range = currency === 'USD' ? treatment.indicativeUsd : treatment.indicativeInr;
  const relatedHospitals = HOSPITALS.filter((h) => treatment.hospitalIds.includes(h.id));
  const relatedDoctors = DOCTORS.filter((d) => d.department === treatment.department);
  const heroImage = TREATMENT_IMAGES[treatment.slug];

  const toggleReport = (idx) => {
    setCheckedReports((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const readinessPct = Math.round(
    (checkedReports.length / Math.max(treatment.recordsNeeded.length, 1)) * 100
  );

  return (
    <div>
      <PageHero
        eyebrow={`${treatment.department} Pathway`}
        title={treatment.name}
        description={treatment.summary}
        image={heroImage}
        breadcrumbs={[
          { label: 'Treatments', to: '/treatments' },
          { label: treatment.name },
        ]}
        actions={
          <Link
            to={`/request-consultation?treatment=${encodeURIComponent(treatment.name)}`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#071F1D] px-5 py-3 text-sm font-bold text-white shadow-md hover:bg-brand-900"
          >
            Request Doctor-Reviewed Estimate <ArrowRight className="h-4 w-4" />
          </Link>
        }
        aside={
          <div className="rounded-3xl border border-white bg-white/92 p-6 shadow-xl shadow-[#071F1D]/12 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-700">Indicative Range</p>
              <div className="inline-flex rounded-lg border border-line bg-canvas p-0.5">
                {['INR', 'USD'].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCurrency(c)}
                    className={`rounded-md px-2.5 py-0.5 text-[11px] font-bold ${
                      currency === c ? 'bg-[#071F1D] text-white shadow-xs' : 'text-muted'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <p className="mt-2.5 text-2xl font-bold text-[#071F1D]">
              {formatCurrency(range[0], currency)} – {formatCurrency(range[1], currency)}
            </p>
            <p className="mt-1 text-[11px] text-muted">Hospital portion only · direct billing</p>
            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-line pt-4 text-xs">
              <div className="rounded-xl bg-canvas p-2.5">
                <span className="inline-flex items-center gap-1 text-[10px] text-muted">
                  <Clock className="h-3 w-3 text-brand-700" /> Hospital
                </span>
                <p className="mt-0.5 font-bold text-ink">{treatment.hospitalStay}</p>
              </div>
              <div className="rounded-xl bg-canvas p-2.5">
                <span className="inline-flex items-center gap-1 text-[10px] text-muted">
                  <Clock className="h-3 w-3 text-brand-700" /> Total Stay
                </span>
                <p className="mt-0.5 font-bold text-ink">{treatment.totalIndiaStay}</p>
              </div>
            </div>
          </div>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Clean Modern Assurance Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col gap-3 rounded-2xl border border-amber-200/80 bg-gradient-to-r from-[#FFF9F0] via-white to-[#EEF5F4] p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:px-5"
        >
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-accent">
              <ShieldCheck className="h-4.5 w-4.5" />
            </span>
            <p className="text-xs leading-relaxed text-[#4F320F] sm:text-sm">
              <strong className="font-bold text-[#071F1D]">Clinical Suitability & Final Quotation:</strong>{' '}
              Suitability is decided strictly by the treating doctor after reviewing current reports. Final quotes
              come directly from the hospital.
            </p>
          </div>
          <span className="shrink-0 self-start rounded-full border border-line bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#071F1D] sm:self-center">
            Direct Hospital Quote
          </span>
        </motion.div>

        {/* TWO REDESIGNED VISUAL FEATURE CARDS */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* LEFT: What Our Coordination Includes */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="card-surface flex flex-col overflow-hidden rounded-3xl lg:col-span-6"
          >
            {/* Card Accent Header */}
            <div className="flex items-center justify-between gap-3 border-b border-line bg-gradient-to-r from-brand-50 to-white px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#071F1D] text-white shadow-sm">
                  <Sparkles className="h-5 w-5 text-emerald-300" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-medium text-[#071F1D]">
                    What Our Coordination Includes
                  </h2>
                  <p className="text-[11px] font-medium text-muted">
                    End-to-end non-clinical support
                  </p>
                </div>
              </div>
              <span className="hidden rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-bold text-emerald-800 ring-1 ring-emerald-200 sm:inline-flex">
                {treatment.includes.length} Steps
              </span>
            </div>

            {/* Visual Step Tiles */}
            <div className="grid flex-1 gap-3 p-5 sm:p-6">
              {treatment.includes.map((line, idx) => {
                const Icon = INCLUDE_ICONS[idx % INCLUDE_ICONS.length];
                return (
                  <motion.div
                    key={line}
                    whileHover={{ x: 4 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                    className="group flex items-center gap-4 rounded-2xl border border-line/80 bg-canvas/70 p-4 transition-colors hover:border-brand-600/50 hover:bg-white hover:shadow-sm"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-800 shadow-xs ring-1 ring-line transition-colors group-hover:bg-[#071F1D] group-hover:text-white group-hover:ring-[#071F1D]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="flex-1 text-sm font-medium leading-snug text-ink">{line}</p>
                    <span className="text-[11px] font-bold text-brand-700/60">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            <div className="border-t border-line/70 bg-canvas/40 px-6 py-4">
              <Link
                to={`/request-consultation?treatment=${encodeURIComponent(treatment.name)}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#071F1D] py-3 text-xs font-bold text-white transition-all hover:bg-brand-900"
              >
                Start Coordination Plan <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          {/* RIGHT: Interactive Pre-Travel Reports Checklist */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="card-surface flex flex-col overflow-hidden rounded-3xl lg:col-span-6"
          >
            {/* Header with Live RadialRing Progress */}
            <div className="flex items-center justify-between gap-3 border-b border-line bg-gradient-to-r from-[#F8FBFA] to-white px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-900 ring-1 ring-brand-100">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-medium text-[#071F1D]">
                    Pre-Travel Reports Checklist
                  </h2>
                  <p className="text-[11px] font-medium text-muted">
                    Tap items you already have ready
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <RadialRing
                  value={readinessPct}
                  size={54}
                  stroke={5.5}
                  color="#0F4742"
                  trackColor="#D9EAE8"
                  textClass="text-[#071F1D]"
                />
              </div>
            </div>

            {/* Interactive Clickable Report Tiles */}
            <div className="grid flex-1 gap-3 p-5 sm:p-6">
              {treatment.recordsNeeded.map((line, idx) => {
                const done = checkedReports.includes(idx);
                return (
                  <button
                    key={line}
                    type="button"
                    onClick={() => toggleReport(idx)}
                    className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all ${
                      done
                        ? 'border-emerald-200 bg-emerald-50/75 shadow-xs'
                        : 'border-line/80 bg-canvas/70 hover:border-brand-600/50 hover:bg-white'
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        done
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white text-muted ring-1 ring-line'
                      }`}
                    >
                      {done ? (
                        <CheckSquare className="h-5 w-5" />
                      ) : (
                        <Square className="h-5 w-5" />
                      )}
                    </span>
                    <div className="flex-1">
                      <p
                        className={`text-sm font-medium leading-snug ${
                          done ? 'text-emerald-950' : 'text-ink'
                        }`}
                      >
                        {line}
                      </p>
                      <span
                        className={`mt-0.5 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider ${
                          done ? 'text-emerald-700' : 'text-muted'
                        }`}
                      >
                        {done ? (
                          <>
                            <CheckCircle2 className="h-3 w-3" /> Ready
                          </>
                        ) : (
                          'Pending'
                        )}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom Progress + Upload CTA */}
            <div className="border-t border-line/70 bg-canvas/40 px-6 py-4">
              <Link
                to={`/request-consultation?treatment=${encodeURIComponent(treatment.name)}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-brand-900/15 bg-white py-3 text-xs font-bold text-[#071F1D] shadow-xs transition-all hover:bg-brand-50"
              >
                <Upload className="h-4 w-4 text-brand-700" />
                Upload Reports ({checkedReports.length}/{treatment.recordsNeeded.length} Ready)
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Prospective Hospitals */}
        <div className="mt-14">
          <h2 className="mb-5 font-display text-2xl font-medium text-ink">
            Prospective Hospitals for {treatment.department}
          </h2>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {relatedHospitals.map((h) => (
              <HospitalCard key={h.id} hospital={h} />
            ))}
          </div>
        </div>

        {relatedDoctors.length > 0 && (
          <div className="mt-14">
            <h2 className="mb-5 font-display text-2xl font-medium text-ink">
              Illustrative Specialist Profile (Sample)
            </h2>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {relatedDoctors.map((doc) => {
                const hosp = HOSPITALS.find((h) => h.id === doc.hospitalId);
                return <DoctorCard key={doc.id} doctor={doc} hospitalName={hosp?.name || 'Mumbai Hospital'} />;
              })}
            </div>
          </div>
        )}
      </section>

      <CTASection />
    </div>
  );
}
