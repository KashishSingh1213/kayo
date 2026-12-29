import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { TREATMENTS } from '../data/mockData';
import { PAGE_HERO_IMAGES } from '../data/media';
import { PageHero, TreatmentCard, DisclaimerBanner, CTASection } from '../components/ui';

export function TreatmentsPage() {
  const [query, setQuery] = useState('');
  const [department, setDepartment] = useState('All');
  const [currency, setCurrency] = useState('INR');

  const departments = useMemo(
    () => ['All', ...Array.from(new Set(TREATMENTS.map((t) => t.department)))],
    []
  );

  const filtered = useMemo(() => {
    return TREATMENTS.filter((t) => {
      const matchQ =
        t.name.toLowerCase().includes(query.toLowerCase()) ||
        t.department.toLowerCase().includes(query.toLowerCase()) ||
        t.summary.toLowerCase().includes(query.toLowerCase());
      const matchD = department === 'All' || t.department === department;
      return matchQ && matchD;
    });
  }, [query, department]);

  return (
    <div>
      <PageHero
        eyebrow="Treatments & Specialities"
        title="Coordinated care pathways & indicative ranges"
        description="Cardiology, Orthopaedics, Oncology, Neurology, Dental, Spine, Eye & Reconstructive care."
        breadcrumbs={[{ label: 'Treatments' }]}
        image={PAGE_HERO_IMAGES.treatments}
        actions={
          <div className="inline-flex rounded-xl border border-line bg-white p-1 shadow-xs">
            {['INR', 'USD'].map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setCurrency(code)}
                className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors ${
                  currency === code ? 'bg-brand-900 text-white' : 'text-muted hover:text-ink'
                }`}
              >
                Show in {code}
              </button>
            ))}
          </div>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <DisclaimerBanner title="Indicative Planning Estimates Only">
          Kayo Care does not diagnose conditions or determine treatment suitability. Cost ranges shown are indicative
          planning estimates — final medical estimates are always issued directly by the hospital after doctor review.
        </DisclaimerBanner>

        {/* Search & Dept Pills */}
        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search treatment or speciality..."
              className="w-full rounded-xl border border-line bg-white py-2.5 pl-10 pr-4 text-sm focus:border-brand-700 focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {departments.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDepartment(d)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  department === d
                    ? 'border-brand-900 bg-brand-900 text-white'
                    : 'border-line bg-white text-muted hover:border-brand-700 hover:text-brand-900'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tr) => (
            <TreatmentCard key={tr.slug} treatment={tr} currency={currency} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-10 rounded-2xl border border-line bg-white p-10 text-center">
            <p className="text-base font-semibold text-ink">No matching treatments found.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setDepartment('All');
              }}
              className="mt-3 text-sm font-semibold text-brand-800 hover:underline"
            >
              Show all treatments
            </button>
          </div>
        )}
      </section>

      <CTASection />
    </div>
  );
}
