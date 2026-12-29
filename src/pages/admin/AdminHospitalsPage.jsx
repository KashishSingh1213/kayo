import { Link } from 'react-router-dom';
import { Plus, MapPin, Edit3, Trash2, Building2 } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { AdminBadge } from '../../components/AdminVisuals';
import { RevealCard } from '../../components/PortalVisuals';

export function AdminHospitalsPage() {
  const { hospitals, deleteHospital } = useAdmin();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-medium text-ink">Hospital Management</h1>
          <p className="mt-1 text-xs text-muted">Track prospective & signed hospital agreements.</p>
        </div>
        <Link
          to="/admin/hospitals/form"
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#071F1D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-brand-900"
        >
          <Plus className="h-4 w-4" /> Add Hospital
        </Link>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {hospitals.map((h, idx) => (
          <RevealCard key={h.id} delay={0.05 * idx}>
            <div className="card-surface card-hover rounded-3xl p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-900">
                    <Building2 className="h-5.5 w-5.5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-ink">{h.name}</h2>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                      <MapPin className="h-3.5 w-3.5 text-brand-700" /> {h.area}, {h.city} · {h.airportKm} km CSMIA
                    </p>
                  </div>
                </div>
                <AdminBadge variant={h.status === 'Signed' ? 'emerald' : h.status === 'In Discussion' ? 'sky' : 'amber'}>
                  {h.status}
                </AdminBadge>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {h.specialties.map((sp) => (
                  <span key={sp} className="rounded-md bg-canvas px-2 py-0.5 text-[11px] font-medium text-muted ring-1 ring-line">
                    {sp}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-line/70 pt-4 text-xs">
                <span className="font-semibold text-brand-800">{h.feeModel}</span>
                <div className="flex items-center gap-2">
                  <Link
                    to={`/admin/hospitals/form?id=${h.id}`}
                    className="inline-flex items-center gap-1 rounded-lg border border-line bg-white px-2.5 py-1.5 font-semibold text-ink hover:border-brand-700"
                  >
                    <Edit3 className="h-3.5 w-3.5" /> Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() => deleteHospital(h.id)}
                    className="inline-flex items-center justify-center rounded-lg border border-line p-1.5 text-muted hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                    aria-label="Remove hospital"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </RevealCard>
        ))}
      </div>
    </div>
  );
}
