import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Plus, Building2, Clock } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { RadialRing, RevealCard } from '../../components/PortalVisuals';
import { formatCurrency } from '../../utils/format';

const STATUS_STYLE = {
  'Visa Stage': 'bg-emerald-50 text-emerald-800 border-emerald-200',
  'Estimate Ready': 'bg-brand-50 text-brand-900 border-brand-100',
  'Under Review': 'bg-accent-soft text-[#7C4B12] border-amber-200',
};

export function PatientEnquiriesPage() {
  const { enquiries } = usePortal();
  const [filter, setFilter] = useState('All');
  const filters = ['All', 'Visa Stage', 'Estimate Ready', 'Under Review'];

  const list = filter === 'All' ? enquiries : enquiries.filter((e) => e.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-medium text-ink">My Enquiries</h1>
          <p className="mt-1 text-sm text-muted">Track every active hospital review in one visual board.</p>
        </div>
        <Link
          to="/request-consultation"
          className="inline-flex items-center gap-1.5 rounded-xl bg-brand-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-brand-800"
        >
          <Plus className="h-4 w-4" /> New Enquiry
        </Link>
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              filter === f
                ? 'bg-brand-900 text-white shadow-xs'
                : 'border border-line bg-white text-muted hover:border-brand-700 hover:text-ink'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Visual Cards Grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {list.map((enq, idx) => (
          <RevealCard key={enq.id} delay={0.07 * idx}>
            <Link
              to={`/patient/enquiries/${enq.id}`}
              className="card-surface card-hover flex h-full flex-col rounded-3xl p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span
                    className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                      STATUS_STYLE[enq.status] || 'bg-canvas text-ink border-line'
                    }`}
                  >
                    {enq.status}
                  </span>
                  <p className="mt-2 text-[11px] font-bold tracking-wider text-brand-700">{enq.id}</p>
                </div>
                <RadialRing
                  value={enq.progress}
                  size={56}
                  stroke={5.5}
                  color="#0F4742"
                  trackColor="#D9EAE8"
                  textClass="text-brand-950 text-xs"
                  label={`${enq.progress}%`}
                />
              </div>

              <h2 className="mt-3 text-lg font-bold text-ink">{enq.title}</h2>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
                <Building2 className="h-3.5 w-3.5 text-brand-700" /> {enq.hospital}
              </p>

              {/* Progress Bar */}
              <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-brand-50">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${enq.progress}%` }}
                  transition={{ duration: 0.9, delay: 0.1 * idx }}
                  className="h-full rounded-full bg-gradient-to-r from-brand-800 to-emerald-500"
                />
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-line/70 pt-4 text-xs">
                <div>
                  <p className="text-[10px] text-muted">Indicative Total</p>
                  <p className="font-bold text-ink">{formatCurrency(enq.indicativeTotal, 'INR')}</p>
                </div>
                <span className="inline-flex items-center gap-1 font-semibold text-brand-800">
                  <Clock className="h-3 w-3" /> {enq.updatedAt}
                </span>
              </div>

              <div className="mt-3 flex items-center justify-end gap-1 text-xs font-semibold text-brand-900">
                Open Case <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          </RevealCard>
        ))}
      </div>
    </div>
  );
}
