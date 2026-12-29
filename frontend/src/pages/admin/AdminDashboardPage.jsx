import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Users, Building2, ClipboardList, ReceiptText } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import {
  ADMIN_KPI_SPARKS,
  MONTHLY_ENQUIRY_SERIES,
  MARKET_SHARE,
  DEPT_DEMAND,
} from '../../data/adminData';
import { AreaTrendChart, HorizontalBars, MiniSparkline, AdminBadge } from '../../components/AdminVisuals';
import { CostDonutChart, RadialRing, RevealCard } from '../../components/PortalVisuals';
import { formatCurrency } from '../../utils/format';

export function AdminDashboardPage() {
  const { patients, enquiries, hospitals, estimates } = useAdmin();

  const totalFeePipeline = estimates.reduce((s, e) => s + e.coordFee, 0);

  const kpis = [
    {
      label: 'Active Patients',
      value: patients.length,
      delta: '+18%',
      spark: ADMIN_KPI_SPARKS.patients,
      color: '#0F4742',
      icon: Users,
    },
    {
      label: 'Open Enquiries',
      value: enquiries.length,
      delta: '+24%',
      spark: ADMIN_KPI_SPARKS.enquiries,
      color: '#10B981',
      icon: ClipboardList,
    },
    {
      label: 'Coord. Fee Pipeline',
      value: `₹${Math.round(totalFeePipeline / 1000)}k`,
      delta: '+14%',
      spark: ADMIN_KPI_SPARKS.revenue,
      color: '#C77C28',
      icon: ReceiptText,
    },
    {
      label: 'Hospital Network',
      value: hospitals.length,
      delta: 'Mumbai',
      spark: ADMIN_KPI_SPARKS.conversion,
      color: '#0B332F',
      icon: Building2,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-medium text-ink">Operations Overview</h1>
          <p className="mt-1 text-xs text-muted">Mumbai & Thane Medical Value Travel Facilitator · Live Demo</p>
        </div>
        <div className="flex gap-2">
          <Link
            to="/admin/hospitals/form"
            className="rounded-xl bg-[#071F1D] px-4 py-2 text-xs font-semibold text-white hover:bg-brand-900"
          >
            + Add Hospital
          </Link>
          <Link
            to="/admin/reports"
            className="rounded-xl border border-line bg-white px-4 py-2 text-xs font-semibold text-ink hover:border-brand-700"
          >
            Full Analytics
          </Link>
        </div>
      </div>

      {/* 4 Sparkline KPI Tiles */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <RevealCard key={kpi.label} delay={0.05 * idx}>
              <div className="card-surface card-hover rounded-3xl p-5">
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-900">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                    <TrendingUp className="h-3 w-3" /> {kpi.delta}
                  </span>
                </div>
                <div className="mt-4 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-xs font-medium text-muted">{kpi.label}</p>
                    <p className="mt-1 text-2xl font-bold tracking-tight text-ink">{kpi.value}</p>
                  </div>
                  <MiniSparkline data={kpi.spark} color={kpi.color} />
                </div>
              </div>
            </RevealCard>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-12">
        <RevealCard delay={0.14} className="card-surface rounded-3xl p-6 lg:col-span-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-ink">Enquiry Velocity & Conversions</h2>
              <p className="text-xs text-muted">6-month illustrative trajectory</p>
            </div>
            <div className="flex items-center gap-4 text-[11px] font-semibold">
              <span className="inline-flex items-center gap-1.5 text-brand-900">
                <span className="h-2.5 w-2.5 rounded-full bg-brand-900" /> Enquiries
              </span>
              <span className="inline-flex items-center gap-1.5 text-emerald-700">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Converted
              </span>
            </div>
          </div>
          <AreaTrendChart data={MONTHLY_ENQUIRY_SERIES} />
        </RevealCard>

        <RevealCard delay={0.2} className="card-surface flex flex-col justify-between rounded-3xl p-6 lg:col-span-4">
          <h2 className="text-base font-bold text-ink">Source Markets</h2>
          <div className="my-4 flex justify-center">
            <CostDonutChart data={MARKET_SHARE} size={166} stroke={20} />
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {MARKET_SHARE.map((m) => (
              <div key={m.label} className="flex items-center justify-between rounded-xl bg-canvas px-3 py-2">
                <span className="inline-flex items-center gap-1.5 text-muted">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: m.color }} />
                  {m.label}
                </span>
                <span className="font-bold text-ink">{m.value}%</span>
              </div>
            ))}
          </div>
        </RevealCard>
      </div>

      {/* Bottom Row: Department Demand + NABH Readiness + Live Enquiries */}
      <div className="grid gap-6 lg:grid-cols-12">
        <RevealCard delay={0.24} className="card-surface rounded-3xl p-6 lg:col-span-4">
          <h2 className="text-base font-bold text-ink">Department Demand</h2>
          <div className="mt-5">
            <HorizontalBars items={DEPT_DEMAND} />
          </div>
        </RevealCard>

        <RevealCard delay={0.28} className="card-surface rounded-3xl p-6 lg:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-bold text-ink">Recent Enquiries</h2>
            <Link to="/admin/enquiries" className="text-xs font-semibold text-brand-800 hover:underline">
              View all →
            </Link>
          </div>
          <div className="space-y-2.5">
            {enquiries.slice(0, 4).map((e) => (
              <div key={e.id} className="flex items-center justify-between gap-2 rounded-2xl bg-canvas px-3.5 py-2.5 text-xs">
                <div className="min-w-0">
                  <p className="truncate font-bold text-ink">{e.patient}</p>
                  <p className="text-[11px] text-muted">{e.dept} · {e.country}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="hidden font-semibold text-ink sm:inline">{formatCurrency(e.value, 'INR')}</span>
                  <AdminBadge variant={e.status === 'Visa Stage' ? 'emerald' : e.status === 'New' ? 'amber' : 'teal'}>
                    {e.status}
                  </AdminBadge>
                </div>
              </div>
            ))}
          </div>
        </RevealCard>

        <RevealCard delay={0.32} className="lg:col-span-3">
          <div className="flex h-full flex-col items-center justify-between rounded-3xl bg-animated-teal p-6 text-center text-white shadow-lg">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-200">NABH MVTF</p>
            <motion.div className="my-4" whileHover={{ scale: 1.04 }}>
              <RadialRing value={72} size={116} stroke={10} color="#5EEAD4" sublabel="READY" />
            </motion.div>
            <p className="text-xs text-brand-100/85">DPDP & written hospital MOU checklist in progress</p>
            <Link
              to="/admin/settings"
              className="mt-4 inline-flex items-center gap-1 rounded-xl bg-white/15 px-4 py-2 text-xs font-semibold text-white hover:bg-white/25"
            >
              Compliance <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </RevealCard>
      </div>
    </div>
  );
}
