import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Video, Building2, Clock, CalendarDays, X, CheckCircle2 } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { RevealCard } from '../../components/PortalVisuals';

const WEEK_STRIP = [
  { day: 'Mon', num: '21', active: false, dot: false },
  { day: 'Tue', num: '22', active: false, dot: false },
  { day: 'Wed', num: '23', active: true, dot: true },
  { day: 'Thu', num: '24', active: false, dot: false },
  { day: 'Fri', num: '25', active: false, dot: false },
  { day: 'Sat', num: '26', active: false, dot: false },
  { day: 'Sun', num: '27', active: false, dot: false },
];

const STATUS_BADGE = {
  Confirmed: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Scheduled: 'bg-brand-50 text-brand-900 border-brand-100',
  'Pending Visa': 'bg-accent-soft text-[#7C4B12] border-amber-200',
  'Reschedule Requested': 'bg-sky-50 text-sky-800 border-sky-200',
  Completed: 'bg-slate-100 text-slate-600 border-slate-200',
};

export function PatientAppointmentsPage() {
  const { appointments, rescheduleAppointment } = usePortal();
  const [tab, setTab] = useState('upcoming');
  const [editing, setEditing] = useState(null);
  const [newSlot, setNewSlot] = useState('Thu, 24 Dec');
  const [newTime, setNewTime] = useState('03:00 PM IST');

  const list =
    tab === 'upcoming'
      ? appointments.filter((a) => a.status !== 'Completed')
      : appointments.filter((a) => a.status === 'Completed');

  const saveReschedule = (e) => {
    e.preventDefault();
    if (!editing) return;
    rescheduleAppointment(editing.id, newSlot, newTime);
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-medium text-ink">My Appointments</h1>
          <p className="mt-1 text-sm text-muted">Video reviews and Mumbai hospital consultations.</p>
        </div>
        <div className="inline-flex rounded-xl border border-line bg-white p-1">
          {['upcoming', 'completed'].map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setTab(k)}
              className={`rounded-lg px-4 py-1.5 text-xs font-semibold capitalize transition-colors ${
                tab === k ? 'bg-brand-900 text-white' : 'text-muted hover:text-ink'
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      {/* Visual Week Strip */}
      <RevealCard className="card-surface rounded-3xl p-5">
        <div className="mb-3 flex items-center justify-between text-xs font-semibold text-muted">
          <span className="inline-flex items-center gap-1.5 text-ink">
            <CalendarDays className="h-4 w-4 text-brand-700" /> December 2026
          </span>
          <span className="text-brand-800">Next video review: Wed, 23 Dec</span>
        </div>
        <div className="grid grid-cols-7 gap-2">
          {WEEK_STRIP.map((d) => (
            <div
              key={d.num}
              className={`flex flex-col items-center rounded-2xl py-3 transition-transform hover:-translate-y-0.5 ${
                d.active
                  ? 'bg-brand-900 text-white shadow-md'
                  : 'bg-canvas text-ink ring-1 ring-line/60'
              }`}
            >
              <span className={`text-[10px] font-medium ${d.active ? 'text-brand-100' : 'text-muted'}`}>
                {d.day}
              </span>
              <span className="mt-1 text-base font-bold">{d.num}</span>
              <span
                className={`mt-1.5 h-1.5 w-1.5 rounded-full ${
                  d.dot ? (d.active ? 'bg-emerald-300' : 'bg-brand-700') : 'bg-transparent'
                }`}
              />
            </div>
          ))}
        </div>
      </RevealCard>

      {/* Appointment Ticket Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {list.map((apt, idx) => (
          <RevealCard key={apt.id} delay={0.07 * idx}>
            <div className="card-surface card-hover flex h-full flex-col justify-between rounded-3xl p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                      STATUS_BADGE[apt.status] || 'bg-canvas border-line text-ink'
                    }`}
                  >
                    {apt.status === 'Completed' && <CheckCircle2 className="h-3 w-3" />}
                    {apt.status}
                  </span>
                  <span className="text-[11px] font-bold text-brand-700">{apt.countdown}</span>
                </div>

                <div className="mt-4 flex items-start gap-3.5">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                      apt.mode === 'Video Call'
                        ? 'bg-brand-50 text-brand-800'
                        : 'bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    {apt.mode === 'Video Call' ? (
                      <Video className="h-5.5 w-5.5" />
                    ) : (
                      <Building2 className="h-5.5 w-5.5" />
                    )}
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-ink">{apt.title}</h2>
                    <p className="text-xs text-muted">{apt.doctor}</p>
                    <p className="mt-0.5 text-xs font-medium text-brand-800">{apt.hospital}</p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between rounded-2xl bg-canvas px-4 py-3 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
                    <Clock className="h-3.5 w-3.5 text-brand-700" /> {apt.dayLabel}
                  </span>
                  <span className="font-bold text-brand-900">{apt.time}</span>
                </div>
              </div>

              {apt.status !== 'Completed' && (
                <div className="mt-4 flex gap-2">
                  {apt.mode === 'Video Call' && (
                    <button
                      type="button"
                      className="flex-1 rounded-xl bg-brand-900 py-2 text-xs font-semibold text-white hover:bg-brand-800"
                    >
                      Join Room (Demo)
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setEditing(apt)}
                    className="flex-1 rounded-xl border border-line bg-white py-2 text-xs font-semibold text-ink hover:border-brand-700"
                  >
                    Reschedule
                  </button>
                </div>
              )}
            </div>
          </RevealCard>
        ))}
      </div>

      {/* Reschedule Modal */}
      <AnimatePresence>
        {editing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-brand-950/50 p-4 backdrop-blur-xs"
            onClick={() => setEditing(null)}
          >
            <motion.form
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={saveReschedule}
              className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-ink">Request New Slot</h3>
                <button type="button" onClick={() => setEditing(null)}>
                  <X className="h-5 w-5 text-muted" />
                </button>
              </div>
              <p className="mt-1 text-xs text-muted">{editing.title}</p>
              <div className="mt-4 space-y-3">
                <select
                  value={newSlot}
                  onChange={(e) => setNewSlot(e.target.value)}
                  className="w-full rounded-xl border border-line bg-canvas px-3 py-2.5 text-sm"
                >
                  <option>Thu, 24 Dec</option>
                  <option>Sat, 26 Dec</option>
                  <option>Mon, 28 Dec</option>
                </select>
                <select
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="w-full rounded-xl border border-line bg-canvas px-3 py-2.5 text-sm"
                >
                  <option>10:30 AM IST</option>
                  <option>03:00 PM IST</option>
                  <option>05:30 PM IST</option>
                </select>
              </div>
              <button
                type="submit"
                className="mt-5 w-full rounded-xl bg-brand-900 py-2.5 text-xs font-semibold text-white hover:bg-brand-800"
              >
                Confirm Request
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
