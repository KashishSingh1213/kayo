import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarDays,
  FileText,
  Plane,
  CheckCircle2,
  ClipboardList,
  MessageSquareText,
  Upload,
  Clock,
  MapPin,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { TRAVEL_PLAN } from '../../data/portalData';
import { RadialRing, RevealCard } from '../../components/PortalVisuals';

export function PatientDashboardPage() {
  const { patient, enquiries, documents, appointments, unreadMessages } = usePortal();
  const activeEnquiry = enquiries[0];
  const nextAppt = appointments.find((a) => a.status !== 'Completed') || appointments[0];

  const kpis = [
    {
      label: 'Active Enquiries',
      value: enquiries.length,
      icon: ClipboardList,
      tone: 'bg-brand-50 text-brand-800',
      to: '/patient/enquiries',
    },
    {
      label: 'Vault Documents',
      value: documents.length,
      icon: FileText,
      tone: 'bg-emerald-50 text-emerald-700',
      to: '/patient/documents',
    },
    {
      label: 'Days to Flight',
      value: TRAVEL_PLAN.daysUntilFlight,
      icon: Plane,
      tone: 'bg-amber-50 text-accent',
      to: '/patient/travel',
    },
    {
      label: 'Unread Chats',
      value: unreadMessages,
      icon: MessageSquareText,
      tone: 'bg-sky-50 text-sky-700',
      to: '/patient/messages',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Hero Welcome Banner with Animated Radial Ring */}
      <div className="relative overflow-hidden rounded-3xl bg-animated-teal p-6 text-white shadow-lg sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-600/30 blur-3xl"
        />
        <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1 text-[11px] font-semibold text-brand-100 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {patient.id} · {activeEnquiry.status}
            </span>
            <h1 className="mt-3 font-display text-3xl font-medium sm:text-4xl">
              Hello, {patient.name.split(' ')[0]}
            </h1>
            <p className="mt-1.5 text-sm text-brand-100/85">
              {activeEnquiry.title} · {activeEnquiry.hospital}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link
                to={`/patient/enquiries/${activeEnquiry.id}`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-brand-950 transition-transform hover:-translate-y-0.5"
              >
                Track Enquiry <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/patient/documents"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md hover:bg-white/20"
              >
                <Upload className="h-3.5 w-3.5" /> Upload Scan
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-5 self-start rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md md:self-center">
            <RadialRing
              value={activeEnquiry.progress}
              size={104}
              stroke={9}
              color="#5EEAD4"
              sublabel="READY"
            />
            <div className="pr-2 text-xs">
              <p className="font-semibold text-white">Journey Progress</p>
              <p className="mt-1 text-brand-100/80">Visa Stage Active</p>
              <Link to="/patient/travel" className="mt-2 inline-flex items-center gap-1 font-semibold text-emerald-200 hover:underline">
                View Visa <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Animated KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <RevealCard key={kpi.label} delay={0.06 * idx}>
              <Link
                to={kpi.to}
                className="card-surface card-hover flex items-center justify-between rounded-2xl p-5"
              >
                <div>
                  <p className="text-xs font-medium text-muted">{kpi.label}</p>
                  <p className="mt-1.5 text-3xl font-bold tracking-tight text-ink">{kpi.value}</p>
                </div>
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${kpi.tone}`}>
                  <Icon className="h-5.5 w-5.5" />
                </div>
              </Link>
            </RevealCard>
          );
        })}
      </div>

      {/* Interactive Journey Stepper */}
      <RevealCard delay={0.18} className="card-surface rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-ink">Care Timeline · {activeEnquiry.id}</h2>
          <Link to={`/patient/enquiries/${activeEnquiry.id}`} className="text-xs font-semibold text-brand-800 hover:underline">
            Full details →
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {activeEnquiry.timeline.map((node, i) => (
            <motion.div
              key={node.step}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.08 * i }}
              className={`relative rounded-2xl border p-3.5 text-center ${
                node.state === 'done'
                  ? 'border-emerald-200 bg-emerald-50/70'
                  : node.state === 'current'
                  ? 'border-brand-700 bg-brand-50 shadow-sm ring-2 ring-brand-700/15'
                  : 'border-line bg-canvas/60 opacity-65'
              }`}
            >
              <div
                className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                  node.state === 'done'
                    ? 'bg-emerald-600 text-white'
                    : node.state === 'current'
                    ? 'bg-brand-900 text-white'
                    : 'bg-line text-muted'
                }`}
              >
                {node.state === 'done' ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
              </div>
              <p className="mt-2.5 text-xs font-semibold leading-snug text-ink">{node.step}</p>
              <p className="mt-1 text-[10px] font-medium text-muted">{node.date}</p>
            </motion.div>
          ))}
        </div>
      </RevealCard>

      {/* Bottom 2-Column Visual Split */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Next Appointment Ticket */}
        <RevealCard delay={0.24} className="lg:col-span-6">
          <div className="card-surface flex h-full flex-col overflow-hidden rounded-3xl">
            <div className="flex items-center justify-between border-b border-line bg-brand-50/60 px-6 py-4">
              <div className="flex items-center gap-2 text-sm font-bold text-brand-950">
                <CalendarDays className="h-4.5 w-4.5 text-brand-800" />
                Next Appointment
              </div>
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                {nextAppt.countdown}
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <span className="rounded-md bg-canvas px-2 py-0.5 text-[11px] font-semibold text-brand-800 ring-1 ring-line">
                  {nextAppt.mode}
                </span>
                <h3 className="mt-2.5 text-xl font-bold text-ink">{nextAppt.title}</h3>
                <p className="mt-1 text-xs text-muted">{nextAppt.doctor}</p>
                <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-canvas p-3.5 text-xs">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-brand-700" />
                    <div>
                      <p className="text-[10px] text-muted">Date & Time</p>
                      <p className="font-semibold text-ink">{nextAppt.dayLabel} · {nextAppt.time}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-brand-700" />
                    <div>
                      <p className="text-[10px] text-muted">Hospital</p>
                      <p className="truncate font-semibold text-ink">{nextAppt.hospital.split(',')[0]}</p>
                    </div>
                  </div>
                </div>
              </div>
              <Link
                to="/patient/appointments"
                className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-900 py-2.5 text-xs font-semibold text-white hover:bg-brand-800"
              >
                Open Calendar <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </RevealCard>

        {/* Flight Route Visual Card */}
        <RevealCard delay={0.3} className="lg:col-span-6">
          <div className="card-surface flex h-full flex-col overflow-hidden rounded-3xl">
            <div className="flex items-center justify-between border-b border-line bg-accent-soft/70 px-6 py-4">
              <div className="flex items-center gap-2 text-sm font-bold text-[#5C3609]">
                <Plane className="h-4.5 w-4.5 text-accent" />
                Planned Flight Route
              </div>
              <span className="text-xs font-semibold text-accent">{TRAVEL_PLAN.outboundFlight.date}</span>
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-3xl font-bold tracking-tight text-ink">
                    {TRAVEL_PLAN.outboundFlight.fromCode}
                  </p>
                  <p className="text-xs text-muted">{TRAVEL_PLAN.outboundFlight.fromCity}</p>
                </div>

                <div className="flex flex-1 flex-col items-center px-2">
                  <span className="text-[10px] font-semibold text-muted">
                    {TRAVEL_PLAN.outboundFlight.duration}
                  </span>
                  <div className="relative my-2 flex w-full items-center">
                    <span className="h-2 w-2 rounded-full bg-brand-900" />
                    <div className="flex-1 border-t-2 border-dashed border-brand-600/50" />
                    <motion.div
                      animate={{ x: [-4, 4, -4] }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                      className="rounded-full bg-brand-50 p-1.5 text-brand-900 ring-1 ring-brand-100"
                    >
                      <Plane className="h-4 w-4 rotate-45" />
                    </motion.div>
                    <div className="flex-1 border-t-2 border-dashed border-brand-600/50" />
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  </div>
                  <span className="text-[10px] font-semibold text-brand-700">
                    {TRAVEL_PLAN.outboundFlight.code}
                  </span>
                </div>

                <div className="text-right">
                  <p className="text-3xl font-bold tracking-tight text-ink">
                    {TRAVEL_PLAN.outboundFlight.toCode}
                  </p>
                  <p className="text-xs text-muted">{TRAVEL_PLAN.outboundFlight.toCity}</p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2">
                {TRAVEL_PLAN.visaChecklist.slice(0, 3).map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl bg-emerald-50/70 px-2.5 py-2 text-center text-[10px] font-semibold text-emerald-900"
                  >
                    ✓ {item.label.split(' ')[0]}
                  </div>
                ))}
              </div>

              <Link
                to="/patient/travel"
                className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-xl border border-line bg-white py-2.5 text-xs font-semibold text-ink hover:border-brand-700 hover:text-brand-900"
              >
                Open Full Travel Plan <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </RevealCard>
      </div>
    </div>
  );
}
