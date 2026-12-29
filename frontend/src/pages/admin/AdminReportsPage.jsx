import { MONTHLY_ENQUIRY_SERIES, MARKET_SHARE, DEPT_DEMAND } from '../../data/adminData';
import { AreaTrendChart, HorizontalBars } from '../../components/AdminVisuals';
import { CostDonutChart, RadialRing, RevealCard } from '../../components/PortalVisuals';

export function AdminReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-medium text-ink">Reports & Analytics</h1>
        <p className="mt-1 text-xs text-muted">Illustrative KPIs for planning & growth review.</p>
      </div>

      {/* Top 3 Radial Performance Rings */}
      <div className="grid gap-5 md:grid-cols-3">
        {[
          { title: 'Enquiry → Estimate', value: 64, color: '#0B332F', sub: 'SLA < 48h' },
          { title: 'Estimate → Travel', value: 33, color: '#10B981', sub: 'Target 40%' },
          { title: 'DPDP Consent Rate', value: 100, color: '#1E847A', sub: 'Strict Mode' },
        ].map((r, idx) => (
          <RevealCard key={r.title} delay={0.06 * idx} className="card-surface flex items-center justify-between rounded-3xl p-6">
            <div>
              <p className="text-xs font-semibold text-muted">{r.title}</p>
              <p className="mt-1 text-2xl font-bold text-ink">{r.value}%</p>
              <p className="mt-1 text-[11px] font-medium text-brand-700">{r.sub}</p>
            </div>
            <RadialRing
              value={r.value}
              size={84}
              stroke={8}
              color={r.color}
              trackColor="#D9EAE8"
              textClass="text-brand-950 text-sm"
            />
          </RevealCard>
        ))}
      </div>

      {/* Main Trend Chart */}
      <RevealCard delay={0.14} className="card-surface rounded-3xl p-6">
        <h2 className="text-base font-bold text-ink">Monthly Enquiry Funnel (Sample)</h2>
        <div className="mt-4">
          <AreaTrendChart data={MONTHLY_ENQUIRY_SERIES} />
        </div>
      </RevealCard>

      {/* Bottom Visual Split */}
      <div className="grid gap-6 lg:grid-cols-2">
        <RevealCard delay={0.2} className="card-surface rounded-3xl p-6">
          <h2 className="text-base font-bold text-ink">International Corridor Mix</h2>
          <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row sm:justify-around">
            <CostDonutChart data={MARKET_SHARE} size={180} stroke={24} />
            <div className="w-full space-y-2.5 sm:max-w-[200px]">
              {MARKET_SHARE.map((m) => (
                <div key={m.label} className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-2 text-muted">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: m.color }} />
                    {m.label}
                  </span>
                  <span className="font-bold text-ink">{m.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </RevealCard>

        <RevealCard delay={0.24} className="card-surface rounded-3xl p-6">
          <h2 className="text-base font-bold text-ink">Demand by Medical Speciality</h2>
          <div className="mt-6">
            <HorizontalBars items={DEPT_DEMAND} />
          </div>
        </RevealCard>
      </div>
    </div>
  );
}
