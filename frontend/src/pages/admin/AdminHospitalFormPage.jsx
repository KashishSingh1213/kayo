import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

export function AdminHospitalFormPage() {
  const [params] = useSearchParams();
  const editId = params.get('id');
  const navigate = useNavigate();
  const { hospitals, saveHospital } = useAdmin();

  const existing = editId ? hospitals.find((h) => h.id === editId) : null;

  const [form, setForm] = useState({
    id: existing?.id || '',
    name: existing?.name || '',
    city: existing?.city || 'Mumbai',
    area: existing?.area || '',
    airportKm: existing?.airportKm || 12,
    status: existing?.status || 'Prospective',
    feeModel: existing?.feeModel || 'Direct Billing',
    contactDesk: existing?.contactDesk || '',
    specialtiesText: existing ? existing.specialties.join(', ') : 'Orthopaedics, Cardiology',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    saveHospital({
      id: form.id || `hosp-${Date.now()}`,
      name: form.name,
      city: form.city,
      area: form.area,
      airportKm: Number(form.airportKm) || 10,
      status: form.status,
      feeModel: form.feeModel,
      contactDesk: form.contactDesk,
      specialties: form.specialtiesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    });
    navigate('/admin/hospitals');
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link to="/admin/hospitals" className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-brand-900">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Hospitals
      </Link>

      <div>
        <h1 className="font-display text-3xl font-medium text-ink">
          {existing ? 'Edit Hospital Profile' : 'Add New Hospital'}
        </h1>
        <p className="mt-1 text-xs text-muted">Changes update the live demo list immediately.</p>
      </div>

      <form onSubmit={handleSubmit} className="card-surface rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-semibold text-muted">Hospital Name *</label>
            <input
              required
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm focus:border-brand-700 focus:bg-white focus:outline-none"
              placeholder="e.g. Hindujahospital / Jupiter Hospital Thane"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-muted">City</label>
            <select
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm focus:outline-none"
            >
              <option>Mumbai</option>
              <option>Navi Mumbai</option>
              <option>Thane</option>
              <option>Delhi NCR</option>
              <option>Chennai</option>
              <option>Bengaluru</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-muted">Area / Locality *</label>
            <input
              required
              type="text"
              value={form.area}
              onChange={(e) => setForm({ ...form, area: e.target.value })}
              className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-muted">Agreement Status</label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm focus:outline-none"
            >
              <option>Prospective</option>
              <option>In Discussion</option>
              <option>Signed</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-muted">Distance from CSMIA (km)</label>
            <input
              type="number"
              min={1}
              value={form.airportKm}
              onChange={(e) => setForm({ ...form, airportKm: e.target.value })}
              className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm focus:outline-none"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-semibold text-muted">Specialties (comma-separated)</label>
            <input
              type="text"
              value={form.specialtiesText}
              onChange={(e) => setForm({ ...form, specialtiesText: e.target.value })}
              className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-muted">Billing Model</label>
            <input
              type="text"
              value={form.feeModel}
              onChange={(e) => setForm({ ...form, feeModel: e.target.value })}
              className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-muted">Intl. Desk Contact Email</label>
            <input
              type="email"
              value={form.contactDesk}
              onChange={(e) => setForm({ ...form, contactDesk: e.target.value })}
              className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm focus:outline-none"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 border-t border-line pt-5">
          <Link to="/admin/hospitals" className="rounded-xl border border-line bg-white px-5 py-2.5 text-xs font-semibold text-ink">
            Cancel
          </Link>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#071F1D] px-6 py-2.5 text-xs font-semibold text-white hover:bg-brand-900"
          >
            <Save className="h-3.5 w-3.5" /> Save Hospital
          </button>
        </div>
      </form>
    </div>
  );
}
