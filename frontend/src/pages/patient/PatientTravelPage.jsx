import { motion } from 'framer-motion';
import {
  Plane,
  BedDouble,
  CarFront,
  CheckCircle2,
  Circle,
  MapPin,
  ExternalLink,
  Languages,
} from 'lucide-react';
import { TRAVEL_PLAN } from '../../data/portalData';
import { OFFICIAL_LINKS } from '../../data/mockData';
import { RadialRing, RevealCard } from '../../components/PortalVisuals';

export function PatientTravelPage() {
  const { outboundFlight, hotel, pickup, visaChecklist, visaProgress, daysUntilFlight } = TRAVEL_PLAN;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-medium text-ink">My Travel Plan</h1>
          <p className="mt-1 text-sm text-muted">Flight, visa readiness, recovery stay & CSMIA airport pickup.</p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full bg-brand-900 px-4 py-2 text-xs font-bold text-white shadow-sm">
          <Plane className="h-3.5 w-3.5" /> {daysUntilFlight} days to planned departure
        </span>
      </div>

      {/* Animated Boarding Pass Card */}
      <RevealCard className="overflow-hidden rounded-3xl bg-animated-teal text-white shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 px-6 py-4 text-xs">
          <span className="font-bold uppercase tracking-widest text-brand-100">
            Sample Boarding Pass · {outboundFlight.airline}
          </span>
          <span className="rounded-full bg-white/15 px-3 py-0.5 font-semibold">
            {outboundFlight.date}
          </span>
        </div>

        <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="flex items-center justify-between gap-4 lg:col-span-8">
            <div>
              <p className="text-4xl font-bold tracking-tight sm:text-5xl">{outboundFlight.fromCode}</p>
              <p className="mt-1 text-xs text-brand-100">{outboundFlight.fromCity}</p>
              <p className="mt-2 text-sm font-semibold">{outboundFlight.depart}</p>
            </div>

            <div className="flex flex-1 flex-col items-center px-2">
              <span className="text-[11px] font-medium text-brand-100/80">{outboundFlight.duration}</span>
              <div className="relative my-3 flex w-full items-center">
                <span className="h-2.5 w-2.5 rounded-full bg-white" />
                <div className="flex-1 border-t-2 border-dashed border-white/40" />
                <motion.div
                  animate={{ x: [-12, 12, -12] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="rounded-full bg-white/20 p-2 backdrop-blur-md"
                >
                  <Plane className="h-5 w-5 rotate-45 text-emerald-200" />
                </motion.div>
                <div className="flex-1 border-t-2 border-dashed border-white/40" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
              </div>
              <span className="text-xs font-bold text-emerald-200">{outboundFlight.code}</span>
            </div>

            <div className="text-right">
              <p className="text-4xl font-bold tracking-tight sm:text-5xl">{outboundFlight.toCode}</p>
              <p className="mt-1 text-xs text-brand-100">{outboundFlight.toCity}</p>
              <p className="mt-2 text-sm font-semibold">{outboundFlight.arrive}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/10 p-4 text-xs backdrop-blur-md lg:col-span-4">
            <p className="text-brand-100/80">Special Assistance</p>
            <p className="mt-1 font-bold text-white">{outboundFlight.baggage}</p>
            <p className="mt-2 text-[11px] text-amber-200">Hold ticket until e-Visa grant</p>
          </div>
        </div>
      </RevealCard>

      {/* 3 Visual Travel Cards */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Visa Readiness Ring */}
        <RevealCard delay={0.08} className="card-surface flex flex-col rounded-3xl p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-ink">e-Medical Visa</h2>
            <a
              href={OFFICIAL_LINKS.evisa}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-800 hover:underline"
            >
              Portal <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          <div className="my-5 flex justify-center">
            <RadialRing
              value={visaProgress}
              size={112}
              stroke={10}
              color="#0F4742"
              trackColor="#D9EAE8"
              textClass="text-brand-950"
              sublabel="READY"
            />
          </div>

          <ul className="space-y-2.5 text-xs">
            {visaChecklist.map((item) => (
              <li
                key={item.label}
                className={`flex items-center gap-2 rounded-xl px-3 py-2 ${
                  item.done ? 'bg-emerald-50/70 text-emerald-900' : 'bg-canvas text-muted'
                }`}
              >
                {item.done ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                ) : (
                  <Circle className="h-4 w-4 shrink-0 text-amber-600" />
                )}
                <span className="font-medium">{item.label}</span>
              </li>
            ))}
          </ul>
        </RevealCard>

        {/* Recovery Hotel Card */}
        <RevealCard delay={0.14} className="card-surface flex flex-col overflow-hidden rounded-3xl">
          <div className="relative h-44 overflow-hidden">
            <img src={hotel.image} alt={hotel.name} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-950/70 via-transparent to-transparent" />
            <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold text-brand-950">
              <BedDouble className="h-3 w-3" /> {hotel.nights} Nights
            </span>
            <p className="absolute bottom-3 left-3 right-3 text-xs font-medium text-white">
              {hotel.checkIn} → {hotel.checkOut}
            </p>
          </div>
          <div className="flex flex-1 flex-col p-5">
            <h2 className="text-base font-bold text-ink">{hotel.name}</h2>
            <p className="mt-1 flex items-center gap-1 text-xs text-muted">
              <MapPin className="h-3.5 w-3.5 text-brand-700" /> {hotel.area}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {hotel.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-brand-50 px-2 py-0.5 text-[10px] font-semibold text-brand-900"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </RevealCard>

        {/* Airport Pickup Card */}
        <RevealCard delay={0.2} className="card-surface flex flex-col justify-between rounded-3xl p-6">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-accent">
              <CarFront className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-base font-bold text-ink">Airport Pickup</h2>
            <p className="mt-1 text-xs text-muted">{pickup.vehicle}</p>

            <div className="mt-5 space-y-3 rounded-2xl bg-canvas p-4 text-xs">
              <div>
                <p className="text-[10px] text-muted">Meet Point</p>
                <p className="font-bold text-ink">{pickup.location}</p>
              </div>
              <div>
                <p className="text-[10px] text-muted">Scheduled Time</p>
                <p className="font-bold text-ink">{pickup.time}</p>
              </div>
              <div>
                <p className="text-[10px] text-muted">Driver Status</p>
                <p className="font-semibold text-brand-800">{pickup.driver}</p>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs font-semibold text-emerald-900">
            <Languages className="h-4 w-4 text-emerald-700" /> {pickup.interpreter}
          </div>
        </RevealCard>
      </div>
    </div>
  );
}
