import { useAdmin } from '../../context/AdminContext';
import { AdminBadge } from '../../components/AdminVisuals';
import { RevealCard } from '../../components/PortalVisuals';
import { formatCurrency } from '../../utils/format';

const STATUS_OPTS = ['Draft', 'Sent to Patient', 'Approved by Patient', 'Finalised'];
const TONE = { Draft: 'amber', 'Sent to Patient': 'sky', 'Approved by Patient': 'teal', Finalised: 'emerald' };

export function AdminEstimatesPage() {
  const { estimates, updateEstimateStatus } = useAdmin();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-medium text-ink">Estimate Management</h1>
        <p className="mt-1 text-xs text-muted">Direct hospital billing separated from Kayo Care coordination fees.</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {estimates.map((est, idx) => {
          const total = est.hospitalDirect + est.travelStay + est.coordFee;
          const pctHosp = Math.round((est.hospitalDirect / total) * 100);
          const pctTravel = Math.round((est.travelStay / total) * 100);
          const pctFee = 100 - pctHosp - pctTravel;

          return (
            <RevealCard key={est.id} delay={0.06 * idx}>
              <div className="card-surface rounded-3xl p-6">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-bold text-brand-700">{est.id} · {est.date}</span>
                    <h2 className="mt-0.5 text-lg font-bold text-ink">{est.patient}</h2>
                    <p className="text-xs text-muted">{est.treatment}</p>
                  </div>
                  <AdminBadge variant={TONE[est.status]}>{est.status}</AdminBadge>
                </div>

                {/* Visual Stacked Cost Bar */}
                <div className="mt-5 flex h-3 w-full overflow-hidden rounded-full bg-canvas">
                  <div style={{ width: `${pctHosp}%` }} className="bg-brand-900" title="Hospital Direct" />
                  <div style={{ width: `${pctTravel}%` }} className="bg-brand-600" title="Travel & Stay" />
                  <div style={{ width: `${pctFee}%` }} className="bg-accent" title="Coord Fee" />
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                  <div className="rounded-xl bg-canvas p-2.5">
                    <p className="text-[10px] text-muted">Hospital Direct</p>
                    <p className="font-bold text-brand-950">{formatCurrency(est.hospitalDirect, 'INR')}</p>
                  </div>
                  <div className="rounded-xl bg-canvas p-2.5">
                    <p className="text-[10px] text-muted">Travel & Stay</p>
                    <p className="font-bold text-ink">{formatCurrency(est.travelStay, 'INR')}</p>
                  </div>
                  <div className="rounded-xl bg-accent-soft p-2.5">
                    <p className="text-[10px] text-[#7C4B12]">Kayo Care Fee</p>
                    <p className="font-bold text-[#7C4B12]">{formatCurrency(est.coordFee, 'INR')}</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-line/70 pt-3">
                  <p className="text-sm font-bold text-ink">Total: {formatCurrency(total, 'INR')}</p>
                  <select
                    value={est.status}
                    onChange={(e) => updateEstimateStatus(est.id, e.target.value)}
                    className="rounded-xl border border-line bg-canvas px-3 py-1.5 text-xs font-medium"
                  >
                    {STATUS_OPTS.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>
            </RevealCard>
          );
        })}
      </div>
    </div>
  );
}
