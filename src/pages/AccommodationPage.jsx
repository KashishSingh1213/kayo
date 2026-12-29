import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, MapPin, ArrowRight } from 'lucide-react';
import { ACCOMMODATION_OPTIONS } from '../data/mockData';
import { ACCOMMODATION_IMAGES, PAGE_HERO_IMAGES } from '../data/media';
import { PageHero, StatusPill, DisclaimerBanner, CTASection } from '../components/ui';

export function AccommodationPage() {
  const [currency, setCurrency] = useState('INR');

  return (
    <div>
      <PageHero
        eyebrow="Recovery-Friendly Stays"
        title="Hotels & suites near Mumbai hospitals"
        description="Clean, accessible partner stays tailored for patient recovery and attendants."
        breadcrumbs={[{ label: 'Accommodation' }]}
        image={PAGE_HERO_IMAGES.accommodation}
        actions={
          <div className="inline-flex rounded-xl border border-line bg-white/92 p-1 shadow-xs backdrop-blur-md">
            {['INR', 'USD'].map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setCurrency(code)}
                className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors ${
                  currency === code ? 'bg-[#071F1D] text-white' : 'text-muted hover:text-[#071F1D]'
                }`}
              >
                {code} Rates
              </button>
            ))}
          </div>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <DisclaimerBanner title="Direct Supplier Booking Model">
          Indicative nightly ranges vary by season and room availability. Wherever possible, guests pay hotels or
          serviced apartments directly for official receipts and full flexibility if discharge dates shift.
        </DisclaimerBanner>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {ACCOMMODATION_OPTIONS.map((stay) => (
            <article key={stay.id} className="card-surface card-hover group flex h-full flex-col overflow-hidden rounded-3xl">
              <div className="relative h-52 overflow-hidden">
                <img
                  src={ACCOMMODATION_IMAGES[stay.id]}
                  alt={stay.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950/75 via-transparent to-transparent" />
                <div className="absolute left-3 top-3">
                  <StatusPill variant="teal">{stay.tier}</StatusPill>
                </div>
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 text-xs font-medium text-white">
                  <MapPin className="h-3.5 w-3.5 text-emerald-300" /> {stay.area}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h2 className="text-lg font-bold text-ink">{stay.name}</h2>
                <p className="mt-2 rounded-xl bg-brand-50/70 px-3.5 py-2 text-sm font-bold text-brand-950 ring-1 ring-brand-100">
                  {currency === 'USD' ? stay.indicativePerNightUsd : stay.indicativePerNightInr}{' '}
                  <span className="text-xs font-medium text-muted">/ night</span>
                </p>
                <ul className="mt-4 flex-1 space-y-2 text-xs text-muted">
                  {stay.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/request-consultation"
                  className="mt-5 inline-flex items-center gap-1 border-t border-line/70 pt-3.5 text-sm font-semibold text-brand-800 hover:underline"
                >
                  Request shortlist <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[
            ['Proximity First', 'Shortlisting stays within 15–25 min commute reduces travel fatigue in Mumbai traffic.'],
            ['Meal & Diet Support', 'Kitchenette apartments allow attendants to prepare familiar, light home meals.'],
            ['Flexible Extensions', 'Recovery timelines shift — we prioritise properties offering flexible check-out adjustments.'],
          ].map(([title, desc]) => (
            <div key={title} className="card-surface rounded-2xl p-5">
              <h3 className="text-base font-semibold text-ink">{title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <CTASection />
    </div>
  );
}
