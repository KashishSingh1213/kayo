import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { BLOG_POSTS } from '../data/mockData';
import { PageHero, CTASection } from '../components/ui';

export function BlogDetailPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl text-ink">Article not found</h1>
        <Link to="/blog" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-800">
          <ArrowLeft className="h-4 w-4" /> Back to blog
        </Link>
      </div>
    );
  }

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div>
      <PageHero
        eyebrow={`${post.category} · ${post.date}`}
        title={post.title}
        description={post.excerpt}
        breadcrumbs={[
          { label: 'Blog', to: '/blog' },
          { label: post.title },
        ]}
        actions={
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
            <Clock className="h-4 w-4 text-brand-700" /> {post.readTime} · Kayo Care Coordination Team
          </span>
        }
      />

      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Key Takeaways */}
        <div className="rounded-2xl border border-brand-100 bg-brand-50/75 p-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-brand-900">Key Takeaways</h2>
          <ul className="mt-3 space-y-2 text-sm text-brand-950">
            {post.keyTakeaways.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Body */}
        <div className="mt-10 space-y-8">
          {post.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="font-display text-2xl font-medium text-ink">{sec.heading}</h2>
              <p className="mt-3 text-base leading-relaxed text-muted">{sec.body}</p>
            </section>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-line bg-canvas p-5 text-xs leading-relaxed text-muted">
          <strong className="text-ink">Educational Note:</strong> This guide is provided for general medical travel
          planning information only and does not constitute medical, legal, or immigration advice. Always confirm
          clinical decisions with a treating doctor and visa requirements on official government portals.
        </div>

        <div className="mt-12 border-t border-line pt-10">
          <h2 className="font-display text-2xl font-medium text-ink">Related Patient Guides</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/blog/${item.slug}`}
                className="card-surface card-hover rounded-2xl p-4"
              >
                <p className="text-xs font-semibold text-brand-800">{item.category}</p>
                <h3 className="mt-1.5 text-sm font-semibold text-ink">{item.title}</h3>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-800">
                  Read <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </article>

      <CTASection />
    </div>
  );
}
