import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ShieldCheck, Building2 } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { RevealCard, ToggleSwitch } from '../../components/PortalVisuals';

export function AdminSettingsPage() {
  const { settings, updateSettings } = useAdmin();
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="font-display text-3xl font-medium text-ink">Settings</h1>
        <p className="mt-1 text-xs text-muted">Company profile, billing policy & compliance toggles.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <RevealCard className="card-surface rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-ink">
            <Building2 className="h-4.5 w-4.5 text-brand-700" /> Entity & Defaults
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-muted">Company Name</label>
              <input
                type="text"
                value={settings.companyName}
                onChange={(e) => updateSettings({ companyName: e.target.value })}
                className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-muted">Registered Operations Base</label>
              <input
                type="text"
                value={settings.location}
                onChange={(e) => updateSettings({ location: e.target.value })}
                className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-muted">Default Currency</label>
              <select
                value={settings.defaultCurrency}
                onChange={(e) => updateSettings({ defaultCurrency: e.target.value })}
                className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm"
              >
                <option value="INR">INR (₹)</option>
                <option value="USD">USD ($)</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-muted">Default Coordination Fee (INR)</label>
              <input
                type="number"
                value={settings.defaultCoordFee}
                onChange={(e) => updateSettings({ defaultCoordFee: Number(e.target.value) })}
                className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>
        </RevealCard>

        <RevealCard delay={0.08} className="card-surface rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-ink">
            <ShieldCheck className="h-4.5 w-4.5 text-emerald-700" /> Compliance & Workflow Guards
          </div>
          {[
            ['nabhChecklistMode', 'NABH MVTF Readiness Mode', 'Enforce documentation & grievance checklist before empanelment.'],
            ['dpdpStrictConsent', 'Strict DPDP Consent Gate', 'Block report routing until informed consent checkbox is logged.'],
            ['directBillingOnly', 'Direct Hospital Billing Policy', 'Keep hospital invoices strictly separate from facilitator fees.'],
            ['whatsappAlerts', 'WhatsApp Business Alerts', 'Notify coordinators on new international enquiries.'],
            ['autoAssignCoordinator', 'Auto-Assign Regional Coordinator', 'Route BD enquiries to Bengali-speaking & NP enquiries to Nepali-speaking staff.'],
          ].map(([key, title, desc]) => (
            <div key={key} className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-canvas/70 px-5 py-3.5">
              <div>
                <p className="text-sm font-semibold text-ink">{title}</p>
                <p className="text-xs text-muted">{desc}</p>
              </div>
              <ToggleSwitch
                checked={settings[key]}
                label={title}
                onChange={(val) => updateSettings({ [key]: val })}
              />
            </div>
          ))}
        </RevealCard>

        <div className="flex items-center justify-between">
          <div>
            {saved && (
              <motion.span
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700"
              >
                <CheckCircle2 className="h-4 w-4" /> Settings updated locally
              </motion.span>
            )}
          </div>
          <button
            type="submit"
            className="rounded-xl bg-[#071F1D] px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-900"
          >
            Save Settings
          </button>
        </div>
      </form>
    </div>
  );
}
