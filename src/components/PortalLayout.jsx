import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LayoutDashboard,
  ClipboardList,
  FolderOpen,
  CalendarDays,
  PlaneTakeoff,
  MessageSquareText,
  Bell,
  UserCircle2,
  LogOut,
  Menu,
  X,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { BRAND } from '../data/mockData';

const NAV_ITEMS = [
  { to: '/patient/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/patient/enquiries', label: 'My Enquiries', icon: ClipboardList },
  { to: '/patient/documents', label: 'My Documents', icon: FolderOpen },
  { to: '/patient/appointments', label: 'Appointments', icon: CalendarDays },
  { to: '/patient/travel', label: 'Travel Plan', icon: PlaneTakeoff },
  { to: '/patient/messages', label: 'Messages', icon: MessageSquareText, badgeKey: 'messages' },
  { to: '/patient/notifications', label: 'Notifications', icon: Bell, badgeKey: 'notifications' },
  { to: '/patient/profile', label: 'My Profile', icon: UserCircle2 },
];

export function PortalLayout({ children }) {
  const { patient, unreadNotifications, unreadMessages, setIsSignedIn } = usePortal();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsSignedIn(false);
    navigate('/patient/login');
  };

  const renderSidebarContent = (onNavigate = null) => (
    <div className="flex h-full flex-col justify-between p-4">
      <div>
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 px-2 py-2" onClick={onNavigate}>
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-900 text-white shadow-sm">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path strokeLinecap="round" d="M12 5v14M5 12h14" />
              <circle cx="12" cy="12" r="9.5" strokeOpacity="0.45" strokeWidth="1.5" />
            </svg>
          </div>
          <div className="leading-tight">
            <span className="block text-sm font-bold text-brand-950">{BRAND.name}</span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-700">
              Patient Portal
            </span>
          </div>
        </Link>

        {/* Nav */}
        <nav className="mt-6 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              location.pathname === item.to ||
              (item.to === '/patient/enquiries' && location.pathname.startsWith('/patient/enquiries/'));
            const badge =
              item.badgeKey === 'messages'
                ? unreadMessages
                : item.badgeKey === 'notifications'
                ? unreadNotifications
                : 0;

            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onNavigate}
                className={`relative flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  active ? 'text-white' : 'text-ink/75 hover:bg-brand-50 hover:text-brand-950'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="portal-nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-brand-900 shadow-sm"
                  />
                )}
                <span className="relative z-10 flex items-center gap-3">
                  <Icon className="h-4.5 w-4.5" />
                  {item.label}
                </span>
                {badge > 0 && (
                  <span
                    className={`relative z-10 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-bold ${
                      active ? 'bg-white text-brand-950' : 'bg-brand-100 text-brand-900'
                    }`}
                  >
                    {badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom Coordinator + Patient Mini Card */}
      <div className="space-y-3 pt-4">
        <div className="rounded-2xl border border-brand-100 bg-brand-50/80 p-3.5">
          <div className="flex items-center gap-2.5">
            <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-900 text-xs font-bold text-white">
              {patient.coordinator.initials}
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-ink">{patient.coordinator.name}</p>
              <p className="text-[10px] font-medium text-emerald-700">Online · {patient.coordinator.responseTime}</p>
            </div>
          </div>
          <Link
            to="/patient/messages"
            onClick={onNavigate}
            className="mt-2.5 inline-flex w-full items-center justify-center gap-1 rounded-xl bg-white py-1.5 text-xs font-semibold text-brand-900 shadow-xs ring-1 ring-line transition-colors hover:bg-brand-900 hover:text-white"
          >
            Message Coordinator
          </Link>
        </div>

        <div className="flex items-center justify-between border-t border-line pt-3">
          <Link
            to="/"
            className="inline-flex items-center gap-1 text-xs font-medium text-muted hover:text-brand-900"
          >
            Public Site <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-700"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F2F6F5] text-ink">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-line bg-white lg:block">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-40 bg-brand-950/40 backdrop-blur-xs lg:hidden"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', stiffness: 380, damping: 34 }}
              className="fixed inset-y-0 left-0 z-50 w-68 border-r border-line bg-white shadow-2xl lg:hidden"
            >
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="absolute right-3 top-4 rounded-lg p-1.5 text-muted hover:bg-canvas"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
              {renderSidebarContent(() => setDrawerOpen(false))}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-line/80 bg-white/85 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-white lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/80 bg-accent-soft px-2.5 py-1 text-[11px] font-semibold text-[#7C4B12]">
              <Sparkles className="h-3 w-3 text-accent" />
              Demo Portal · Sample Data
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              to="/patient/notifications"
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-white text-ink transition-colors hover:border-brand-700"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              {unreadNotifications > 0 && (
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent">
                  <span className="animate-pulse-ring absolute inset-0 rounded-full bg-accent" />
                </span>
              )}
            </Link>
            <Link
              to="/patient/profile"
              className="inline-flex items-center gap-2.5 rounded-xl border border-line bg-white py-1 pl-1 pr-3 transition-colors hover:border-brand-700"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-900 text-xs font-bold text-white">
                {patient.initials}
              </span>
              <span className="hidden text-xs font-semibold text-ink sm:block">{patient.name}</span>
            </Link>
          </div>
        </header>

        {/* Animated Page Canvas */}
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
