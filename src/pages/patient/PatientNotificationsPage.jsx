import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Plane,
  MessageSquareText,
  CalendarDays,
  FileText,
  CheckCheck,
  X,
  BellOff,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

const TYPE_META = {
  visa: { icon: Plane, tone: 'bg-amber-50 text-accent' },
  message: { icon: MessageSquareText, tone: 'bg-sky-50 text-sky-700' },
  clinical: { icon: CalendarDays, tone: 'bg-emerald-50 text-emerald-700' },
  doc: { icon: FileText, tone: 'bg-brand-50 text-brand-800' },
};

export function PatientNotificationsPage() {
  const {
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    dismissNotification,
    unreadNotifications,
  } = usePortal();
  const [filter, setFilter] = useState('All');

  const list =
    filter === 'All'
      ? notifications
      : filter === 'Unread'
      ? notifications.filter((n) => !n.read)
      : notifications.filter((n) => n.type === filter.toLowerCase());

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-medium text-ink">Notifications</h1>
          <p className="mt-1 text-sm text-muted">
            {unreadNotifications > 0 ? `${unreadNotifications} unread updates` : 'All caught up'}
          </p>
        </div>
        {unreadNotifications > 0 && (
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-white px-4 py-2 text-xs font-semibold text-brand-900 hover:border-brand-700"
          >
            <CheckCheck className="h-4 w-4" /> Mark all read
          </button>
        )}
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {['All', 'Unread', 'Visa', 'Clinical', 'Message', 'Doc'].map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => setFilter(chip)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              filter === chip
                ? 'bg-brand-900 text-white'
                : 'border border-line bg-white text-muted hover:border-brand-700'
            }`}
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Animated List */}
      <div className="space-y-3">
        <AnimatePresence>
          {list.map((n) => {
            const meta = TYPE_META[n.type] || TYPE_META.doc;
            const Icon = meta.icon;
            return (
              <motion.div
                key={n.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: 40, height: 0, marginBottom: 0 }}
                transition={{ duration: 0.25 }}
                className={`card-surface flex items-start gap-4 rounded-2xl p-4 sm:p-5 ${
                  n.read ? 'opacity-75' : 'border-brand-200 ring-1 ring-brand-100'
                }`}
              >
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${meta.tone}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <Link
                  to={n.link}
                  onClick={() => markNotificationRead(n.id)}
                  className="min-w-0 flex-1"
                >
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-bold text-ink">{n.title}</h2>
                    {!n.read && <span className="h-2 w-2 rounded-full bg-brand-700" />}
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted">{n.body}</p>
                  <p className="mt-1.5 text-[11px] font-medium text-brand-700">{n.time}</p>
                </Link>
                <button
                  type="button"
                  onClick={() => dismissNotification(n.id)}
                  className="rounded-lg p-1.5 text-muted hover:bg-canvas hover:text-ink"
                  aria-label="Dismiss notification"
                >
                  <X className="h-4 w-4" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {list.length === 0 && (
          <div className="card-surface rounded-3xl py-16 text-center">
            <BellOff className="mx-auto h-10 w-10 text-muted/60" />
            <p className="mt-3 text-sm font-semibold text-ink">No notifications in this view</p>
          </div>
        )}
      </div>
    </div>
  );
}
