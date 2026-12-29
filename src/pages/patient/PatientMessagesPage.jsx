import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Send,
  Paperclip,
  Search,
  Phone,
  Video,
  CheckCheck,
  ShieldCheck,
  FileText,
  BedDouble,
  CalendarDays,
  Plane,
  MessageCircle,
  Sparkles,
  Clock,
  ArrowRight,
  Globe2,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { TRAVEL_PLAN } from '../../data/portalData';
import { BRAND } from '../../data/mockData';
import { RadialRing } from '../../components/PortalVisuals';

const QUICK_REPLIES = [
  { text: 'Share airport pickup update', icon: Plane },
  { text: 'Confirm video call timing', icon: CalendarDays },
  { text: 'Need Bengali interpreter', icon: Globe2 },
];

const THREAD_AVATAR_BG = {
  coord: 'from-[#071F1D] to-[#14635C]',
  'hospital-desk': 'from-[#0B332F] to-[#1E847A]',
  'travel-desk': 'from-[#14635C] to-[#C7832C]',
};

export function PatientMessagesPage() {
  const { patient, enquiries, threads, sendMessage, receiveReply, markThreadRead } = usePortal();
  const [activeId, setActiveId] = useState(threads[0].id);
  const [text, setText] = useState('');
  const [search, setSearch] = useState('');
  const [inboxFilter, setInboxFilter] = useState('All');
  const [typing, setTyping] = useState(false);

  const activeThread = threads.find((t) => t.id === activeId) || threads[0];
  const activeEnquiry = enquiries[0];

  const visibleThreads = threads.filter((th) => {
    const matchQ =
      th.name.toLowerCase().includes(search.toLowerCase()) ||
      th.role.toLowerCase().includes(search.toLowerCase());
    const matchF = inboxFilter === 'All' || th.unread > 0;
    return matchQ && matchF;
  });

  const selectThread = (id) => {
    setActiveId(id);
    markThreadRead(id);
  };

  const handleSend = (payload) => {
    const clean = payload.trim();
    if (!clean) return;
    sendMessage(activeThread.id, clean);
    setText('');
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      receiveReply(
        activeThread.id,
        'Got it! I have updated your coordination plan and will share confirmation here shortly.'
      );
    }, 1050);
  };

  return (
    <div className="space-y-5">
      {/* Compact Visual Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-medium text-ink">Messages</h1>
          <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Direct coordination hub · Avg. reply {patient.coordinator.responseTime}
          </p>
        </div>
        <a
          href={`https://wa.me/${BRAND.whatsapp}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-800 transition-colors hover:bg-emerald-100"
        >
          <MessageCircle className="h-4 w-4" /> Continue on WhatsApp
        </a>
      </div>

      {/* 3-Column Modern Messaging Workspace */}
      <div className="card-surface grid min-h-[620px] overflow-hidden rounded-3xl lg:grid-cols-12">
        {/* LEFT: Rich Thread Inbox */}
        <div className="flex flex-col border-b border-line bg-[#F8FBFA] lg:col-span-4 lg:border-b-0 lg:border-r xl:col-span-3">
          {/* Search & Filter */}
          <div className="space-y-3 border-b border-line p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search chats..."
                className="w-full rounded-xl border border-line bg-white py-2 pl-9 pr-3 text-xs focus:border-brand-700 focus:outline-none"
              />
            </div>
            <div className="flex gap-1.5">
              {['All', 'Unread'].map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setInboxFilter(f)}
                  className={`rounded-full px-3.5 py-1 text-[11px] font-semibold transition-colors ${
                    inboxFilter === f
                      ? 'bg-brand-950 text-white'
                      : 'border border-line bg-white text-muted hover:border-brand-700'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Threads */}
          <div className="flex-1 divide-y divide-line/50 overflow-y-auto p-2 space-y-1">
            {visibleThreads.map((th) => {
              const active = th.id === activeThread.id;
              const last = th.messages[th.messages.length - 1];
              return (
                <button
                  key={th.id}
                  type="button"
                  onClick={() => selectThread(th.id)}
                  className={`relative flex w-full items-center gap-3 rounded-2xl p-3 text-left transition-all ${
                    active
                      ? 'bg-white shadow-sm ring-1 ring-brand-100'
                      : 'hover:bg-white/75'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="active-thread-bar"
                      className="absolute bottom-3 left-0 top-3 w-1 rounded-r-full bg-brand-950"
                    />
                  )}
                  <div
                    className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-xs font-bold text-white shadow-xs ${
                      THREAD_AVATAR_BG[th.id] || 'from-brand-950 to-brand-700'
                    }`}
                  >
                    {th.initials}
                    {th.online && (
                      <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-bold text-ink">{th.name}</span>
                      {th.unread > 0 ? (
                        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-950 px-1.5 text-[10px] font-bold text-white">
                          {th.unread}
                        </span>
                      ) : (
                        <span className="text-[10px] text-muted">{last?.time}</span>
                      )}
                    </div>
                    <p className="text-[11px] font-medium text-brand-700">{th.role}</p>
                    <p className="mt-0.5 truncate text-[11px] text-muted">{last?.text}</p>
                  </div>
                </button>
              );
            })}
            {visibleThreads.length === 0 && (
              <p className="py-10 text-center text-xs text-muted">No conversations match.</p>
            )}
          </div>

          {/* Bottom DPDP Security Card */}
          <div className="m-3 rounded-2xl border border-brand-100 bg-brand-50/80 p-3.5 text-[11px]">
            <div className="flex items-center gap-2 font-bold text-brand-950">
              <ShieldCheck className="h-4 w-4 text-emerald-700" />
              DPDP Encrypted Relay
            </div>
            <p className="mt-1 text-muted">Non-clinical logistics only. Doctors handle medical advice.</p>
          </div>
        </div>

        {/* CENTER: Chat Canvas */}
        <div className="flex flex-col lg:col-span-8 xl:col-span-6">
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-line bg-white px-5 py-3.5">
            <div className="flex items-center gap-3">
              <div
                className={`relative flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br text-xs font-bold text-white ${
                  THREAD_AVATAR_BG[activeThread.id] || 'from-brand-950 to-brand-700'
                }`}
              >
                {activeThread.initials}
                {activeThread.online && (
                  <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
                )}
              </div>
              <div>
                <p className="text-sm font-bold text-ink">{activeThread.name}</p>
                <p className="text-[11px] font-medium text-emerald-700">
                  {activeThread.online ? '● Online · Ready to help' : activeThread.role}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                title="Voice call (demo)"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-canvas text-ink transition-colors hover:border-brand-700 hover:bg-white"
              >
                <Phone className="h-4 w-4" />
              </button>
              <button
                type="button"
                title="Video check-in (demo)"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-canvas text-ink transition-colors hover:border-brand-700 hover:bg-white"
              >
                <Video className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Textured Message Area */}
          <div
            className="flex-1 space-y-4 overflow-y-auto p-5"
            style={{
              backgroundColor: '#F2F6F5',
              backgroundImage:
                'radial-gradient(rgba(7, 31, 29, 0.065) 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
          >
            {/* Date Divider */}
            <div className="flex justify-center">
              <span className="rounded-full border border-line bg-white/90 px-3.5 py-1 text-[10px] font-semibold text-muted shadow-xs backdrop-blur-sm">
                Today · Case {activeEnquiry.id}
              </span>
            </div>

            <AnimatePresence initial={false}>
              {activeThread.messages.map((msg) => {
                const isMe = msg.from === 'me';
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.24 }}
                    className={`flex items-end gap-2 ${isMe ? 'justify-end' : 'justify-start'}`}
                  >
                    {!isMe && (
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-[10px] font-bold text-white ${
                          THREAD_AVATAR_BG[activeThread.id] || 'from-brand-950 to-brand-700'
                        }`}
                      >
                        {activeThread.initials}
                      </span>
                    )}
                    <div
                      className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm ${
                        isMe
                          ? 'rounded-br-sm bg-brand-950 text-white'
                          : 'rounded-bl-sm bg-white text-ink ring-1 ring-line/80'
                      }`}
                    >
                      <p>{msg.text}</p>
                      <div
                        className={`mt-1 flex items-center justify-end gap-1 text-[10px] ${
                          isMe ? 'text-emerald-200/80' : 'text-muted'
                        }`}
                      >
                        <span>{msg.time}</span>
                        {isMe && <CheckCheck className="h-3.5 w-3.5 text-emerald-300" />}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {typing && (
              <div className="flex items-end gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-brand-950 text-[10px] font-bold text-white">
                  {activeThread.initials}
                </span>
                <div className="inline-flex items-center gap-1 rounded-2xl rounded-bl-sm bg-white px-4 py-3 shadow-xs ring-1 ring-line/80">
                  <motion.span animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity }} className="h-1.5 w-1.5 rounded-full bg-brand-700" />
                  <motion.span animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, delay: 0.15, repeat: Infinity }} className="h-1.5 w-1.5 rounded-full bg-brand-700" />
                  <motion.span animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, delay: 0.3, repeat: Infinity }} className="h-1.5 w-1.5 rounded-full bg-brand-700" />
                </div>
              </div>
            )}
          </div>

          {/* Quick Replies + Composer */}
          <div className="border-t border-line bg-white p-3.5">
            <div className="mb-2.5 flex flex-wrap gap-1.5">
              {QUICK_REPLIES.map((chip) => {
                const Icon = chip.icon;
                return (
                  <button
                    key={chip.text}
                    type="button"
                    onClick={() => handleSend(chip.text)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-[11px] font-semibold text-brand-950 transition-colors hover:bg-brand-100"
                  >
                    <Icon className="h-3 w-3 text-brand-700" />
                    {chip.text}
                  </button>
                );
              })}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(text);
              }}
              className="flex items-center gap-2"
            >
              <button
                type="button"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-canvas text-muted hover:text-brand-950"
                aria-label="Attach file"
              >
                <Paperclip className="h-4 w-4" />
              </button>
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Write a message to your coordinator..."
                className="flex-1 rounded-xl border border-line bg-canvas px-4 py-2.5 text-sm focus:border-brand-700 focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-brand-950 px-4 text-xs font-bold text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-brand-900"
              >
                <Send className="h-3.5 w-3.5" /> Send
              </button>
            </form>
          </div>
        </div>

        {/* RIGHT: Visual Active Case Context Panel (Desktop) */}
        <aside className="hidden flex-col gap-4 border-l border-line bg-[#F8FBFA] p-4 xl:col-span-3 xl:flex">
          {/* Active Case Progress Card */}
          <div className="overflow-hidden rounded-2xl bg-animated-teal p-4 text-white shadow-md">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-bold">
                <Sparkles className="h-3 w-3 text-emerald-300" /> {activeEnquiry.id}
              </span>
              <span className="text-[10px] font-semibold text-emerald-200">{activeEnquiry.status}</span>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <RadialRing value={activeEnquiry.progress} size={58} stroke={6} color="#5EEAD4" />
              <div className="min-w-0">
                <p className="truncate text-xs font-bold">{activeEnquiry.title}</p>
                <p className="mt-0.5 text-[10px] text-brand-100/80">Dhaka → Mumbai</p>
              </div>
            </div>
            <Link
              to={`/patient/enquiries/${activeEnquiry.id}`}
              className="mt-3 inline-flex w-full items-center justify-center gap-1 rounded-xl bg-white/15 py-1.5 text-[11px] font-semibold text-white hover:bg-white/25"
            >
              Open Case <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          {/* Shared Recovery Suite Visual */}
          <Link
            to="/patient/travel"
            className="group overflow-hidden rounded-2xl border border-line bg-white shadow-xs transition-all hover:border-brand-700"
          >
            <div className="relative h-28 overflow-hidden">
              <img
                src={TRAVEL_PLAN.hotel.image}
                alt="Shortlisted recovery suite"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950/75 via-transparent to-transparent" />
              <span className="absolute bottom-2 left-2.5 inline-flex items-center gap-1 text-[10px] font-bold text-white">
                <BedDouble className="h-3 w-3 text-emerald-300" /> Shortlisted Stay
              </span>
            </div>
            <div className="p-3">
              <p className="truncate text-xs font-bold text-ink">{TRAVEL_PLAN.hotel.name}</p>
              <p className="text-[10px] text-muted">{TRAVEL_PLAN.hotel.checkIn} → {TRAVEL_PLAN.hotel.checkOut}</p>
            </div>
          </Link>

          {/* Shared Files */}
          <div className="space-y-2">
            <p className="px-1 text-[10px] font-bold uppercase tracking-wider text-muted">Shared Recently</p>
            <Link
              to="/patient/documents"
              className="flex items-center gap-2.5 rounded-xl border border-line bg-white p-2.5 text-xs hover:border-brand-700"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-800">
                <FileText className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate font-bold text-ink">Right_Knee_MRI.pdf</p>
                <p className="text-[10px] text-muted">2.4 MB · Shared</p>
              </div>
            </Link>
            <Link
              to="/patient/appointments"
              className="flex items-center gap-2.5 rounded-xl border border-line bg-white p-2.5 text-xs hover:border-brand-700"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                <Clock className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate font-bold text-ink">Video Review</p>
                <p className="text-[10px] text-muted">Wed, 23 Dec · 11:30 AM</p>
              </div>
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
