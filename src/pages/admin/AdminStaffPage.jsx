import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, X, Globe2, Briefcase } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { RevealCard } from '../../components/PortalVisuals';

const DOT = { Online: 'bg-emerald-500', Away: 'bg-amber-500', Offline: 'bg-slate-400' };

export function AdminStaffPage() {
  const { staff, addStaff } = useAdmin();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', role: 'Patient Coordinator', languages: 'EN, BN, HI' });

  const handleAdd = (e) => {
    e.preventDefault();
    const initials = form.name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((x) => x[0]?.toUpperCase() || '')
      .join('');
    addStaff({ id: `STF-${Date.now()}`, initials: initials || 'ST', ...form, activeCases: 0, status: 'Online' });
    setForm({ name: '', role: 'Patient Coordinator', languages: 'EN, BN, HI' });
    setOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-medium text-ink">Staff Management</h1>
          <p className="mt-1 text-xs text-muted">Lean coordination team & language coverage.</p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#071F1D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-brand-900"
        >
          <Plus className="h-4 w-4" /> Add Member
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {staff.map((m, idx) => (
          <RevealCard key={m.id} delay={0.05 * idx}>
            <div className="card-surface card-hover rounded-3xl p-5">
              <div className="flex items-center gap-3.5">
                <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#071F1D] text-sm font-bold text-emerald-200">
                  {m.initials}
                  <span className={`absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white ${DOT[m.status]}`} />
                </div>
                <div className="min-w-0">
                  <h2 className="truncate text-sm font-bold text-ink">{m.name}</h2>
                  <p className="flex items-center gap-1 text-xs text-muted">
                    <Briefcase className="h-3 w-3 text-brand-700" /> {m.role}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-line/70 pt-3 text-xs">
                <span className="inline-flex items-center gap-1 text-muted">
                  <Globe2 className="h-3.5 w-3.5 text-brand-700" /> {m.languages}
                </span>
                <span className="rounded-full bg-brand-50 px-2.5 py-0.5 font-bold text-brand-900">
                  {m.activeCases} cases
                </span>
              </div>
            </div>
          </RevealCard>
        ))}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          >
            <motion.form
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleAdd}
              className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl space-y-3"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-ink">Add Team Member</h3>
                <button type="button" onClick={() => setOpen(false)}><X className="h-5 w-5 text-muted" /></button>
              </div>
              <input required placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm" />
              <input required placeholder="Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm" />
              <input required placeholder="Languages (e.g. EN, BN, HI)" value={form.languages} onChange={(e) => setForm({ ...form, languages: e.target.value })} className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm" />
              <button type="submit" className="w-full rounded-xl bg-[#071F1D] py-2.5 text-xs font-semibold text-white">Add Staff</button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
