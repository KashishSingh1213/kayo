import { useState } from 'react';
import { Plus, Stethoscope, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAdmin } from '../../context/AdminContext';
import { AdminBadge } from '../../components/AdminVisuals';
import { RevealCard } from '../../components/PortalVisuals';

export function AdminDoctorsPage() {
  const { doctors, addDoctor } = useAdmin();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', dept: 'Orthopaedics', hospital: 'Kokilaben Hospital', exp: '10+ yrs', languages: 'EN, HI' });

  const handleAdd = (e) => {
    e.preventDefault();
    addDoctor({ id: `DR-${Date.now()}`, ...form, status: 'Sample Template' });
    setForm({ name: '', dept: 'Orthopaedics', hospital: 'Kokilaben Hospital', exp: '10+ yrs', languages: 'EN, HI' });
    setOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-medium text-ink">Doctor Management</h1>
          <p className="mt-1 text-xs text-muted">Sample specialist templates pending written authorisation.</p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#071F1D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-brand-900"
        >
          <Plus className="h-4 w-4" /> Add Profile
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {doctors.map((d, idx) => (
          <RevealCard key={d.id} delay={0.05 * idx}>
            <div className="card-surface card-hover rounded-3xl p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-800">
                  <Stethoscope className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <AdminBadge variant="amber">{d.status}</AdminBadge>
                  <h2 className="mt-2 truncate text-sm font-bold text-ink">{d.name}</h2>
                  <p className="text-xs font-medium text-brand-800">{d.dept}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-line/70 pt-3 text-[11px] text-muted">
                <span>{d.hospital}</span>
                <span className="font-semibold text-ink">{d.exp} · {d.languages}</span>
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
                <h3 className="text-base font-bold text-ink">Add Specialist Template</h3>
                <button type="button" onClick={() => setOpen(false)}><X className="h-5 w-5 text-muted" /></button>
              </div>
              <input required placeholder="Display Label" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm" />
              <input required placeholder="Department" value={form.dept} onChange={(e) => setForm({ ...form, dept: e.target.value })} className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm" />
              <input required placeholder="Hospital" value={form.hospital} onChange={(e) => setForm({ ...form, hospital: e.target.value })} className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm" />
              <div className="grid grid-cols-2 gap-3">
                <input placeholder="Experience" value={form.exp} onChange={(e) => setForm({ ...form, exp: e.target.value })} className="rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm" />
                <input placeholder="Languages" value={form.languages} onChange={(e) => setForm({ ...form, languages: e.target.value })} className="rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm" />
              </div>
              <button type="submit" className="w-full rounded-xl bg-[#071F1D] py-2.5 text-xs font-semibold text-white">Save Template</button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
