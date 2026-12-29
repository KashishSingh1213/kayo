import { Video, Building2, Clock } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { AdminBadge } from '../../components/AdminVisuals';

const STATUS_OPTS = ['Requested', 'Pending', 'Confirmed', 'Completed'];
const TONE = { Confirmed: 'emerald', Pending: 'amber', Requested: 'sky', Completed: 'slate' };

export function AdminAppointmentsPage() {
  const { appointments, updateAppointmentStatus } = useAdmin();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-medium text-ink">Appointment Management</h1>
        <p className="mt-1 text-xs text-muted">Video reviews and hospital outpatient consultations.</p>
      </div>

      <div className="card-surface overflow-x-auto rounded-3xl">
        <table className="w-full min-w-[740px] text-left text-xs sm:text-sm">
          <thead className="border-b border-line bg-canvas text-[11px] uppercase tracking-wider text-muted">
            <tr>
              <th className="px-5 py-3.5">Slot</th>
              <th className="px-5 py-3.5">Patient</th>
              <th className="px-5 py-3.5">Department</th>
              <th className="px-5 py-3.5">Mode</th>
              <th className="px-5 py-3.5">Schedule</th>
              <th className="px-5 py-3.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {appointments.map((apt) => (
              <tr key={apt.id} className="hover:bg-canvas/50">
                <td className="px-5 py-3.5 font-bold text-brand-800">{apt.id}</td>
                <td className="px-5 py-3.5 font-semibold text-ink">{apt.patient}</td>
                <td className="px-5 py-3.5 text-muted">{apt.dept} · {apt.hospital}</td>
                <td className="px-5 py-3.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink">
                    {apt.mode === 'Video Call' ? (
                      <Video className="h-3.5 w-3.5 text-brand-700" />
                    ) : (
                      <Building2 className="h-3.5 w-3.5 text-emerald-700" />
                    )}
                    {apt.mode}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-xs text-muted">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {apt.date} · {apt.time}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <AdminBadge variant={TONE[apt.status]}>{apt.status}</AdminBadge>
                    <select
                      value={apt.status}
                      onChange={(e) => updateAppointmentStatus(apt.id, e.target.value)}
                      className="rounded-lg border border-line bg-canvas px-2 py-1 text-[11px]"
                    >
                      {STATUS_OPTS.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
