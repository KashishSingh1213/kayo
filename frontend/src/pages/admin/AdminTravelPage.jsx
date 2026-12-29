import { Plane, CarFront, Languages, BedDouble } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { AdminBadge } from '../../components/AdminVisuals';
import { RevealCard } from '../../components/PortalVisuals';

const VISA_OPTS = ['Letter Pending', 'Docs Pending', 'Checklist 3/4', 'Approved'];

export function AdminTravelPage() {
  const { travel, updateTravelVisa } = useAdmin();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-medium text-ink">Travel & Visa Management</h1>
        <p className="mt-1 text-xs text-muted">Flight corridors, invitation checklists, stays & pickups.</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {travel.map((item, idx) => (
          <RevealCard key={item.id} delay={0.06 * idx}>
            <div className="card-surface rounded-3xl p-6">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold text-brand-700">{item.id} · {item.date}</span>
                  <h2 className="mt-0.5 text-lg font-bold text-ink">{item.patient}</h2>
                </div>
                <AdminBadge variant={item.visaStatus === 'Approved' ? 'emerald' : item.visaStatus.includes('3/4') ? 'teal' : 'amber'}>
                  {item.visaStatus}
                </AdminBadge>
              </div>

              <div className="mt-4 flex items-center gap-3 rounded-2xl bg-brand-950 px-4 py-3 text-white">
                <Plane className="h-4.5 w-4.5 text-emerald-300" />
                <span className="text-base font-bold tracking-wide">{item.route}</span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 text-[11px]">
                <div className="rounded-xl bg-canvas p-2.5">
                  <BedDouble className="h-3.5 w-3.5 text-brand-700" />
                  <p className="mt-1 font-semibold text-ink">{item.hotel}</p>
                </div>
                <div className="rounded-xl bg-canvas p-2.5">
                  <CarFront className="h-3.5 w-3.5 text-brand-700" />
                  <p className="mt-1 font-semibold text-ink">{item.pickup}</p>
                </div>
                <div className="rounded-xl bg-canvas p-2.5">
                  <Languages className="h-3.5 w-3.5 text-brand-700" />
                  <p className="mt-1 font-semibold text-ink">{item.interpreter}</p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-line/70 pt-3">
                <span className="text-xs text-muted">Visa Checklist Stage</span>
                <select
                  value={item.visaStatus}
                  onChange={(e) => updateTravelVisa(item.id, e.target.value)}
                  className="rounded-xl border border-line bg-canvas px-3 py-1.5 text-xs font-medium"
                >
                  {VISA_OPTS.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
          </RevealCard>
        ))}
      </div>
    </div>
  );
}
