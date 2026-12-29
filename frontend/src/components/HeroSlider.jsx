import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Search,
  Pause,
  Play,
} from 'lucide-react';
import { HERO_SLIDES } from '../data/media';
import { BRAND, HOSPITALS, TREATMENTS, UI_STRINGS } from '../data/mockData';

const AUTO_DELAY = 6000;

export function HeroSlider({ lang }) {
  const t = UI_STRINGS[lang] || UI_STRINGS.en;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, AUTO_DELAY);
    return () => clearInterval(id);
  }, [paused]);

  const slide = HERO_SLIDES[index];
  const displayTitle = index === 0 && lang !== 'en' ? t.heroTitle : slide.title;
  const displayBadge = index === 0 && lang !== 'en' ? t.badge : slide.badge;

  const next = () => setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  const prev = () => setIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  const searchResults = query.trim()
    ? [
        ...TREATMENTS.filter(
          (tr) =>
            tr.name.toLowerCase().includes(query.toLowerCase()) ||
            tr.department.toLowerCase().includes(query.toLowerCase())
        ).map((tr) => ({
          type: 'Treatment',
          label: tr.name,
          sub: tr.department,
          to: `/treatments/${tr.slug}`,
        })),
        ...HOSPITALS.filter(
          (h) =>
            h.name.toLowerCase().includes(query.toLowerCase()) ||
            h.area.toLowerCase().includes(query.toLowerCase())
        ).map((h) => ({
          type: 'Hospital',
          label: h.name,
          sub: h.city,
          to: `/hospitals/${h.id}`,
        })),
      ].slice(0, 5)
    : [];

  return (
    <section
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Full-Width Bright White-Glass Hero Slider */}
      <div className="relative h-[540px] w-full overflow-hidden bg-white sm:h-[600px] lg:h-[640px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0.3, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="h-full w-full object-cover object-center"
            />
            {/* Balanced light scrim — photo stays vivid & clear, text stays razor-sharp */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/75 via-white/38 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-white/42 via-transparent to-white/8" />
          </motion.div>
        </AnimatePresence>

        {/* Slide Content */}
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-4 pb-20 pt-10 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/90 px-4 py-1.5 text-xs font-semibold text-brand-950 shadow-xs backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-emerald-600" />
                {displayBadge}
              </span>

              <h1 className="mt-5 font-display text-4xl font-medium tracking-tight text-[#071F1D] [text-shadow:0_1px_16px_rgba(255,255,255,0.7)] sm:text-5xl lg:text-[3.65rem] lg:leading-[1.06]">
                {displayTitle}
              </h1>

              <p className="mt-4 max-w-lg text-base font-semibold text-[#183330] [text-shadow:0_1px_12px_rgba(255,255,255,0.8)] sm:text-lg">
                {slide.subtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to={slide.primaryCta.to}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#071F1D] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#071F1D]/15 transition-transform hover:-translate-y-0.5 hover:bg-brand-900"
                >
                  {slide.primaryCta.label} <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to={slide.secondaryCta.to}
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-white/92 px-5 py-3.5 text-sm font-semibold text-[#071F1D] shadow-xs backdrop-blur-md transition-colors hover:border-[#071F1D] hover:bg-white"
                >
                  {slide.secondaryCta.label}
                </Link>
                <a
                  href={`https://wa.me/${BRAND.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50/95 px-3.5 py-3 text-sm font-semibold text-emerald-800 ring-1 ring-emerald-200 transition-colors hover:bg-emerald-100"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Right Floating White Glass Metric Card (Desktop) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${slide.id}-metric`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.5 }}
              className="absolute right-8 top-1/2 hidden -translate-y-1/2 rounded-3xl border border-white bg-white/88 p-6 text-[#071F1D] shadow-2xl shadow-[#071F1D]/15 backdrop-blur-xl lg:block"
            >
              <p className="text-3xl font-bold tracking-tight text-[#071F1D]">
                {slide.metric.value}
              </p>
              <p className="mt-1 text-xs font-semibold text-[#48605D]">{slide.metric.label}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Left / Right Clean White Arrows */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white/90 p-2.5 text-[#071F1D] shadow-md backdrop-blur-md transition-all hover:bg-[#071F1D] hover:text-white md:flex lg:left-5"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white/90 p-2.5 text-[#071F1D] shadow-md backdrop-blur-md transition-all hover:bg-[#071F1D] hover:text-white md:flex lg:right-5"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Bottom Progress Tabs + Pause Control */}
        <div className="absolute bottom-14 left-0 right-0 z-20 mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:bottom-16 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 sm:gap-3">
            {HERO_SLIDES.map((s, i) => {
              const active = i === index;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  className="group flex flex-col items-start gap-1.5 text-left"
                >
                  <span
                    className={`hidden rounded-full px-2 py-0.5 text-[11px] font-bold backdrop-blur-xs transition-colors sm:block ${
                      active
                        ? 'bg-white/85 text-[#071F1D] shadow-xs'
                        : 'bg-white/45 text-[#071F1D]/80 group-hover:bg-white/75'
                    }`}
                  >
                    {String(i + 1).padStart(2, '0')} · {s.thumbLabel}
                  </span>
                  <div className="h-1.5 w-10 overflow-hidden rounded-full bg-white/60 shadow-xs sm:w-24">
                    {active && (
                      <motion.div
                        key={`${s.id}-${paused}`}
                        initial={{ width: '0%' }}
                        animate={{ width: paused ? '35%' : '100%' }}
                        transition={{ duration: paused ? 0.2 : AUTO_DELAY / 1000, ease: 'linear' }}
                        className="h-full rounded-full bg-[#071F1D]"
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Play slider' : 'Pause slider'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-white/90 text-[#071F1D] shadow-sm backdrop-blur-md transition-colors hover:bg-white"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Overlapping Quick Search Dock */}
      <div className="relative z-30 mx-auto -mt-9 max-w-4xl px-4 sm:px-6">
        <div className="relative rounded-2xl border border-line bg-white p-2 shadow-xl shadow-[#071F1D]/10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative flex flex-1 items-center">
              <Search className="ml-3 h-4.5 w-4.5 shrink-0 text-brand-700" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search treatments (Cardiology, Dental, Oncology) or Mumbai hospitals..."
                className="w-full bg-transparent px-3 py-2.5 text-sm text-ink placeholder:text-muted/80 focus:outline-none"
              />
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Link
                to="/hospitals"
                className="flex-1 rounded-xl border border-line bg-canvas px-4 py-2.5 text-center text-xs font-semibold text-ink transition-colors hover:border-[#071F1D] sm:flex-none"
              >
                Hospitals
              </Link>
              <Link
                to="/request-consultation"
                className="flex-1 rounded-xl bg-[#071F1D] px-5 py-2.5 text-center text-xs font-bold text-white transition-colors hover:bg-brand-900 sm:flex-none"
              >
                Get Estimate
              </Link>
            </div>
          </div>

          {searchResults.length > 0 && (
            <div className="mt-2 overflow-hidden rounded-xl border border-line bg-canvas p-1.5">
              {searchResults.map((res) => (
                <Link
                  key={res.to}
                  to={res.to}
                  className="flex items-center justify-between rounded-lg px-3.5 py-2 text-sm transition-colors hover:bg-white"
                >
                  <div>
                    <p className="font-semibold text-ink">{res.label}</p>
                    <p className="text-[11px] text-muted">{res.sub}</p>
                  </div>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-brand-800 ring-1 ring-line">
                    {res.type}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
