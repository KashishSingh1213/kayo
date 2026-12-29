import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  MessageCircle,
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  ExternalLink,
  Globe,
} from 'lucide-react';
import { BRAND, OFFICIAL_LINKS, UI_STRINGS } from '../data/mockData';
import { CookieBanner } from './CookieBanner';

export function Layout({ children, lang, setLang }) {
  const location = useLocation();
  const t = UI_STRINGS[lang] || UI_STRINGS.en;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [lastPath, setLastPath] = useState(location.pathname);

  if (lastPath !== location.pathname) {
    setLastPath(location.pathname);
    setMobileOpen(false);
    setOpenDropdown(null);
  }

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
      isActive ? 'bg-brand-50 text-brand-900' : 'text-ink/80 hover:text-brand-900 hover:bg-canvas'
    }`;

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      {/* Subtle compliance & language top strip */}
      <div className="border-b border-brand-900/20 bg-brand-950 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[11px] sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-brand-100/90">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
            <span>
              Independent Medical Value Travel Facilitator · Not a hospital or medical practitioner · Direct hospital billing
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1 text-brand-100/80 md:inline-flex">
              <MapPin className="h-3 w-3" /> Mumbai / Thane, India
            </span>
            <div className="flex items-center gap-1 rounded-md bg-white/10 px-1.5 py-0.5">
              <Globe className="h-3 w-3 text-brand-100/80" />
              {Object.entries(UI_STRINGS).map(([code, obj]) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`rounded px-1.5 py-0.5 text-[11px] font-medium transition-colors ${
                    lang === code ? 'bg-white text-brand-950' : 'text-brand-100 hover:bg-white/15'
                  }`}
                >
                  {obj.langName}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main sticky header */}
      <header className="sticky top-0 z-40 border-b border-line/80 bg-white/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex shrink-0 items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-900 text-white shadow-sm">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                <circle cx="12" cy="12" r="9.5" strokeOpacity="0.45" strokeWidth="1.5" />
              </svg>
            </div>
            <div className="leading-tight">
              <span className="block text-[15px] font-extrabold uppercase tracking-[0.06em] text-brand-950">
                {BRAND.name}
              </span>
              <span className="block text-[10px] font-semibold tracking-[0.02em] text-brand-700">
                {BRAND.tagline}
              </span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main navigation">
            <NavLink to="/" end className={navLinkClass}>
              {t.navHome}
            </NavLink>
            <NavLink to="/services" className={navLinkClass}>
              {t.navServices}
            </NavLink>
            <NavLink to="/hospitals" className={navLinkClass}>
              {t.navHospitals}
            </NavLink>
            <NavLink to="/treatments" className={navLinkClass}>
              {t.navTreatments}
            </NavLink>
            <NavLink to="/doctors" className={navLinkClass}>
              {t.navDoctors}
            </NavLink>

            {/* Travel & Support dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('travel')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === 'travel' ? null : 'travel')}
                className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-ink/80 transition-colors hover:bg-canvas hover:text-brand-900"
              >
                {t.navTravel}
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {openDropdown === 'travel' && (
                <div className="absolute left-0 top-full w-60 pt-1.5">
                  <div className="rounded-xl border border-line bg-white p-2 shadow-lg">
                    {[
                      { to: '/how-it-works', label: 'How It Works (7 Steps)', desc: 'Complete patient journey' },
                      { to: '/medical-visa', label: 'Medical Visa Assistance', desc: 'e-Medical Visa checklist' },
                      { to: '/accommodation', label: 'Accommodation', desc: 'Recovery stays & hotels' },
                      { to: '/transportation', label: 'Transportation', desc: 'Airport & hospital transfers' },
                    ].map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="block rounded-lg px-3 py-2 transition-colors hover:bg-brand-50"
                      >
                        <span className="block text-sm font-semibold text-ink">{item.label}</span>
                        <span className="block text-xs text-muted">{item.desc}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Resources dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('more')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === 'more' ? null : 'more')}
                className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-ink/80 transition-colors hover:bg-canvas hover:text-brand-900"
              >
                More
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {openDropdown === 'more' && (
                <div className="absolute right-0 top-full w-56 pt-1.5">
                  <div className="rounded-xl border border-line bg-white p-2 shadow-lg">
                    {[
                      { to: '/about', label: 'About Us' },
                      { to: '/testimonials', label: 'Patient Journeys' },
                      { to: '/faq', label: 'FAQs' },
                      { to: '/blog', label: 'Guides & Blog' },
                      { to: '/contact', label: 'Contact Us' },
                    ].map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="block rounded-lg px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-brand-50 hover:text-brand-900"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Header CTAs */}
          <div className="hidden items-center gap-2 lg:flex">
            <Link
              to="/patient/login"
              className="whitespace-nowrap rounded-xl border border-line bg-white px-3.5 py-2 text-sm font-semibold text-ink transition-colors hover:border-brand-700 hover:text-brand-900"
            >
              Patient Portal
            </Link>
            <a
              href={`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
                'Hello Kayo Care, I would like to enquire about medical travel coordination in India.'
              )}`}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp Enquiry"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-white text-emerald-700 transition-colors hover:border-emerald-300 hover:bg-emerald-50"
              title="WhatsApp Business"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <Link
              to="/request-consultation"
              className="whitespace-nowrap rounded-xl bg-brand-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-800"
            >
              {t.ctaPrimary}
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white text-ink lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-line bg-white px-4 pb-6 pt-3 lg:hidden">
            <div className="grid grid-cols-2 gap-1.5">
              {[
                ['/', 'Home'],
                ['/about', 'About Us'],
                ['/services', 'Our Services'],
                ['/hospitals', 'Hospitals'],
                ['/treatments', 'Treatments'],
                ['/doctors', 'Doctors'],
                ['/how-it-works', 'How It Works'],
                ['/medical-visa', 'Medical Visa'],
                ['/accommodation', 'Accommodation'],
                ['/transportation', 'Transportation'],
                ['/testimonials', 'Testimonials'],
                ['/faq', 'FAQs'],
                ['/blog', 'Blog & Guides'],
                ['/contact', 'Contact Us'],
              ].map(([to, label]) => (
                <Link
                  key={to}
                  to={to}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-ink hover:bg-brand-50 hover:text-brand-900"
                >
                  {label}
                </Link>
              ))}
            </div>
            <div className="mt-4 flex flex-col gap-2 border-t border-line pt-4">
              <Link
                to="/patient/login"
                className="w-full rounded-xl border border-line bg-canvas px-4 py-2.5 text-center text-sm font-semibold text-ink"
              >
                Patient Portal
              </Link>
              <Link
                to="/request-consultation"
                className="w-full rounded-xl bg-brand-900 px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                {t.ctaPrimary}
              </Link>
              <a
                href={`https://wa.me/${BRAND.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp Business
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Main page content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="mt-12 border-t border-line bg-brand-950 text-brand-100">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/20">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                    <circle cx="12" cy="12" r="9.5" strokeOpacity="0.4" strokeWidth="1.5" />
                  </svg>
                </div>
                <div>
                  <span className="block text-lg font-extrabold uppercase tracking-[0.06em] text-white">
                    {BRAND.name}
                  </span>
                  <span className="block text-[11px] font-semibold text-emerald-300">
                    {BRAND.tagline}
                  </span>
                </div>
              </div>
              <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-100/60">
                {BRAND.subtitle}
              </p>
              <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-brand-100/80">
                Operating as an independent Medical Value Travel Facilitator connecting international
                patients with Indian hospitals, transparent planning estimates, and travel logistics.
              </p>
              <div className="mt-5 space-y-2 text-xs text-brand-100/80">
                <p className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-brand-600" /> {BRAND.location}
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-brand-600" /> {BRAND.email}
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-brand-600" /> {BRAND.phone}
                </p>
              </div>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white">Company</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-brand-100/80">
                <li><Link to="/about" className="hover:text-white">About Us</Link></li>
                <li><Link to="/services" className="hover:text-white">Our Services</Link></li>
                <li><Link to="/how-it-works" className="hover:text-white">How It Works</Link></li>
                <li><Link to="/testimonials" className="hover:text-white">Patient Journeys</Link></li>
                <li><Link to="/blog" className="hover:text-white">Guides & Blog</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white">Care Network</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-brand-100/80">
                <li><Link to="/hospitals" className="hover:text-white">Hospitals</Link></li>
                <li><Link to="/treatments" className="hover:text-white">Treatments</Link></li>
                <li><Link to="/doctors" className="hover:text-white">Doctors</Link></li>
                <li><Link to="/request-consultation" className="hover:text-white">Request Consultation</Link></li>
                <li><Link to="/patient/dashboard" className="hover:text-white">Patient Portal</Link></li>
                <li><Link to="/admin/login" className="hover:text-white">Admin Console</Link></li>
                <li><Link to="/faq" className="hover:text-white">FAQs</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white">Travel Support</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-brand-100/80">
                <li><Link to="/medical-visa" className="hover:text-white">Medical Visa</Link></li>
                <li><Link to="/accommodation" className="hover:text-white">Accommodation</Link></li>
                <li><Link to="/transportation" className="hover:text-white">Transportation</Link></li>
                <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white">Official Portals</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-brand-100/80">
                <li>
                  <a href={OFFICIAL_LINKS.evisa} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-white">
                    Indian e-Visa <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a href={OFFICIAL_LINKS.nabh} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-white">
                    NABH MVTF <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a href={OFFICIAL_LINKS.indiaHealthcare} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-white">
                    India Healthcare <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <a href={OFFICIAL_LINKS.mca} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-white">
                    MCA India <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs leading-relaxed text-brand-100/75">
            <strong className="text-white">Important Medical & Visa Disclaimer:</strong> {BRAND.name} operates strictly
            as a non-clinical Medical Value Travel Facilitator — not a hospital, clinic, or healthcare provider. We do
            not diagnose conditions, prescribe treatment, guarantee surgical outcomes, or guarantee visa approvals.
            Hospital profiles shown on this prototype represent prospective institutions pending written facilitation
            agreements; doctor profiles are illustrative placeholders. All cost ranges are indicative; final quotations
            are issued directly by the hospital.
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-brand-100/70">
            <p>© {new Date().getFullYear()} {BRAND.legalLabel}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
              <Link to="/terms-and-conditions" className="hover:text-white">Terms</Link>
              <Link to="/refund-policy" className="hover:text-white">Refund Policy</Link>
              <Link to="/disclaimer" className="hover:text-white">Disclaimer</Link>
              <Link to="/cookie-policy" className="hover:text-white">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </footer>

      <CookieBanner />

      {/* Floating WhatsApp Quick-Connect */}
      <a
        href={`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(
          'Hello Kayo Care, I would like information about medical travel coordination in India.'
        )}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-950/25 transition-transform hover:-translate-y-0.5 hover:bg-emerald-700"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp Desk</span>
      </a>
    </div>
  );
}
