import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAdmin } from '../../context/AdminContext';
import { AdminBadge } from '../../components/AdminVisuals';
import { formatCurrency } from '../../utils/format';

const STATUS_OPTS = ['New', 'Under Review', 'Estimate Ready', 'Visa Stage', 'Converted'];
const TONE = {
  New: 'amber',
  'Under Review': 'sky',
  'Estimate Ready': 'teal',
  'Visa Stage': 'emerald',
  Converted: 'emerald',
};

export function AdminEnquiriesPage() {
  const { enquiries, updateEnquiryStatus } = useAdmin();
  const [view, setView] = useState('board');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-medium text-ink">Enquiry Management</h1>
          <p className="mt-1 text-xs text-muted">Pipeline across Bangladesh, Nepal, Nigeria & Kenya.</p>
        </div>
        <div className="inline-flex rounded-xl border border-line bg-white p-1">
          {['board', 'table'].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setView(v)}
              className={`rounded-lg px-4 py-1.5 text-xs font-semibold capitalize ${
                view === v ? 'bg-[#071F1D] text-white' : 'text-muted'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {view === 'board' ? (
        <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-5">
          {STATUS_OPTS.map((col) => {
            const items = enquiries.filter((e) => e.status === col);
            return (
              <div key={col} className="rounded-2xl border border-line bg-white/60 p-3">
                <div className="mb-3 flex items-center justify-between px-1">
                  <span className="text-xs font-bold text-ink">{col}</span>
                  <span className="rounded-full bg-brand-100 px-2 py-0.5 text-[10px] font-bold text-brand-900">
                    {items.length}
                  </span>
                </div>
                <div className="space-y-2.5">
                  {items.map((item) => (
                    <motion.div
                      layout
                      key={item.id}
                      className="card-surface rounded-2xl p-3.5 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-brand-700">{item.id}</span>
                        <span className="text-[10px] text-muted">{item.updated}</span>
                      </div>
                      <p className="mt-1.5 font-bold text-ink">{item.patient}</p>
                      <p className="text-[11px] text-muted">{item.dept} · {item.country}</p>
                      <p className="mt-2 font-bold text-brand-950">{formatCurrency(item.value, 'INR')}</p>
                      <select
                        value={item.status}
                        onChange={(e) => updateEnquiryStatus(item.id, e.target.value)}
                        className="mt-2.5 w-full rounded-lg border border-line bg-canvas px-2 py-1 text-[11px] font-medium focus:outline-none"
                      >
                        {STATUS_OPTS.map((st) => (
                          <option key={st}>{st}</option>
                        ))}
                      </select>
                    </motion.div>
                  ))}
                  {items.length === 0 && (
                    <div className="rounded-xl border border-dashed border-line py-6 text-center text-[11px] text-muted">
                      Empty
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="card-surface overflow-x-auto rounded-3xl">
          <table className="w-full min-w-[720px] text-left text-xs sm:text-sm">
            <thead className="border-b border-line bg-canvas text-[11px] uppercase tracking-wider text-muted">
              <tr>
                <th className="px-5 py-3.5">ID</th>
                <th className="px-5 py-3.5">Patient</th>
                <th className="px-5 py-3.5">Dept</th>
                <th className="px-5 py-3.5">Market</th>
                <th className="px-5 py-3.5">Indicative</th>
                <th className="px-5 py-3.5">Owner</th>
                <th className="px-5 py-3.5">Stage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {enquiries.map((e) => (
                <tr key={e.id} className="hover:bg-canvas/50">
                  <td className="px-5 py-3.5 font-bold text-brand-800">{e.id}</td>
                  <td className="px-5 py-3.5 font-semibold text-ink">{e.patient}</td>
                  <td className="px-5 py-3.5 text-muted">{e.dept}</td>
                  <td className="px-5 py-3.5 text-muted">{e.country}</td>
                  <td className="px-5 py-3.5 font-semibold">{formatCurrency(e.value, 'INR')}</td>
                  <td className="px-5 py-3.5 text-muted">{e.owner}</td>
                  <td className="px-5 py-3.5">
                    <AdminBadge variant={TONE[e.status]}>{e.status}</AdminBadge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
