import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { HOSPITALS } from '../data/mockData';
import { PAGE_HERO_IMAGES } from '../data/media';
import { PageHero, HospitalCard, DisclaimerBanner, CTASection } from '../components/ui';

export function HospitalsPage() {
  const [query, setQuery] = useState('');
  const [specialty, setSpecialty] = useState('All');
  const [city, setCity] = useState('All');
  const [compareIds, setCompareIds] = useState([]);

  const allSpecialties = useMemo(() => {
    const s = new Set();
    HOSPITALS.forEach((h) => h.specialties.forEach((sp) => s.add(sp)));
    return ['All', ...Array.from(s)];
  }, []);

  const filtered = useMemo(() => {
    return HOSPITALS.filter((h) => {
      const matchQuery =
        h.name.toLowerCase().includes(query.toLowerCase()) ||
        h.area.toLowerCase().includes(query.toLowerCase()) ||
        h.specialties.some((sp) => sp.toLowerCase().includes(query.toLowerCase()));
      const matchSpec = specialty === 'All' || h.specialties.includes(specialty);
      const matchCity = city === 'All' || h.city === city;
      return matchQuery && matchSpec && matchCity;
    });
  }, [query, specialty, city]);

  const toggleCompare = (id) => {
    setCompareIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 3 ? [...prev, id] : prev
    );
  };

  const comparedHospitals = HOSPITALS.filter((h) => compareIds.includes(h.id));

  return (
    <div>
      <PageHero
        eyebrow="Hospital Network"
        title="Prospective Mumbai & Navi Mumbai hospitals"
        description="Search by speciality, check airport distance, and compare up to 3 institutions side by side."
        breadcrumbs={[{ label: 'Hospitals' }]}
        image={PAGE_HERO_IMAGES.hospitals}
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <DisclaimerBanner title="Partnership Status Disclosure">
          Hospitals shown below are prospective institutions referenced for facilitation planning — NOT confirmed
          official partners. Formal partnerships are displayed as confirmed only after a written facilitation agreement
          is executed.
        </DisclaimerBanner>

        {/* Filters */}
        <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-line bg-white p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search hospital name, area, or department..."
              className="w-full rounded-xl border border-line bg-canvas py-2.5 pl-10 pr-4 text-sm focus:border-brand-700 focus:bg-white focus:outline-none"
            />
          </div>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm font-medium text-ink focus:border-brand-700 focus:outline-none"
          >
            <option value="All">All Cities</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Navi Mumbai">Navi Mumbai</option>
          </select>
          <select
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
            className="rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm font-medium text-ink focus:border-brand-700 focus:outline-none"
          >
            {allSpecialties.map((sp) => (
              <option key={sp} value={sp}>
                {sp === 'All' ? 'All Specialties' : sp}
              </option>
            ))}
          </select>
        </div>

        {/* Comparison Tray */}
        {comparedHospitals.length > 0 && (
          <div className="mt-6 rounded-2xl border border-brand-100 bg-brand-50/70 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-brand-950">
                Side-by-Side Comparison ({comparedHospitals.length}/3)
              </h2>
              <button
                type="button"
                onClick={() => setCompareIds([])}
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-800 hover:underline"
              >
                <X className="h-3.5 w-3.5" /> Clear comparison
              </button>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-xs sm:text-sm">
                <thead className="border-b border-brand-100 text-brand-900">
                  <tr>
                    <th className="py-2 pr-4 font-semibold">Criteria</th>
                    {comparedHospitals.map((h) => (
                      <th key={h.id} className="px-3 py-2 font-semibold">
                        <Link to={`/hospitals/${h.id}`} className="hover:underline">
                          {h.name}
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-100/70">
                  <tr>
                    <td className="py-2.5 pr-4 font-medium text-muted">Area</td>
                    {comparedHospitals.map((h) => (
                      <td key={h.id} className="px-3 py-2.5">{h.area}, {h.city}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-medium text-muted">Airport Distance</td>
                    {comparedHospitals.map((h) => (
                      <td key={h.id} className="px-3 py-2.5">{h.airportDistance}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-medium text-muted">Departments</td>
                    {comparedHospitals.map((h) => (
                      <td key={h.id} className="px-3 py-2.5">{h.specialties.join(', ')}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-medium text-muted">Agreement Status</td>
                    {comparedHospitals.map((h) => (
                      <td key={h.id} className="px-3 py-2.5 text-amber-800 font-medium">Prospective</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-4">
              <Link
                to="/request-consultation"
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand-900 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-800"
              >
                Request Opinions From Selected Hospitals <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}

        {/* Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {filtered.map((h) => (
            <HospitalCard
              key={h.id}
              hospital={h}
              compared={compareIds.includes(h.id)}
              onToggleCompare={toggleCompare}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-10 rounded-2xl border border-line bg-white p-10 text-center">
            <p className="text-base font-semibold text-ink">No hospitals matched your filters.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSpecialty('All');
                setCity('All');
              }}
              className="mt-3 text-sm font-semibold text-brand-800 hover:underline"
            >
              Reset all filters
            </button>
          </div>
        )}
      </section>

      <CTASection />
    </div>
  );
}
