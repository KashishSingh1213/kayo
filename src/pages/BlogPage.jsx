import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { BLOG_POSTS } from '../data/mockData';
import { BLOG_IMAGES, PAGE_HERO_IMAGES } from '../data/media';
import { PageHero, StatusPill, CTASection } from '../components/ui';

export function BlogPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))],
    []
  );

  const filtered = useMemo(() => {
    return BLOG_POSTS.filter((p) => {
      const q = query.toLowerCase();
      const matchQ = p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q);
      const matchC = category === 'All' || p.category === category;
      return matchQ && matchC;
    });
  }, [query, category]);

  const [featured, ...rest] = filtered;

  return (
    <div>
      <PageHero
        eyebrow="Patient Guides"
        title="Practical guides before you fly"
        description="Visas, transparent billing, report prep, stays & privacy in quick reads."
        breadcrumbs={[{ label: 'Blog' }]}
        image={PAGE_HERO_IMAGES.blog}
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guides..."
              className="w-full rounded-xl border border-line bg-white py-2.5 pl-10 pr-4 text-sm focus:border-brand-700 focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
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
        </div>

        {featured && (
          <Link
            to={`/blog/${featured.slug}`}
            className="card-surface card-hover group mt-8 grid overflow-hidden rounded-3xl lg:grid-cols-12"
          >
            <div className="relative h-60 overflow-hidden lg:col-span-5 lg:h-auto">
              <img
                src={BLOG_IMAGES[0]}
                alt={featured.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
                <StatusPill variant="teal">{featured.category}</StatusPill>
                <span>{featured.readTime}</span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-medium text-ink sm:text-3xl">{featured.title}</h2>
              <p className="mt-2 line-clamp-2 text-sm text-muted">{featured.excerpt}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-800">
                Read guide <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        )}

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post, idx) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="card-surface card-hover group flex h-full flex-col overflow-hidden rounded-2xl"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={BLOG_IMAGES[(idx + 1) % BLOG_IMAGES.length]}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute left-3 top-3">
                  <StatusPill variant="neutral">{post.category}</StatusPill>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-base font-bold leading-snug text-ink">{post.title}</h3>
                <span className="mt-auto pt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-800">
                  {post.readTime} →
                </span>
              </div>
            </Link>
          ))}
        </div>

        {!featured && (
          <div className="mt-10 rounded-2xl border border-line bg-white p-10 text-center text-sm text-muted">
            No articles matched your filter.
          </div>
        )}
      </section>

      <CTASection />
    </div>
  );
}
