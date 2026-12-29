import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  Building2,
  MessageSquareText,
  FileText,
  PlaneTakeoff,
  Clock,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { CostDonutChart, RadialRing, RevealCard } from '../../components/PortalVisuals';
import { formatCurrency } from '../../utils/format';

export function PatientEnquiryDetailPage() {
  const { id } = useParams();
  const { enquiries, documents } = usePortal();
  const enquiry = enquiries.find((e) => e.id === id) || enquiries[0];

  const linkedDocs = documents.filter((d) => enquiry.documentIds.includes(d.id));

  return (
    <div className="space-y-6">
      <Link
        to="/patient/enquiries"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-brand-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Enquiries
      </Link>

      {/* Top Visual Summary Banner */}
      <div className="rounded-3xl bg-animated-teal p-6 text-white shadow-lg sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-bold">{enquiry.id}</span>
              <span className="rounded-full bg-emerald-400/20 px-3 py-0.5 text-[11px] font-semibold text-emerald-200">
                {enquiry.status}
              </span>
            </div>
            <h1 className="mt-3 font-display text-3xl font-medium sm:text-4xl">{enquiry.title}</h1>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-brand-100/90">
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5" /> {enquiry.hospital}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" /> Est. Stay: {enquiry.estimatedStay}
              </span>
            </div>
          </div>

          <RadialRing
            value={enquiry.progress}
            size={96}
            stroke={8}
            color="#5EEAD4"
            sublabel="PROGRESS"
          />
        </div>
      </div>

      {/* Main Split: Animated Timeline + Cost Donut Visual */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Timeline */}
        <RevealCard className="card-surface rounded-3xl p-6 lg:col-span-7">
          <h2 className="text-base font-bold text-ink">Case Milestones</h2>
          <div className="mt-6 space-y-4">
            {enquiry.timeline.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.08 * i }}
                className="flex items-center gap-4"
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    step.state === 'done'
                      ? 'bg-emerald-600 text-white'
                      : step.state === 'current'
                      ? 'bg-brand-900 text-white ring-4 ring-brand-100'
                      : 'bg-canvas text-muted ring-1 ring-line'
                  }`}
                >
                  {step.state === 'done' ? <CheckCircle2 className="h-4.5 w-4.5" /> : i + 1}
                </div>
                <div className="flex flex-1 items-center justify-between rounded-2xl border border-line/80 bg-canvas/60 px-4 py-3">
                  <span className="text-sm font-semibold text-ink">{step.step}</span>
                  <span
                    className={`text-xs font-semibold ${
                      step.state === 'done'
                        ? 'text-emerald-700'
                        : step.state === 'current'
                        ? 'text-brand-800'
                        : 'text-muted'
                    }`}
                  >
                    {step.date}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </RevealCard>

        {/* Cost Split Donut */}
        <RevealCard delay={0.12} className="card-surface flex flex-col justify-between rounded-3xl p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-ink">Indicative Budget Split</h2>
              <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-[10px] font-bold text-[#7C4B12]">
                Direct Pay
              </span>
            </div>
            <div className="my-6 flex justify-center">
              <CostDonutChart data={enquiry.costSplit} size={184} stroke={22} />
            </div>
            <div className="space-y-2.5">
              {enquiry.costSplit.map((row) => (
                <div key={row.label} className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-2 text-muted">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: row.color }} />
                    {row.label}
                  </span>
                  <span className="font-bold text-ink">{formatCurrency(row.value, 'INR')}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-line pt-4">
            <Link
              to="/patient/messages"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-900 py-2.5 text-xs font-semibold text-white hover:bg-brand-800"
            >
              <MessageSquareText className="h-3.5 w-3.5" /> Message
            </Link>
            <Link
              to="/patient/travel"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-line bg-white py-2.5 text-xs font-semibold text-ink hover:border-brand-700"
            >
              <PlaneTakeoff className="h-3.5 w-3.5" /> Travel Plan
            </Link>
          </div>
        </RevealCard>
      </div>

      {/* Linked Files Strip */}
      <RevealCard delay={0.2} className="card-surface rounded-3xl p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-ink">Linked Documents ({linkedDocs.length})</h2>
          <Link to="/patient/documents" className="text-xs font-semibold text-brand-800 hover:underline">
            Manage Vault →
          </Link>
        </div>
        {linkedDocs.length === 0 ? (
          <p className="mt-3 text-xs text-muted">No files attached to this case yet.</p>
        ) : (
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {linkedDocs.map((doc) => (
              <div key={doc.id} className="flex items-center gap-3 rounded-2xl border border-line bg-canvas p-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-800">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-ink">{doc.name}</p>
                  <p className="text-[10px] text-muted">{doc.size} · {doc.status}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </RevealCard>
    </div>
  );
}
