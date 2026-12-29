import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X, Stethoscope, RotateCcw } from 'lucide-react';
import { DOCTORS, HOSPITALS } from '../data/mockData';
import { PAGE_HERO_IMAGES } from '../data/media';
import { PageHero, DoctorCard, DisclaimerBanner, CTASection } from '../components/ui';

export function DoctorsPage() {
  const [query, setQuery] = useState('');
  const [dept, setDept] = useState('All');

  const departmentCounts = useMemo(() => {
    const counts = { All: DOCTORS.length };
    DOCTORS.forEach((d) => {
      counts[d.department] = (counts[d.department] || 0) + 1;
    });
    return counts;
  }, []);

  const departments = useMemo(() => Object.keys(departmentCounts), [departmentCounts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DOCTORS.filter((d) => {
      const hosp = HOSPITALS.find((h) => h.id === d.hospitalId)?.name.toLowerCase() || '';
      const matchQ =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.department.toLowerCase().includes(q) ||
        hosp.includes(q) ||
        d.focus.some((f) => f.toLowerCase().includes(q));
      const matchD = dept === 'All' || d.department === dept;
      return matchQ && matchD;
    });
  }, [query, dept]);

  const hasActiveFilter = query.trim().length > 0 || dept !== 'All';

  const resetFilters = () => {
    setQuery('');
    setDept('All');
  };

  return (
    <div>
      <PageHero
        eyebrow="Specialist Directory"
        title="Department specialists (sample templates)"
        description="Verified hospital doctor profiles will appear here once written partner authorisations are signed."
        breadcrumbs={[{ label: 'Doctors' }]}
        image={PAGE_HERO_IMAGES.doctors}
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <DisclaimerBanner title="Profile Verification Notice">
          We never list real practising doctors or make claims like “India’s best doctors” without written permission
          from partner hospitals. Profiles below are illustrative sample templates showing specialty, language, and
          department coordination.
        </DisclaimerBanner>

        {/* Elevated Search & Filter Bar */}
        <div className="card-surface mt-8 rounded-2xl p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-sm">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search specialty, hospital, or focus area..."
                className="w-full rounded-xl border border-line bg-canvas/60 py-2.5 pl-10 pr-9 text-sm text-ink placeholder:text-muted/80 transition-colors focus:border-brand-700 focus:bg-white focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted hover:bg-brand-50 hover:text-brand-900"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 hidden items-center gap-1.5 text-xs font-semibold text-muted sm:inline-flex">
                <SlidersHorizontal className="h-3.5 w-3.5 text-brand-700" />
                Department:
              </span>
              {departments.map((d) => {
                const active = dept === d;
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDept(d)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? 'border-brand-900 bg-brand-900 text-white shadow-xs'
                        : 'border-line bg-white text-muted hover:border-brand-700 hover:text-brand-900'
                    }`}
                  >
                    <span>{d}</span>
                    <span
                      className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                        active ? 'bg-white/20 text-white' : 'bg-canvas text-muted'
                      }`}
                    >
                      {departmentCounts[d]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line/60 pt-3 text-xs text-muted">
            <p>
              Showing <span className="font-bold text-ink">{filtered.length}</span> of{' '}
              <span className="font-semibold text-ink">{DOCTORS.length}</span> illustrative specialist profiles
            </p>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 font-semibold text-brand-800 hover:text-brand-950"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset filters
              </button>
            )}
          </div>
        </div>

        {/* Results Grid or Empty State */}
        {filtered.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((doc, idx) => {
              const hosp = HOSPITALS.find((h) => h.id === doc.hospitalId);
              return (
                <motion.div
                  key={doc.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                >
                  <DoctorCard doctor={doc} hospitalName={hosp?.name || 'Mumbai Hospital'} />
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="card-surface mt-8 flex flex-col items-center justify-center rounded-2xl px-6 py-16 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
              <Stethoscope className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-xl font-medium text-ink">No matching specialist templates</h2>
            <p className="mt-1.5 max-w-md text-sm text-muted">
              Try clearing your search term or switching back to all departments to view every illustrative profile.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-brand-800"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Show all specialists
            </button>
          </div>
        )}
      </section>

      <CTASection />
    </div>
  );
}
