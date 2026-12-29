import { useState } from 'react';
import { Hotel, CarFront, Plane, Languages } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { AdminBadge } from '../../components/AdminVisuals';
import { formatCurrency } from '../../utils/format';

const TYPE_ICON = { Hotel, Transfer: CarFront, Flight: Plane, Interpreter: Languages };
const STATUS_OPTS = ['Pending Visa', 'Hold', 'Confirmed', 'Cancelled'];
const TONE = { Confirmed: 'emerald', Hold: 'amber', 'Pending Visa': 'sky', Cancelled: 'red' };

export function AdminBookingsPage() {
  const { bookings, updateBookingStatus } = useAdmin();
  const [filter, setFilter] = useState('All');

  const list = filter === 'All' ? bookings : bookings.filter((b) => b.type === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-medium text-ink">Booking Management</h1>
          <p className="mt-1 text-xs text-muted">Supplier holds, transfers, flights & interpreters.</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {['All', 'Hotel', 'Transfer', 'Flight', 'Interpreter'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilter(t)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                filter === t ? 'bg-[#071F1D] text-white' : 'border border-line bg-white text-muted'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="card-surface overflow-x-auto rounded-3xl">
        <table className="w-full min-w-[740px] text-left text-xs sm:text-sm">
          <thead className="border-b border-line bg-canvas text-[11px] uppercase tracking-wider text-muted">
            <tr>
              <th className="px-5 py-3.5">Ref</th>
              <th className="px-5 py-3.5">Patient</th>
              <th className="px-5 py-3.5">Category</th>
              <th className="px-5 py-3.5">Supplier</th>
              <th className="px-5 py-3.5">Amount</th>
              <th className="px-5 py-3.5">Payment Mode</th>
              <th className="px-5 py-3.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {list.map((b) => {
              const Icon = TYPE_ICON[b.type] || Hotel;
              return (
                <tr key={b.id} className="hover:bg-canvas/50">
                  <td className="px-5 py-3.5 font-bold text-brand-800">{b.id}</td>
                  <td className="px-5 py-3.5 font-semibold text-ink">{b.patient}</td>
                  <td className="px-5 py-3.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink">
                      <Icon className="h-3.5 w-3.5 text-brand-700" /> {b.type}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-muted">
                    {b.vendor} <span className="block text-[10px]">{b.nights}</span>
                  </td>
                  <td className="px-5 py-3.5 font-bold text-ink">{formatCurrency(b.amount, 'INR')}</td>
                  <td className="px-5 py-3.5 text-[11px] text-muted">{b.payMode}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <AdminBadge variant={TONE[b.status]}>{b.status}</AdminBadge>
                      <select
                        value={b.status}
                        onChange={(e) => updateBookingStatus(b.id, e.target.value)}
                        className="rounded-lg border border-line bg-canvas px-2 py-1 text-[11px]"
                      >
                        {STATUS_OPTS.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
