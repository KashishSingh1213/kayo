import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronRight,
  ShieldAlert,
  Building2,
  MapPin,
  Clock,
  Globe2,
  Stethoscope,
} from 'lucide-react';
import { formatCurrency } from '../utils/format';
import { TREATMENT_IMAGES } from '../data/media';

export function Breadcrumb({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted">
      <Link to="/" className="transition-colors hover:text-brand-800">
        Home
      </Link>
      {items.map((item, idx) => (
        <span key={item.label} className="inline-flex items-center gap-1.5">
          <ChevronRight className="h-3.5 w-3.5 text-line" />
          {item.to && idx < items.length - 1 ? (
            <Link to={item.to} className="transition-colors hover:text-brand-800">
              {item.label}
            </Link>
          ) : (
            <span className="text-ink">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs = [],
  actions = null,
  aside = null,
  image = null,
}) {
  if (image) {
    return (
      <section className="relative overflow-hidden border-b border-line bg-white text-ink">
        <img
          src={image}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-white/78 via-white/42 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-white/10"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          {breadcrumbs.length > 0 && (
            <div className="mb-5">
              <Breadcrumb items={breadcrumbs} />
            </div>
          )}
          <div className={`grid gap-8 ${aside ? 'lg:grid-cols-12 lg:items-center' : ''}`}>
            <div className={aside ? 'lg:col-span-7' : 'max-w-3xl'}>
              {eyebrow && (
                <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-line bg-white/90 px-3.5 py-1 text-xs font-semibold text-[#071F1D] shadow-xs backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                  {eyebrow}
                </span>
              )}
              <h1 className="font-display text-3xl font-medium tracking-tight text-[#071F1D] [text-shadow:0_1px_14px_rgba(255,255,255,0.75)] sm:text-4xl lg:text-5xl lg:leading-[1.08]">
                {title}
              </h1>
              {description && (
                <p className="mt-4 max-w-xl text-base font-semibold leading-relaxed text-[#183330] [text-shadow:0_1px_10px_rgba(255,255,255,0.85)]">
                  {description}
                </p>
              )}
              {actions && <div className="mt-7 flex flex-wrap items-center gap-3">{actions}</div>}
            </div>
            {aside && <div className="lg:col-span-5 text-ink">{aside}</div>}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-brand-50/90 via-white to-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-brand-100/50 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {breadcrumbs.length > 0 && (
          <div className="mb-5">
            <Breadcrumb items={breadcrumbs} />
          </div>
        )}
        <div className={`grid gap-8 ${aside ? 'lg:grid-cols-12 lg:items-center' : ''}`}>
          <div className={aside ? 'lg:col-span-8' : 'max-w-3xl'}>
            {eyebrow && (
              <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-900">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-700" />
                {eyebrow}
              </span>
            )}
            <h1 className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-5xl lg:leading-[1.08]">
              {title}
            </h1>
            {description && (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{description}</p>
            )}
            {actions && <div className="mt-7 flex flex-wrap items-center gap-3">{actions}</div>}
          </div>
          {aside && <div className="lg:col-span-4">{aside}</div>}
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, description, align = 'left', action = null }) {
  return (
    <div
      className={`mb-10 flex flex-col gap-4 ${
        align === 'center' ? 'mx-auto max-w-2xl items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between'
      }`}
    >
      <div className={align === 'center' ? '' : 'max-w-2xl'}>
        {eyebrow && (
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">{eyebrow}</p>
        )}
        <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl lg:text-[2.15rem] lg:leading-[1.15]">
          {title}
        </h2>
        {description && <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function DisclaimerBanner({ title = 'Transparency & Facilitation Notice', children, tone = 'amber' }) {
  const styles =
    tone === 'teal'
      ? 'border-brand-100 bg-brand-50/70 text-brand-950'
      : 'border-amber-200/80 bg-accent-soft/80 text-[#4F320F]';
  const iconColor = tone === 'teal' ? 'text-brand-800' : 'text-accent';

  return (
    <div className={`flex items-start gap-3 rounded-xl border px-4 py-3.5 text-sm leading-relaxed ${styles}`}>
      <ShieldAlert className={`mt-0.5 h-4 w-4 shrink-0 ${iconColor}`} />
      <div>
        <span className="font-semibold">{title}: </span>
        <span className="opacity-90">{children}</span>
      </div>
    </div>
  );
}

export function StatusPill({ children, variant = 'teal' }) {
  const map = {
    teal: 'bg-brand-50 text-brand-900 border-brand-100',
    amber: 'bg-accent-soft text-[#7C4B12] border-amber-200/80',
    neutral: 'bg-slate-100 text-slate-700 border-slate-200',
    emerald: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${map[variant]}`}>
      {children}
    </span>
  );
}

export function HospitalCard({ hospital, compared = false, onToggleCompare = null }) {
  return (
    <article className="card-surface card-hover flex h-full flex-col overflow-hidden rounded-2xl">
      <div className="relative h-48 overflow-hidden bg-brand-950/10">
        <img
          src={hospital.image}
          alt={hospital.name}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950/65 via-transparent to-transparent" />
        <div className="absolute left-3 top-3">
          <StatusPill variant="amber">Prospective Profile</StatusPill>
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
          <span className="inline-flex items-center gap-1 font-medium">
            <MapPin className="h-3.5 w-3.5" />
            {hospital.area}, {hospital.city}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-base font-bold leading-snug text-ink">{hospital.name}</h3>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {hospital.specialties.slice(0, 3).map((sp) => (
            <span
              key={sp}
              className="rounded-md bg-canvas px-2 py-0.5 text-[11px] font-medium text-muted ring-1 ring-line/70"
            >
              {sp}
            </span>
          ))}
        </div>
        <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
          <Clock className="h-3.5 w-3.5 text-brand-700" />
          {hospital.airportDistance}
        </p>
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-line/70 pt-3.5 mt-4">
          <Link
            to={`/hospitals/${hospital.id}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-800 hover:text-brand-950"
          >
            View details <ArrowRight className="h-4 w-4" />
          </Link>
          {onToggleCompare && (
            <button
              type="button"
              onClick={() => onToggleCompare(hospital.id)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                compared
                  ? 'border-brand-800 bg-brand-800 text-white'
                  : 'border-line bg-white text-muted hover:border-brand-700 hover:text-brand-800'
              }`}
            >
              {compared ? 'Comparing' : 'Compare'}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export function TreatmentCard({ treatment, currency = 'INR' }) {
  const range = currency === 'USD' ? treatment.indicativeUsd : treatment.indicativeInr;
  const img =
    TREATMENT_IMAGES[treatment.slug] ||
    'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=80';

  return (
    <article className="card-surface card-hover group flex h-full flex-col overflow-hidden rounded-2xl">
      <div className="relative h-44 overflow-hidden bg-brand-950/10">
        <img
          src={img}
          alt={treatment.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950/75 via-brand-950/15 to-transparent" />
        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          <span className="rounded-full bg-white/92 px-2.5 py-0.5 text-[11px] font-bold text-brand-950 backdrop-blur-sm">
            {treatment.department}
          </span>
          {treatment.isInitialFocus && (
            <span className="rounded-full bg-emerald-500/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
              Focus
            </span>
          )}
        </div>
        <div className="absolute bottom-3 left-3 right-3 text-white">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-emerald-200">
            Indicative Est.
          </p>
          <p className="text-base font-bold">
            {formatCurrency(range[0], currency)} – {formatCurrency(range[1], currency)}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-base font-bold leading-snug text-ink">{treatment.name}</h3>
        <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-canvas p-2.5 text-[11px]">
          <div>
            <span className="block text-muted">Hospital</span>
            <span className="font-bold text-ink">{treatment.hospitalStay}</span>
          </div>
          <div>
            <span className="block text-muted">Total Stay</span>
            <span className="font-bold text-ink">{treatment.totalIndiaStay}</span>
          </div>
        </div>
        <div className="mt-auto flex items-center justify-between border-t border-line/70 pt-3.5 mt-4">
          <Link
            to={`/treatments/${treatment.slug}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-800 hover:text-brand-950"
          >
            Explore <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to={`/request-consultation?treatment=${encodeURIComponent(treatment.name)}`}
            className="rounded-lg bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-900 transition-colors hover:bg-brand-900 hover:text-white"
          >
            Quote
          </Link>
        </div>
      </div>
    </article>
  );
}

export function DoctorCard({ doctor, hospitalName }) {
  const cleanName = doctor.name.replace(/\s*\(Sample Profile\)\s*$/i, '');
  return (
    <article className="card-surface card-hover group relative flex h-full flex-col overflow-hidden rounded-2xl">
      <div className="h-1.5 w-full bg-gradient-to-r from-brand-900 via-brand-700 to-brand-500" />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-50 to-brand-100/80 text-brand-800 ring-1 ring-brand-200/70 transition-colors group-hover:from-brand-900 group-hover:to-brand-700 group-hover:text-white">
              <Stethoscope className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <span className="inline-flex items-center rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-800 ring-1 ring-brand-100">
                {doctor.department}
              </span>
              <h3 className="mt-1.5 text-base font-bold leading-snug text-ink transition-colors group-hover:text-brand-900">
                {cleanName}
              </h3>
            </div>
          </div>
          <StatusPill variant="amber">Sample</StatusPill>
        </div>

        {doctor.qualifications && (
          <p className="mt-3 text-xs font-medium text-muted">{doctor.qualifications}</p>
        )}

        {doctor.focus?.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {doctor.focus.slice(0, 3).map((item) => (
              <span
                key={item}
                className="rounded-lg bg-canvas px-2 py-1 text-[11px] font-medium text-ink/80 ring-1 ring-line/80"
              >
                {item}
              </span>
            ))}
          </div>
        )}

        <div className="mt-4 space-y-2 rounded-xl bg-canvas/80 p-3 text-xs text-muted ring-1 ring-line/60">
          <p className="flex items-center gap-2">
            <Building2 className="h-3.5 w-3.5 shrink-0 text-brand-700" />
            <span className="truncate font-medium text-ink/90">{hospitalName}</span>
          </p>
          <p className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 shrink-0 text-brand-700" />
            <span>{doctor.experience}</span>
          </p>
          <p className="flex items-center gap-2">
            <Globe2 className="h-3.5 w-3.5 shrink-0 text-brand-700" />
            <span className="truncate">{doctor.languages.join(', ')}</span>
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-line/70 pt-4 mt-5">
          <Link
            to={`/doctors/${doctor.id}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-800 transition-colors hover:text-brand-950"
          >
            View profile
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            to={`/request-consultation?department=${encodeURIComponent(doctor.department)}`}
            className="rounded-lg bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-900 ring-1 ring-brand-100 transition-colors hover:bg-brand-900 hover:text-white"
          >
            Request consult
          </Link>
        </div>
      </div>
    </article>
  );
}

export function CTASection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-brand-950 px-6 py-12 text-white sm:px-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-700/35 blur-3xl"
        />
        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-100/80">
              One Contact · One Coordinator
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-white sm:text-4xl">
              Planning medical travel to India? Start with a transparent enquiry.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-brand-100/85 sm:text-base">
              Share your medical requirements securely with informed consent. We will coordinate hospital-reviewed
              options, indicative budgets, and visa documentation checklists — with no obligation and clear boundaries.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Link
              to="/request-consultation"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-brand-950 transition-transform hover:-translate-y-0.5"
            >
              Request Consultation <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              Contact Desk
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
