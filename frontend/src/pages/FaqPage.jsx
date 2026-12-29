import { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { FAQS } from '../data/mockData';
import { PageHero, CTASection } from '../components/ui';

export function FaqPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [openIndex, setOpenIndex] = useState(0);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(FAQS.map((f) => f.category)))],
    []
  );

  const filtered = useMemo(() => {
    return FAQS.filter((f) => {
      const q = query.toLowerCase();
      const matchQ = f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q);
      const matchC = category === 'All' || f.category === category;
      return matchQ && matchC;
    });
  }, [query, category]);

  return (
    <div>
      <PageHero
        eyebrow="Help & Answers"
        title="Frequently asked questions"
        description="Straight answers about how we work, direct hospital billing, medical visa documentation, patient privacy, and language support."
        breadcrumbs={[{ label: 'FAQs' }]}
      />

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions (e.g., visa, billing, DPDP, Bengali)..."
            className="w-full rounded-xl border border-line bg-white py-3 pl-10 pr-4 text-sm focus:border-brand-700 focus:outline-none"
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setOpenIndex(0);
              }}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                category === cat
                  ? 'border-brand-900 bg-brand-900 text-white'
                  : 'border-line bg-white text-muted hover:border-brand-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-8 space-y-3">
          {filtered.map((faq, idx) => (
            <div key={faq.q} className="card-surface overflow-hidden rounded-2xl">
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <div>
                  <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-brand-700">
                    {faq.category}
                  </span>
                  <span className="text-sm font-semibold text-ink sm:text-base">{faq.q}</span>
                </div>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-brand-800 transition-transform ${
                    openIndex === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === idx && (
                <div className="border-t border-line/70 bg-canvas/50 px-5 py-4 text-sm leading-relaxed text-muted">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-8 rounded-2xl border border-line bg-white p-8 text-center text-sm text-muted">
            No questions matched your search. Try clearing the search filter or contact our desk directly.
          </div>
        )}
      </section>

      <CTASection />
    </div>
  );
}
