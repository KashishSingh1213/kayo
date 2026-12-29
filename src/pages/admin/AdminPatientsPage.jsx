import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { AdminBadge } from '../../components/AdminVisuals';
import { RadialRing, RevealCard } from '../../components/PortalVisuals';
import { formatCurrency } from '../../utils/format';

const STAGE_TONE = {
  'In India': 'emerald',
  Completed: 'slate',
  'Visa Stage': 'teal',
  'Estimate Ready': 'sky',
  'Under Review': 'amber',
};

export function AdminPatientsPage() {
  const { patients } = useAdmin();
  const [query, setQuery] = useState('');
  const [stage, setStage] = useState('All');

  const filtered = patients.filter((p) => {
    const q = query.toLowerCase();
    const matchQ =
      p.name.toLowerCase().includes(q) ||
      p.country.toLowerCase().includes(q) ||
      p.department.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q);
    const matchS = stage === 'All' || p.stage === stage;
    return matchQ && matchS;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-medium text-ink">Patient Management</h1>
          <p className="mt-1 text-xs text-muted">{patients.length} sample patient profiles</p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, country, ID..."
            className="w-full rounded-xl border border-line bg-white py-2 pl-9 pr-3 text-xs focus:border-brand-700 focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {['All', 'Under Review', 'Estimate Ready', 'Visa Stage', 'In India', 'Completed'].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStage(s)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              stage === s ? 'bg-[#071F1D] text-white' : 'border border-line bg-white text-muted hover:border-brand-700'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p, idx) => (
          <RevealCard key={p.id} delay={0.05 * idx}>
            <Link
              to={`/admin/patients/${p.id}`}
              className="card-surface card-hover flex h-full flex-col rounded-3xl p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-900 text-sm font-bold text-white">
                    {p.initials}
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-ink">{p.name}</h2>
                    <p className="text-[11px] text-muted">{p.id} · {p.city}, {p.country}</p>
                  </div>
                </div>
                <RadialRing value={p.progress} size={46} stroke={4.5} color="#0F4742" trackColor="#D9EAE8" textClass="text-[10px] text-brand-950" />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <AdminBadge variant={STAGE_TONE[p.stage]}>{p.stage}</AdminBadge>
                <AdminBadge variant="slate">{p.department}</AdminBadge>
                {p.consentVerified && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700">
                    <CheckCircle2 className="h-3 w-3" /> DPDP
                  </span>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-line/70 pt-3 text-xs">
                <span className="font-bold text-ink">{formatCurrency(p.budgetInr, 'INR')}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-brand-800">
                  Details <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </RevealCard>
        ))}
      </div>
    </div>
  );
}
