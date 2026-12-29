import { useState } from 'react';
import { TESTIMONIALS } from '../data/mockData';
import { PAGE_HERO_IMAGES } from '../data/media';
import { PageHero, StatusPill, DisclaimerBanner, CTASection } from '../components/ui';

export function TestimonialsPage() {
  const [filter, setFilter] = useState('All');
  const markets = ['All', 'Bangladesh', 'Nepal'];

  const list = filter === 'All' ? TESTIMONIALS : TESTIMONIALS.filter((t) => t.country === filter);

  return (
    <div>
      <PageHero
        eyebrow="Patient Journeys"
        title="Illustrative patient journey scenarios"
        description="See how one coordinated contact brings clarity from pre-travel estimate to recovery."
        breadcrumbs={[{ label: 'Testimonials' }]}
        image={PAGE_HERO_IMAGES.testimonials}
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <DisclaimerBanner title="Honesty & Attribution Policy">
          We never publish fabricated reviews pretending to be real patients. The cards below are clearly labeled
          illustrative journey scenarios representing Kayo Care’s target service workflow. Real verified testimonials
          will be published only with explicit written patient consent after completed cases.
        </DisclaimerBanner>

        <div className="mt-8 flex flex-wrap gap-2">
          {markets.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setFilter(m)}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                filter === m
                  ? 'border-brand-900 bg-brand-900 text-white'
                  : 'border-line bg-white text-muted hover:border-brand-700'
              }`}
            >
              {m === 'All' ? 'All Markets' : m}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {list.map((item) => (
            <figure key={item.id} className="card-surface flex h-full flex-col rounded-2xl p-6">
              <div className="flex items-center justify-between gap-2">
                <StatusPill variant="amber">{item.tag}</StatusPill>
                <span className="text-xs font-medium text-muted">{item.department}</span>
              </div>
              <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-ink">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-line pt-4">
                <p className="text-sm font-semibold text-ink">{item.name}</p>
                <p className="text-xs text-muted">{item.country}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <CTASection />
    </div>
  );
}
