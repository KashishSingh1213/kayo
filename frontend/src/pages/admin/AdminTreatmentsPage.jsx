import { useAdmin } from '../../context/AdminContext';
import { AdminBadge } from '../../components/AdminVisuals';
import { RevealCard, ToggleSwitch } from '../../components/PortalVisuals';
import { formatCurrency } from '../../utils/format';

export function AdminTreatmentsPage() {
  const { treatments, toggleTreatmentActive } = useAdmin();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-medium text-ink">Treatment Management</h1>
        <p className="mt-1 text-xs text-muted">Indicative planning bands & public visibility toggles.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {treatments.map((tr, idx) => (
          <RevealCard key={tr.id} delay={0.05 * idx}>
            <div className={`card-surface rounded-3xl p-6 transition-opacity ${tr.active ? '' : 'opacity-60'}`}>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <AdminBadge variant={tr.focus ? 'emerald' : 'slate'}>{tr.dept}</AdminBadge>
                  {tr.focus && <span className="text-[10px] font-bold uppercase text-brand-700">Focus</span>}
                </div>
                <ToggleSwitch
                  checked={tr.active}
                  label={tr.name}
                  onChange={() => toggleTreatmentActive(tr.id)}
                />
              </div>
              <h2 className="mt-3 text-base font-bold text-ink">{tr.name}</h2>
              <div className="mt-4 rounded-2xl bg-canvas p-3.5 text-xs">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">Indicative Range</p>
                <p className="mt-1 text-sm font-bold text-brand-950">
                  {formatCurrency(tr.minInr, 'INR')} – {formatCurrency(tr.maxInr, 'INR')}
                </p>
                <p className="mt-1 text-[11px] text-muted">Est. Stay: {tr.stayDays}</p>
              </div>
            </div>
          </RevealCard>
        ))}
      </div>
    </div>
  );
}
