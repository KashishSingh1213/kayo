import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  Upload,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  FileText,
  X,
  User,
  Calendar,
  Globe2,
  Languages,
  Mail,
  Phone,
  Building2,
  Stethoscope,
  Plane,
  BedDouble,
  CarFront,
  MessageCircle,
  Lock,
  Sparkles,
  ReceiptText,
} from 'lucide-react';
import { BRAND, HOSPITALS, TREATMENTS } from '../data/mockData';
import { PAGE_HERO_IMAGES } from '../data/media';
import { PageHero } from '../components/ui';
import { RadialRing } from '../components/PortalVisuals';
import { usePortal } from '../context/PortalContext';

const STEPS = [
  { num: 1, label: 'Patient Details', sub: 'Contact & language', icon: User },
  { num: 2, label: 'Medical & Reports', sub: 'Pathway & scans', icon: Stethoscope },
  { num: 3, label: 'Travel & Consent', sub: 'Logistics & DPDP', icon: ShieldCheck },
];

const COUNTRIES = [
  { name: 'Bangladesh', code: 'BD', dial: '+880' },
  { name: 'Nepal', code: 'NP', dial: '+977' },
  { name: 'Nigeria', code: 'NG', dial: '+234' },
  { name: 'Kenya', code: 'KE', dial: '+254' },
  { name: 'Other', code: 'GL', dial: '+' },
];

const LANGUAGES = ['English', 'Bengali (বাংলা)', 'Nepali (नेपाली)', 'Hindi', 'French', 'Arabic'];

const TRAVEL_WINDOWS = [
  'Urgent (2–3 weeks)',
  '1–2 months',
  '3–6 months',
  'Exploring options',
];

export function RequestConsultationPage() {
  const [params] = useSearchParams();
  const initialTreatment = params.get('treatment') || TREATMENTS[0].name;
  const initialHospital = params.get('hospital') || 'No Preference — Suggest Options';
  const initialDept = params.get('department') || '';

  const { submitEnquiry } = usePortal();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [refId, setRefId] = useState('');
  const [files, setFiles] = useState([]);
  const [form, setForm] = useState({
    patientName: '',
    age: '',
    country: 'Bangladesh',
    otherCountry: '',
    language: 'English',
    email: '',
    whatsapp: '',
    department: initialDept || 'Orthopaedics',
    treatment: initialTreatment,
    hospitalPreference: initialHospital,
    travelWindow: '1–2 months',
    attendants: '1',
    needsVisa: true,
    needsStay: true,
    needsTransfer: true,
    needsInterpreter: true,
    notes: '',
    consentShare: false,
    consentBoundary: false,
  });

  const onFileChange = (e) => {
    const picked = Array.from(e.target.files || []).map((f) => ({
      name: f.name,
      size: `${Math.max(1, Math.round(f.size / 1024))} KB`,
    }));
    setFiles((prev) => [...prev, ...picked].slice(0, 6));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.consentShare || !form.consentBoundary) return;
    setSubmitting(true);
    setSubmitError('');
    const resolvedCountry = form.country === 'Other' ? form.otherCountry.trim() || 'Other' : form.country;
    try {
      const created = await submitEnquiry({
        patientName: form.patientName.trim(),
        email: form.email.trim(),
        phone: form.whatsapp.trim(),
        country: resolvedCountry,
        preferredLanguage: form.language,
        department: form.department,
        treatmentInterest: form.treatment,
        medicalSummary: form.notes,
        consentGiven: true,
      });
      setRefId(
        created?.refCode ||
          `KC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`
      );
      setStep(4);
    } catch (err) {
      setSubmitError(err.message || 'Could not submit enquiry. Please check your details.');
    } finally {
      setSubmitting(false);
    }
  };

  const progressPct = step >= 4 ? 100 : Math.round((step / 3) * 100);
  const activeCountry = COUNTRIES.find((c) => c.name === form.country) || COUNTRIES[0];

  return (
    <div>
      <PageHero
        eyebrow="Consent-First Intake"
        title="Request a doctor-reviewed estimate"
        description="3 quick steps. Zero payment required to enquire."
        breadcrumbs={[{ label: 'Request Consultation' }]}
        image={PAGE_HERO_IMAGES.consultation}
      />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {/* Connected Visual Stepper */}
        {step < 4 && (
          <div className="mb-8 card-surface rounded-3xl p-4 sm:p-5">
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              {STEPS.map((s, idx) => {
                const Icon = s.icon;
                const active = step === s.num;
                const done = step > s.num;
                return (
                  <button
                    key={s.num}
                    type="button"
                    onClick={() => {
                      if (done) setStep(s.num);
                    }}
                    className={`relative flex items-center gap-3 rounded-2xl p-3 text-left transition-all ${
                      active
                        ? 'bg-[#071F1D] text-white shadow-md'
                        : done
                        ? 'bg-emerald-50 text-emerald-950 ring-1 ring-emerald-200 hover:bg-emerald-100/70'
                        : 'bg-canvas text-muted'
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                        active
                          ? 'bg-white/15 text-emerald-300'
                          : done
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white text-muted ring-1 ring-line'
                      }`}
                    >
                      {done ? <CheckCircle2 className="h-4.5 w-4.5" /> : <Icon className="h-4 w-4" />}
                    </span>
                    <div className="min-w-0 hidden sm:block">
                      <p className="truncate text-xs font-bold">{s.num}. {s.label}</p>
                      <p className={`truncate text-[10px] ${active ? 'text-brand-100/75' : 'text-muted'}`}>
                        {s.sub}
                      </p>
                    </div>
                    <span className="text-[11px] font-bold sm:hidden">{s.num}. {s.label.split(' ')[0]}</span>
                    {idx < STEPS.length - 1 && (
                      <span className="hidden" />
                    )}
                  </button>
                );
              })}
            </div>
            {/* Animated Track */}
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-brand-50">
              <motion.div
                initial={false}
                animate={{ width: `${(step / 3) * 100}%` }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-[#071F1D] to-emerald-500"
              />
            </div>
          </div>
        )}

        {/* Main 2-Column Visual Workspace */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* LEFT: Interactive Form Wizard */}
          <div className="card-surface rounded-3xl p-6 sm:p-8 lg:col-span-8">
            <AnimatePresence mode="wait">
              {step === 4 ? (
                <motion.div
                  key="step-done"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-6 text-center"
                >
                  <div className="mx-auto flex h-18 w-18 items-center justify-center rounded-3xl bg-emerald-100 text-emerald-700 shadow-sm">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3.5 py-1 text-xs font-bold text-[#071F1D] ring-1 ring-brand-100">
                    <Sparkles className="h-3.5 w-3.5 text-emerald-600" /> Reference ID: {refId}
                  </span>
                  <h2 className="mt-3 font-display text-3xl font-medium text-[#071F1D]">
                    Enquiry Logged (Demo)
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-sm text-muted">
                    Thank you, <strong>{form.patientName}</strong>. Your consent preferences and details for{' '}
                    <strong>{form.treatment}</strong> have been saved locally.
                  </p>

                  <div className="mx-auto mt-6 grid max-w-lg grid-cols-2 gap-3 text-left text-xs">
                    <div className="rounded-2xl bg-canvas p-3.5">
                      <span className="text-[10px] text-muted">Country & Language</span>
                      <p className="mt-0.5 font-bold text-ink">
                        {form.country === 'Other' ? form.otherCountry.trim() || 'Other' : form.country} · {form.language.split(' ')[0]}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-canvas p-3.5">
                      <span className="text-[10px] text-muted">Reports Attached</span>
                      <p className="mt-0.5 font-bold text-ink">{files.length} file(s) preview</p>
                    </div>
                    <div className="rounded-2xl bg-canvas p-3.5 sm:col-span-2">
                      <span className="text-[10px] text-muted">Hospital Preference</span>
                      <p className="mt-0.5 font-bold text-ink">{form.hospitalPreference}</p>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <Link
                      to="/patient/dashboard"
                      className="rounded-xl bg-[#071F1D] px-6 py-3 text-sm font-bold text-white hover:bg-brand-900"
                    >
                      Open Patient Portal
                    </Link>
                    <Link
                      to="/"
                      className="rounded-xl border border-line bg-white px-5 py-3 text-sm font-semibold text-ink hover:border-[#071F1D]"
                    >
                      Back to Home
                    </Link>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key={`step-${step}`}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.25 }}
                  onSubmit={handleSubmit}
                >
                  {step === 1 && (
                    <div className="space-y-6">
                      <div>
                        <h2 className="font-display text-2xl font-medium text-[#071F1D] sm:text-3xl">
                          Patient & Contact Information
                        </h2>
                        <p className="mt-1 text-xs text-muted">
                          So our coordinator can reach you in your preferred language.
                        </p>
                      </div>

                      {/* Name + Age */}
                      <div className="grid gap-4 sm:grid-cols-3">
                        <div className="sm:col-span-2">
                          <label className="mb-1.5 block text-xs font-semibold text-muted">Patient Full Name *</label>
                          <div className="relative">
                            <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-700" />
                            <input
                              required
                              type="text"
                              placeholder="e.g. Tanvir Rahman"
                              value={form.patientName}
                              onChange={(e) => setForm({ ...form, patientName: e.target.value })}
                              className="w-full rounded-xl border border-line bg-canvas py-3 pl-10 pr-4 text-sm font-medium text-ink focus:border-brand-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-700/12"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="mb-1.5 block text-xs font-semibold text-muted">Age (years)</label>
                          <div className="relative">
                            <Calendar className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-700" />
                            <input
                              type="number"
                              min={1}
                              max={120}
                              placeholder="46"
                              value={form.age}
                              onChange={(e) => setForm({ ...form, age: e.target.value })}
                              className="w-full rounded-xl border border-line bg-canvas py-3 pl-10 pr-4 text-sm font-medium text-ink focus:border-brand-700 focus:bg-white focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Visual Country Chips */}
                      <div>
                        <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-muted">
                          <Globe2 className="h-3.5 w-3.5 text-brand-700" /> Country of Residence
                        </label>
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                          {COUNTRIES.map((c) => {
                            const active = form.country === c.name;
                            return (
                              <button
                                key={c.name}
                                type="button"
                                onClick={() => setForm({ ...form, country: c.name })}
                                className={`flex flex-col items-center rounded-2xl border py-2.5 text-xs font-semibold transition-all ${
                                  active
                                    ? 'border-[#071F1D] bg-[#071F1D] text-white shadow-sm'
                                    : 'border-line bg-canvas text-ink hover:border-brand-700 hover:bg-white'
                                }`}
                              >
                                <span
                                  className={`mb-1 rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                                    active ? 'bg-white/15 text-emerald-200' : 'bg-white text-brand-800 ring-1 ring-line'
                                  }`}
                                >
                                  {c.code}
                                </span>
                                {c.name}
                              </button>
                            );
                          })}
                        </div>
                        {form.country === 'Other' && (
                          <div className="mt-3">
                            <label className="mb-1.5 block text-xs font-semibold text-muted">
                              Specify Your Country *
                            </label>
                            <div className="relative">
                              <Globe2 className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-700" />
                              <input
                                required
                                type="text"
                                placeholder="e.g. UAE, Oman, Sri Lanka, Ethiopia, UK..."
                                value={form.otherCountry}
                                onChange={(e) => setForm({ ...form, otherCountry: e.target.value })}
                                className="w-full rounded-xl border border-line bg-canvas py-3 pl-10 pr-4 text-sm font-medium text-ink focus:border-brand-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-700/12"
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Visual Language Pills */}
                      <div>
                        <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-muted">
                          <Languages className="h-3.5 w-3.5 text-brand-700" /> Preferred Language
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {LANGUAGES.map((l) => (
                            <button
                              key={l}
                              type="button"
                              onClick={() => setForm({ ...form, language: l })}
                              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                                form.language === l
                                  ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-1 ring-emerald-200'
                                  : 'border-line bg-canvas text-muted hover:border-brand-700 hover:text-ink'
                              }`}
                            >
                              {l}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Email + WhatsApp */}
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-1.5 block text-xs font-semibold text-muted">Email Address *</label>
                          <div className="relative">
                            <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-700" />
                            <input
                              required
                              type="email"
                              placeholder="name@example.com"
                              value={form.email}
                              onChange={(e) => setForm({ ...form, email: e.target.value })}
                              className="w-full rounded-xl border border-line bg-canvas py-3 pl-10 pr-4 text-sm font-medium text-ink focus:border-brand-700 focus:bg-white focus:outline-none"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="mb-1.5 block text-xs font-semibold text-muted">WhatsApp / Phone *</label>
                          <div className="relative">
                            <Phone className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-700" />
                            <input
                              required
                              type="tel"
                              placeholder={`${activeCountry.dial} 1711 000 000`}
                              value={form.whatsapp}
                              onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                              className="w-full rounded-xl border border-line bg-canvas py-3 pl-10 pr-4 text-sm font-medium text-ink focus:border-brand-700 focus:bg-white focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-end border-t border-line pt-5">
                        <button
                          type="button"
                          onClick={() => {
                            if (form.patientName && form.email && form.whatsapp) setStep(2);
                          }}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#071F1D] px-7 py-3.5 text-sm font-bold text-white shadow-md transition-transform hover:-translate-y-0.5 hover:bg-brand-900"
                        >
                          Continue to Medical Info <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-6">
                      <div>
                        <h2 className="font-display text-2xl font-medium text-[#071F1D] sm:text-3xl">
                          Medical Pathway & Reports
                        </h2>
                        <p className="mt-1 text-xs text-muted">
                          Files stay inside your browser in this frontend preview.
                        </p>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-muted">
                            <Stethoscope className="h-3.5 w-3.5 text-brand-700" /> Treatment / Consultation Area
                          </label>
                          <select
                            value={form.treatment}
                            onChange={(e) => setForm({ ...form, treatment: e.target.value })}
                            className="w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm font-medium text-ink focus:border-brand-700 focus:bg-white focus:outline-none"
                          >
                            {TREATMENTS.map((tr) => (
                              <option key={tr.slug} value={tr.name}>
                                {tr.name} ({tr.department})
                              </option>
                            ))}
                            <option value="Other Specialist Consultation">Other Specialist Consultation</option>
                          </select>
                        </div>

                        <div className="sm:col-span-2">
                          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-muted">
                            <Building2 className="h-3.5 w-3.5 text-brand-700" /> Hospital Preference (Prospective)
                          </label>
                          <select
                            value={form.hospitalPreference}
                            onChange={(e) => setForm({ ...form, hospitalPreference: e.target.value })}
                            className="w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm font-medium text-ink focus:border-brand-700 focus:bg-white focus:outline-none"
                          >
                            <option>No Preference — Suggest Options</option>
                            {HOSPITALS.map((h) => (
                              <option key={h.id} value={h.name}>
                                {h.name} ({h.area})
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="sm:col-span-2">
                          <label className="mb-1.5 block text-xs font-semibold text-muted">
                            Brief Notes (optional)
                          </label>
                          <textarea
                            rows={3}
                            value={form.notes}
                            onChange={(e) => setForm({ ...form, notes: e.target.value })}
                            placeholder="Share current diagnosis, preferred dates, or questions..."
                            className="w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm focus:border-brand-700 focus:bg-white focus:outline-none"
                          />
                        </div>
                      </div>

                      {/* Modern Upload Vault */}
                      <label className="group flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-brand-200 bg-gradient-to-br from-brand-50/70 via-white to-emerald-50/40 px-6 py-9 text-center transition-all hover:border-brand-700 hover:shadow-md">
                        <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[#071F1D] text-white shadow-sm transition-transform group-hover:-translate-y-1">
                          <Upload className="h-6 w-6 text-emerald-300" />
                        </div>
                        <span className="mt-3 text-sm font-bold text-ink">Drop or click to attach medical scans</span>
                        <span className="mt-1 text-xs text-muted">PDF, JPG, PNG · Up to 6 files (demo preview)</span>
                        <input type="file" multiple accept=".pdf,.png,.jpg,.jpeg" onChange={onFileChange} className="hidden" />
                      </label>

                      {files.length > 0 && (
                        <div className="grid gap-2 sm:grid-cols-2">
                          {files.map((f, idx) => (
                            <div
                              key={`${f.name}-${idx}`}
                              className="flex items-center justify-between rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-xs"
                            >
                              <span className="inline-flex min-w-0 items-center gap-2 font-semibold text-ink">
                                <FileText className="h-4 w-4 shrink-0 text-brand-700" />
                                <span className="truncate">{f.name}</span>
                              </span>
                              <button
                                type="button"
                                onClick={() => setFiles((prev) => prev.filter((_, i) => i !== idx))}
                                className="ml-2 text-muted hover:text-red-600"
                              >
                                <X className="h-4 w-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center justify-between border-t border-line pt-5">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-white px-5 py-3 text-sm font-semibold text-ink hover:border-[#071F1D]"
                        >
                          <ArrowLeft className="h-4 w-4" /> Back
                        </button>
                        <button
                          type="button"
                          onClick={() => setStep(3)}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#071F1D] px-7 py-3.5 text-sm font-bold text-white shadow-md hover:bg-brand-900"
                        >
                          Travel & Consent <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-6">
                      <div>
                        <h2 className="font-display text-2xl font-medium text-[#071F1D] sm:text-3xl">
                          Travel Support & Informed Consent
                        </h2>
                        <p className="mt-1 text-xs text-muted">
                          Select optional non-clinical services and confirm DPDP authorisation.
                        </p>
                      </div>

                      {/* Visual Travel Window Pills */}
                      <div>
                        <label className="mb-2 block text-xs font-semibold text-muted">Expected Travel Window</label>
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                          {TRAVEL_WINDOWS.map((w) => (
                            <button
                              key={w}
                              type="button"
                              onClick={() => setForm({ ...form, travelWindow: w })}
                              className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all ${
                                form.travelWindow === w
                                  ? 'border-[#071F1D] bg-[#071F1D] text-white'
                                  : 'border-line bg-canvas text-ink hover:border-brand-700'
                              }`}
                            >
                              {w}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Assistance Toggle Cards */}
                      <div>
                        <label className="mb-2 block text-xs font-semibold text-muted">Add Travel Assistance</label>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {[
                            ['needsVisa', 'e-Medical Visa Support', Plane],
                            ['needsStay', 'Hotel / Recovery Suite', BedDouble],
                            ['needsTransfer', 'Airport & Hospital Transfers', CarFront],
                            ['needsInterpreter', 'Language Interpreter', Languages],
                          ].map(([key, label, Icon]) => {
                            const on = form[key];
                            return (
                              <button
                                key={key}
                                type="button"
                                onClick={() => setForm({ ...form, [key]: !on })}
                                className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                                  on
                                    ? 'border-emerald-300 bg-emerald-50/75 text-emerald-950'
                                    : 'border-line bg-canvas text-muted hover:border-brand-700'
                                }`}
                              >
                                <span
                                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                                    on ? 'bg-emerald-600 text-white' : 'bg-white text-muted ring-1 ring-line'
                                  }`}
                                >
                                  <Icon className="h-4 w-4" />
                                </span>
                                <span className="flex-1 text-xs font-bold">{label}</span>
                                {on && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* DPDP Consent Card */}
                      <div className="space-y-3 rounded-2xl border border-brand-100 bg-brand-50/75 p-5">
                        <div className="flex items-center gap-2 text-sm font-bold text-[#071F1D]">
                          <Lock className="h-4 w-4 text-emerald-700" />
                          DPDP Consent & Boundary Authorisation
                        </div>
                        <label className="flex items-start gap-2.5 text-xs leading-relaxed text-ink">
                          <input
                            required
                            type="checkbox"
                            checked={form.consentShare}
                            onChange={(e) => setForm({ ...form, consentShare: e.target.checked })}
                            className="mt-0.5 accent-[#071F1D]"
                          />
                          <span>
                            I grant informed consent for <strong>{BRAND.name}</strong> to share my enquiry and reports
                            solely with relevant hospital international desks for doctor-reviewed estimates.
                          </span>
                        </label>
                        <label className="flex items-start gap-2.5 text-xs leading-relaxed text-ink">
                          <input
                            required
                            type="checkbox"
                            checked={form.consentBoundary}
                            onChange={(e) => setForm({ ...form, consentBoundary: e.target.checked })}
                            className="mt-0.5 accent-[#071F1D]"
                          />
                          <span>
                            I understand <strong>{BRAND.name}</strong> is a non-clinical facilitator (not a hospital or
                            doctor) and does not guarantee visa approvals, outcomes, or final quotes.
                          </span>
                        </label>
                      </div>

                      {submitError && (
                        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
                          {submitError}
                        </div>
                      )}

                      <div className="flex items-center justify-between border-t border-line pt-5">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-white px-5 py-3 text-sm font-semibold text-ink hover:border-[#071F1D]"
                        >
                          <ArrowLeft className="h-4 w-4" /> Back
                        </button>
                        <button
                          type="submit"
                          disabled={submitting}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#071F1D] px-7 py-3.5 text-sm font-bold text-white shadow-md hover:bg-brand-900 disabled:opacity-60"
                        >
                          {submitting ? 'Submitting...' : 'Submit Enquiry'} <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* RIGHT: Live Summary & Trust Sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-4">
            {/* Live Enquiry Summary Card */}
            <div className="overflow-hidden rounded-3xl bg-animated-teal text-white shadow-xl">
              <div className="flex items-center justify-between border-b border-white/15 px-5 py-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-200">
                    Live Summary
                  </p>
                  <p className="mt-0.5 text-sm font-bold">
                    {step >= 4 ? 'Submitted' : `Step ${step} of 3`}
                  </p>
                </div>
                <RadialRing value={progressPct} size={56} stroke={5.5} color="#5EEAD4" />
              </div>

              <div className="space-y-3 p-5 text-xs">
                <div className="rounded-xl bg-white/8 p-3">
                  <span className="text-[10px] text-brand-100/70">Patient</span>
                  <p className="font-bold text-white">
                    {form.patientName || 'Enter patient name'}
                  </p>
                  <p className="text-[11px] text-emerald-200">
                    {form.country === 'Other' ? form.otherCountry.trim() || 'Other' : form.country} · {form.language.split(' ')[0]}
                  </p>
                </div>
                <div className="rounded-xl bg-white/8 p-3">
                  <span className="text-[10px] text-brand-100/70">Pathway</span>
                  <p className="font-bold text-white">{form.treatment}</p>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-white/8 px-3 py-2.5">
                  <span className="text-brand-100/80">Reports Attached</span>
                  <span className="font-bold text-emerald-200">{files.length}</span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-white/8 px-3 py-2.5">
                  <span className="text-brand-100/80">Travel Window</span>
                  <span className="font-bold text-white">{form.travelWindow}</span>
                </div>
              </div>
            </div>

            {/* Trust Tiles */}
            <div className="card-surface rounded-3xl p-5 space-y-3">
              {[
                { icon: ReceiptText, title: 'Zero Fee to Enquire', desc: 'Direct hospital billing' },
                { icon: ShieldCheck, title: 'DPDP Consent First', desc: 'Your reports stay private' },
                { icon: Sparkles, title: 'One Coordinator', desc: 'English, Bengali & Nepali' },
              ].map((item) => (
                <div key={item.title} className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-800">
                    <item.icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-ink">{item.title}</p>
                    <p className="text-[11px] text-muted">{item.desc}</p>
                  </div>
                </div>
              ))}
              <a
                href={`https://wa.me/${BRAND.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 py-2.5 text-xs font-bold text-emerald-800 transition-colors hover:bg-emerald-100"
              >
                <MessageCircle className="h-4 w-4" /> Prefer WhatsApp? Chat Now
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
