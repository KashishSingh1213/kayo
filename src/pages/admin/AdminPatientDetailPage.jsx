import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, Building2, CheckCircle2, Globe2, UserCheck, Plane } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { AdminBadge } from '../../components/AdminVisuals';
import { RadialRing, RevealCard } from '../../components/PortalVisuals';
import { formatCurrency } from '../../utils/format';

export function AdminPatientDetailPage() {
  const { id } = useParams();
  const { patients } = useAdmin();
  const patient = patients.find((p) => p.id === id) || patients[0];

  return (
    <div className="space-y-6">
      <Link to="/admin/patients" className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-brand-900">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Patients
      </Link>

      {/* Hero Header */}
      <RevealCard className="rounded-3xl bg-animated-teal p-6 text-white shadow-lg sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-xl font-bold ring-1 ring-white/25 backdrop-blur-md">
              {patient.initials}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-emerald-200">{patient.id}</span>
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold">{patient.stage}</span>
              </div>
              <h1 className="mt-1 font-display text-3xl font-medium">{patient.name}</h1>
              <p className="text-xs text-brand-100/85">
                {patient.age} yrs · {patient.city}, {patient.country} · {patient.language}
              </p>
            </div>
          </div>
          <RadialRing value={patient.progress} size={92} stroke={8} color="#5EEAD4" sublabel="STAGE" />
        </div>
      </RevealCard>

      {/* Detail Cards */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <RevealCard delay={0.05} className="card-surface rounded-3xl p-6 space-y-3 text-sm">
          <h2 className="text-xs font-bold uppercase tracking-wider text-muted">Contact & Attendant</h2>
          <p className="flex items-center gap-2 font-medium text-ink"><Mail className="h-4 w-4 text-brand-700" /> {patient.email}</p>
          <p className="flex items-center gap-2 font-medium text-ink"><Phone className="h-4 w-4 text-brand-700" /> {patient.phone}</p>
          <p className="flex items-center gap-2 text-xs text-muted"><Globe2 className="h-4 w-4 text-brand-700" /> Attendant: {patient.attendant}</p>
          <div className="pt-2">
            <AdminBadge variant="emerald">
              <CheckCircle2 className="mr-1 h-3 w-3" /> DPDP Consent Verified
            </AdminBadge>
          </div>
        </RevealCard>

        <RevealCard delay={0.1} className="card-surface rounded-3xl p-6 space-y-3 text-sm">
          <h2 className="text-xs font-bold uppercase tracking-wider text-muted">Care Assignment</h2>
          <p className="flex items-center gap-2 font-semibold text-ink"><Building2 className="h-4 w-4 text-brand-700" /> {patient.hospital}</p>
          <p className="flex items-center gap-2 text-xs text-muted"><UserCheck className="h-4 w-4 text-brand-700" /> Coordinator: {patient.coordinator}</p>
          <p className="flex items-center gap-2 text-xs text-muted"><Plane className="h-4 w-4 text-brand-700" /> Arrival: {patient.arrivalDate}</p>
          <p className="pt-2 text-xl font-bold text-brand-950">{formatCurrency(patient.budgetInr, 'INR')}</p>
        </RevealCard>

        <RevealCard delay={0.15} className="card-surface rounded-3xl p-6">
          <h2 className="text-xs font-bold uppercase tracking-wider text-muted">Coordination Notes</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink">{patient.notes}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link to="/admin/estimates" className="rounded-xl bg-brand-900 px-3.5 py-2 text-xs font-semibold text-white">Estimates</Link>
            <Link to="/admin/travel" className="rounded-xl border border-line bg-white px-3.5 py-2 text-xs font-semibold text-ink">Travel Plan</Link>
          </div>
        </RevealCard>
      </div>
    </div>
  );
}
