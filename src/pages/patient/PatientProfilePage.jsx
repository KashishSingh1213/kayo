import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ShieldCheck,
  Globe2,
  User,
  Mail,
  Phone,
  Plane,
  MapPin,
  Droplet,
  Languages,
  QrCode,
  ArrowRight,
  Users,
  Calendar,
  FileBadge2,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { TRAVEL_PLAN } from '../../data/portalData';
import { RadialRing, RevealCard, ToggleSwitch } from '../../components/PortalVisuals';

const TABS = [
  { id: 'personal', label: 'Personal', icon: User },
  { id: 'travel', label: 'Passport & Emergency', icon: Plane },
  { id: 'privacy', label: 'Privacy & Consent', icon: ShieldCheck },
];

export function PatientProfilePage() {
  const { patient, updatePatient } = usePortal();
  const [tab, setTab] = useState('personal');
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2400);
  };

  const completeness =
    (patient.name ? 20 : 0) +
    (patient.email ? 20 : 0) +
    (patient.phone ? 20 : 0) +
    (patient.passportNumber ? 20 : 0) +
    (patient.attendantName ? 20 : 0);

  const consentCount = Object.values(patient.consent).filter(Boolean).length;

  return (
    <div className="space-y-6">
      {/* SCENIC VISUAL PROFILE HERO CARD */}
      <RevealCard className="card-surface overflow-hidden rounded-3xl">
        {/* Layered Scenic Cover */}
        <div className="relative h-36 overflow-hidden bg-brand-950 sm:h-44">
          <img
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1600&q=80"
            alt="Calm medical travel backdrop"
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071F1D]/95 via-[#0B332F]/80 to-[#14635C]/65" />
          <div className="absolute right-5 top-5 hidden flex-wrap gap-2 sm:flex">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/12 px-3 py-1 text-[11px] font-semibold text-emerald-200 backdrop-blur-md">
              <CheckCircle2 className="h-3.5 w-3.5" /> Identity Ready
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/12 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" /> DPDP Protected
            </span>
          </div>
        </div>

        {/* Avatar + Name + Properly Sized RadialRing */}
        <div className="flex flex-col gap-5 px-6 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="-mt-14 flex items-end gap-4">
            <div className="relative flex h-28 w-28 shrink-0 items-center justify-center rounded-3xl border-4 border-white bg-gradient-to-br from-[#071F1D] to-[#14635C] text-3xl font-bold text-white shadow-xl">
              {patient.initials}
              <span
                title="Verified Demo Profile"
                className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-emerald-500 text-white shadow-md"
              >
                <CheckCircle2 className="h-4 w-4" />
              </span>
            </div>
            <div className="pb-1">
              <h1 className="font-display text-2xl font-medium text-ink sm:text-3xl">{patient.name}</h1>
              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                <span className="font-bold text-brand-800">{patient.id}</span>
                <span className="inline-flex items-center gap-1">
                  <Globe2 className="h-3.5 w-3.5 text-brand-700" /> {patient.city}, {patient.country}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Droplet className="h-3.5 w-3.5 text-rose-500" /> {patient.bloodGroup}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 self-start rounded-2xl border border-brand-100 bg-brand-50/80 px-4 py-3 sm:self-end">
            <RadialRing
              value={completeness}
              size={72}
              stroke={7}
              color="#0F4742"
              trackColor="#D9EAE8"
              textClass="text-brand-950"
            />
            <div className="text-xs">
              <p className="font-bold text-ink">Profile Ready</p>
              <p className="text-muted">Visa & hospital ready</p>
            </div>
          </div>
        </div>

        {/* Compact Quick Facts Strip */}
        <div className="grid grid-cols-2 divide-x divide-y divide-line border-t border-line bg-canvas/60 text-xs sm:grid-cols-4 sm:divide-y-0">
          {[
            { icon: Languages, label: 'Language', val: patient.preferredLanguage.split(' ')[0] },
            { icon: Users, label: 'Attendant', val: patient.attendantName },
            { icon: FileBadge2, label: 'Passport', val: patient.passportNumber },
            { icon: ShieldCheck, label: 'Consents', val: `${consentCount} / 4 Active` },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center gap-2.5 px-5 py-3.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-brand-700 ring-1 ring-line">
                <stat.icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] text-muted">{stat.label}</p>
                <p className="truncate font-bold text-ink">{stat.val}</p>
              </div>
            </div>
          ))}
        </div>
      </RevealCard>

      {/* Main 2-Column Visual Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* LEFT: Tabs + Form Panel */}
        <div className="space-y-5 lg:col-span-8">
          {/* Animated Tab Switcher */}
          <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-line bg-white p-1.5 shadow-xs">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`relative inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                    active ? 'text-white' : 'text-muted hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="profile-tab-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-brand-950"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">{t.label}</span>
                </button>
              );
            })}
          </div>

          <form onSubmit={handleSave} className="card-surface rounded-3xl p-6 sm:p-8">
            {tab === 'personal' && (
              <div className="grid gap-5 sm:grid-cols-2">
                {[
                  ['Full Name', 'name', 'text', User],
                  ['Email Address', 'email', 'email', Mail],
                  ['Phone / WhatsApp', 'phone', 'tel', Phone],
                  ['City', 'city', 'text', MapPin],
                  ['Country', 'country', 'text', Globe2],
                  ['Blood Group', 'bloodGroup', 'text', Droplet],
                ].map(([label, key, type, Icon]) => (
                  <div key={key}>
                    <label className="mb-1.5 block text-xs font-semibold text-muted">{label}</label>
                    <div className="relative">
                      <Icon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-700" />
                      <input
                        type={type}
                        value={patient[key]}
                        onChange={(e) => updatePatient({ [key]: e.target.value })}
                        className="w-full rounded-xl border border-line bg-canvas py-2.5 pl-10 pr-3.5 text-sm font-medium text-ink transition-colors focus:border-brand-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-700/12"
                      />
                    </div>
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold text-muted">Preferred Language</label>
                  <div className="relative">
                    <Languages className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-700" />
                    <select
                      value={patient.preferredLanguage}
                      onChange={(e) => updatePatient({ preferredLanguage: e.target.value })}
                      className="w-full rounded-xl border border-line bg-canvas py-2.5 pl-10 pr-3.5 text-sm font-medium text-ink focus:border-brand-700 focus:bg-white focus:outline-none"
                    >
                      <option>Bengali (বাংলা)</option>
                      <option>Nepali (नेपाली)</option>
                      <option>English</option>
                      <option>Hindi</option>
                      <option>French</option>
                      <option>Arabic</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {tab === 'travel' && (
              <div className="space-y-6">
                {/* Visual Digital Passport Preview */}
                <div className="relative overflow-hidden rounded-2xl bg-animated-teal p-5 text-white shadow-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-200">
                      Travel Identity Preview · Masked
                    </span>
                    <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold">
                      e-Medical Ready
                    </span>
                  </div>
                  <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <p className="text-lg font-bold">{patient.name}</p>
                      <p className="mt-1 font-mono text-sm tracking-widest text-emerald-200">
                        {patient.passportNumber}
                      </p>
                    </div>
                    <div className="text-right text-xs">
                      <p className="text-brand-100/75">Valid Until</p>
                      <p className="font-bold">{patient.passportExpiry}</p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-muted">Passport No. (Masked)</label>
                    <div className="relative">
                      <FileBadge2 className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-700" />
                      <input
                        type="text"
                        value={patient.passportNumber}
                        onChange={(e) => updatePatient({ passportNumber: e.target.value })}
                        className="w-full rounded-xl border border-line bg-canvas py-2.5 pl-10 pr-3.5 text-sm font-medium text-ink focus:border-brand-700 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-muted">Passport Expiry</label>
                    <div className="relative">
                      <Calendar className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-700" />
                      <input
                        type="date"
                        value={patient.passportExpiry}
                        onChange={(e) => updatePatient({ passportExpiry: e.target.value })}
                        className="w-full rounded-xl border border-line bg-canvas py-2.5 pl-10 pr-3.5 text-sm font-medium text-ink focus:border-brand-700 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-muted">Accompanying Attendant</label>
                    <div className="relative">
                      <Users className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-700" />
                      <input
                        type="text"
                        value={patient.attendantName}
                        onChange={(e) => updatePatient({ attendantName: e.target.value })}
                        className="w-full rounded-xl border border-line bg-canvas py-2.5 pl-10 pr-3.5 text-sm font-medium text-ink focus:border-brand-700 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-muted">Emergency Contact</label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-700" />
                      <input
                        type="tel"
                        value={patient.emergencyPhone}
                        onChange={(e) => updatePatient({ emergencyPhone: e.target.value })}
                        className="w-full rounded-xl border border-line bg-canvas py-2.5 pl-10 pr-3.5 text-sm font-medium text-ink focus:border-brand-700 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {tab === 'privacy' && (
              <div className="space-y-3.5">
                {[
                  ['hospitalSharing', 'Hospital Report Sharing', 'Authorise sharing scans with selected hospitals.'],
                  ['whatsappUpdates', 'WhatsApp Status Alerts', 'Receive appointment & travel reminders.'],
                  ['travelPartnerShare', 'Travel & Stay Coordination', 'Share arrival dates with hotel/pickup partners.'],
                  ['researchAnon', 'Anonymous Quality Metrics', 'Optional anonymised service feedback analytics.'],
                ].map(([key, title, desc]) => (
                  <div
                    key={key}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-canvas/70 px-5 py-4 transition-colors hover:border-brand-100 hover:bg-brand-50/40"
                  >
                    <div>
                      <p className="text-sm font-bold text-ink">{title}</p>
                      <p className="text-xs text-muted">{desc}</p>
                    </div>
                    <ToggleSwitch
                      checked={patient.consent[key]}
                      label={title}
                      onChange={(val) =>
                        updatePatient({ consent: { ...patient.consent, [key]: val } })
                      }
                    />
                  </div>
                ))}
              </div>
            )}

            <div className="mt-7 flex items-center justify-between border-t border-line pt-5">
              <div>
                {saved && (
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700"
                  >
                    <CheckCircle2 className="h-4 w-4" /> Changes saved locally
                  </motion.span>
                )}
              </div>
              <button
                type="submit"
                className="rounded-xl bg-brand-950 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-brand-900"
              >
                Save Preferences
              </button>
            </div>
          </form>
        </div>

        {/* RIGHT: VISUAL PATIENT HEALTH ID & CORRIDOR CARDS */}
        <aside className="space-y-5 lg:col-span-4">
          {/* Digital Health ID Card */}
          <RevealCard delay={0.1}>
            <div className="relative overflow-hidden rounded-3xl bg-animated-teal p-6 text-white shadow-xl">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-emerald-400/20 blur-2xl"
              />
              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-200">
                    Kayo Care Care Pass
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-white/80">{patient.id}</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-md">
                  <QrCode className="h-6 w-6 text-emerald-200" />
                </div>
              </div>

              <div className="relative z-10 mt-6">
                <p className="font-display text-xl font-medium">{patient.name}</p>
                <p className="text-xs text-brand-100/80">{patient.city}, {patient.country}</p>
              </div>

              <div className="relative z-10 mt-5 grid grid-cols-2 gap-2 border-t border-white/15 pt-4 text-xs">
                <div>
                  <span className="text-[10px] text-brand-100/70">Blood</span>
                  <p className="font-bold text-emerald-200">{patient.bloodGroup}</p>
                </div>
                <div>
                  <span className="text-[10px] text-brand-100/70">Coordinator</span>
                  <p className="truncate font-bold">{patient.coordinator.name.split(' ')[0]}</p>
                </div>
              </div>
            </div>
          </RevealCard>

          {/* Corridor Mini Card */}
          <RevealCard delay={0.16} className="card-surface rounded-3xl p-5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-ink">Travel Corridor</span>
              <span className="font-semibold text-accent">{TRAVEL_PLAN.daysUntilFlight}d left</span>
            </div>
            <div className="my-4 flex items-center justify-between gap-2">
              <div>
                <p className="text-2xl font-bold text-ink">{TRAVEL_PLAN.outboundFlight.fromCode}</p>
                <p className="text-[10px] text-muted">{TRAVEL_PLAN.outboundFlight.fromCity}</p>
              </div>
              <div className="flex flex-1 items-center px-2">
                <span className="h-2 w-2 rounded-full bg-brand-950" />
                <div className="flex-1 border-t-2 border-dashed border-brand-600/50" />
                <Plane className="mx-1 h-4 w-4 rotate-45 text-brand-700" />
                <div className="flex-1 border-t-2 border-dashed border-brand-600/50" />
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-ink">{TRAVEL_PLAN.outboundFlight.toCode}</p>
                <p className="text-[10px] text-muted">Mumbai</p>
              </div>
            </div>
            <Link
              to="/patient/travel"
              className="inline-flex w-full items-center justify-center gap-1 rounded-xl bg-brand-50 py-2 text-xs font-bold text-brand-950 hover:bg-brand-100"
            >
              Open Travel Plan <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </RevealCard>

          {/* DPDP Shield Tile */}
          <RevealCard delay={0.22} className="card-surface rounded-3xl p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-ink">DPDP Privacy Shield</p>
                <p className="text-xs text-muted">{consentCount} of 4 permissions active</p>
              </div>
            </div>
            <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-brand-50">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(consentCount / 4) * 100}%` }}
                transition={{ duration: 0.7 }}
                className="h-full rounded-full bg-gradient-to-r from-brand-800 to-emerald-500"
              />
            </div>
          </RevealCard>
        </aside>
      </div>
    </div>
  );
}
