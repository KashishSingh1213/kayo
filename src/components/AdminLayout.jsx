import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  ClipboardList,
  Building2,
  Stethoscope,
  Activity,
  CalendarCheck,
  ReceiptText,
  Plane,
  Hotel,
  UserCog,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  Search,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { BRAND } from '../data/mockData';

const GROUPS = [
  {
    title: 'Overview',
    items: [
      { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { to: '/admin/reports', label: 'Analytics', icon: BarChart3 },
    ],
  },
  {
    title: 'Operations',
    items: [
      { to: '/admin/patients', label: 'Patients', icon: Users },
      { to: '/admin/enquiries', label: 'Enquiries', icon: ClipboardList },
      { to: '/admin/appointments', label: 'Appointments', icon: CalendarCheck },
      { to: '/admin/estimates', label: 'Estimates', icon: ReceiptText },
    ],
  },
  {
    title: 'Network',
    items: [
      { to: '/admin/hospitals', label: 'Hospitals', icon: Building2 },
      { to: '/admin/doctors', label: 'Doctors', icon: Stethoscope },
      { to: '/admin/treatments', label: 'Treatments', icon: Activity },
    ],
  },
  {
    title: 'Logistics',
    items: [
      { to: '/admin/travel', label: 'Travel & Visa', icon: Plane },
      { to: '/admin/bookings', label: 'Bookings', icon: Hotel },
    ],
  },
  {
    title: 'System',
    items: [
      { to: '/admin/staff', label: 'Staff', icon: UserCog },
      { to: '/admin/settings', label: 'Settings', icon: Settings },
    ],
  },
];

export function AdminLayout({ children }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const renderSidebar = (onNav = null) => (
    <div className="flex h-full flex-col bg-[#071F1D] text-brand-100">
      <div className="flex items-center justify-between px-4 py-5 border-b border-white/10">
        <Link to="/admin/dashboard" onClick={onNav} className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-emerald-400 text-[#071F1D] shadow-md">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path strokeLinecap="round" d="M12 5v14M5 12h14" />
            </svg>
          </div>
          <div className="leading-tight">
            <span className="block text-sm font-bold text-white">{BRAND.name}</span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
              Admin Console
            </span>
          </div>
        </Link>
      </div>

      <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
        {GROUPS.map((group) => (
          <div key={group.title}>
            <p className="mb-1.5 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-100/45">
              {group.title}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active =
                  location.pathname === item.to ||
                  (item.to === '/admin/patients' && location.pathname.startsWith('/admin/patients/')) ||
                  (item.to === '/admin/hospitals' && location.pathname.startsWith('/admin/hospitals/'));

                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={onNav}
                    className={`relative flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium transition-colors ${
                      active ? 'text-[#071F1D]' : 'text-brand-100/75 hover:bg-white/6 hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="admin-nav-pill"
                        transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-300 to-teal-300 shadow-sm"
                      />
                    )}
                    <Icon className="relative z-10 h-4 w-4 shrink-0" />
                    <span className="relative z-10">{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/10 p-3 space-y-2">
        <div className="flex items-center gap-2.5 rounded-xl bg-white/6 px-3 py-2">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-700 text-xs font-bold text-white">
            AP
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-white">Arjun Patel</p>
            <p className="text-[10px] text-emerald-300">Founder · Admin</p>
          </div>
        </div>
        <div className="flex items-center justify-between px-2 pt-1 text-xs">
          <Link to="/" className="inline-flex items-center gap-1 text-brand-100/70 hover:text-white">
            Site <ExternalLink className="h-3 w-3" />
          </Link>
          <button
            type="button"
            onClick={() => navigate('/admin/login')}
            className="inline-flex items-center gap-1 font-semibold text-rose-300 hover:text-rose-200"
          >
            <LogOut className="h-3.5 w-3.5" /> Logout
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F1F5F4] text-ink">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 lg:block">{renderSidebar()}</aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs lg:hidden"
            />
            <motion.aside
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ type: 'spring', stiffness: 400, damping: 35 }}
              className="fixed inset-y-0 left-0 z-50 w-64 shadow-2xl lg:hidden"
            >
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="absolute right-3 top-4 z-10 rounded-lg p-1 text-white/70 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
              {renderSidebar(() => setDrawerOpen(false))}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-line bg-white/88 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-white lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="relative hidden w-64 sm:block">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="text"
                placeholder="Search patients, hospitals..."
                className="w-full rounded-xl border border-line bg-canvas py-2 pl-9 pr-3 text-xs focus:border-brand-700 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden items-center gap-1.5 rounded-full border border-amber-200 bg-accent-soft px-3 py-1 text-[11px] font-semibold text-[#7C4B12] sm:inline-flex">
              <Sparkles className="h-3 w-3 text-accent" /> Demo Admin · Sample Metrics
            </span>
            <Link
              to="/patient/dashboard"
              className="rounded-xl border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-brand-700 hover:text-brand-900"
            >
              Patient View
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
