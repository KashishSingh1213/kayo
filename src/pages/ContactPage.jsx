import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, MessageCircle, Clock, CheckCircle2, ArrowRight } from 'lucide-react';
import { BRAND, TREATMENTS } from '../data/mockData';
import { PAGE_HERO_IMAGES } from '../data/media';
import { PageHero, DisclaimerBanner } from '../components/ui';

export function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    country: 'Bangladesh',
    phone: '',
    treatment: 'General Enquiry',
    contactPref: 'WhatsApp',
    message: '',
    consent: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.consent) return;
    setSubmitted(true);
  };

  return (
    <div>
      <PageHero
        eyebrow="Contact Coordination Desk"
        title="Reach our Mumbai & Thane team"
        description="English, Bengali & Nepali support for enquiries, estimates & travel planning."
        breadcrumbs={[{ label: 'Contact Us' }]}
        image={PAGE_HERO_IMAGES.contact}
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Cards */}
          <div className="space-y-4 lg:col-span-5">
            <div className="card-surface rounded-2xl p-6">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-ink">WhatsApp Business</h2>
                  <p className="mt-1 text-xs text-muted">Fastest channel for general enquiries and travel questions.</p>
                  <a
                    href={`https://wa.me/${BRAND.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:underline"
                  >
                    Chat on WhatsApp <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="card-surface rounded-2xl p-6 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-brand-700" />
                <div>
                  <p className="text-xs text-muted">Email</p>
                  <p className="font-semibold text-ink">{BRAND.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 text-brand-700" />
                <div>
                  <p className="text-xs text-muted">Phone</p>
                  <p className="font-semibold text-ink">{BRAND.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-brand-700" />
                <div>
                  <p className="text-xs text-muted">Operations Base</p>
                  <p className="font-semibold text-ink">{BRAND.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 text-brand-700" />
                <div>
                  <p className="text-xs text-muted">Coordination Hours</p>
                  <p className="font-semibold text-ink">{BRAND.hours}</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-brand-100 bg-brand-50/70 p-5 text-xs leading-relaxed text-brand-950">
              <strong className="block text-sm">Sharing medical reports?</strong>
              Please use our dedicated{' '}
              <Link to="/request-consultation" className="font-semibold underline">
                Request Consultation
              </Link>{' '}
              intake form so your consent and medical authorisation are captured properly.
            </div>
          </div>

          {/* Quick Enquiry Form */}
          <div className="card-surface rounded-3xl p-6 sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h2 className="mt-4 font-display text-2xl font-medium text-ink">Message received (Demo)</h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-muted">
                  Thank you, {form.name}. This frontend prototype captured your message locally. Connect it to your
                  email/CRM endpoint when deploying live.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-xl border border-line bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:border-brand-700"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <h2 className="font-display text-2xl font-medium text-ink">Send a general enquiry</h2>
                <p className="mt-1 text-sm text-muted">
                  For non-clinical questions regarding coordination, partner inquiries, or travel planning.
                </p>
                <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-muted">Full Name *</label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm focus:border-brand-700 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-muted">Country</label>
                    <select
                      value={form.country}
                      onChange={(e) => setForm({ ...form, country: e.target.value })}
                      className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm focus:border-brand-700 focus:bg-white focus:outline-none"
                    >
                      <option>Bangladesh</option>
                      <option>Nepal</option>
                      <option>Nigeria</option>
                      <option>Kenya</option>
                      <option>Other Country</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-muted">Email *</label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm focus:border-brand-700 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-muted">WhatsApp / Phone *</label>
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm focus:border-brand-700 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-muted">Treatment / Department</label>
                    <select
                      value={form.treatment}
                      onChange={(e) => setForm({ ...form, treatment: e.target.value })}
                      className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm focus:border-brand-700 focus:bg-white focus:outline-none"
                    >
                      <option>General Enquiry</option>
                      {TREATMENTS.map((tr) => (
                        <option key={tr.slug}>{tr.department} — {tr.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-muted">Preferred Contact Method</label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {['WhatsApp', 'Email', 'Phone Call'].map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setForm({ ...form, contactPref: mode })}
                          className={`rounded-xl border py-2.5 text-xs font-semibold transition-colors ${
                            form.contactPref === mode
                              ? 'border-brand-900 bg-brand-900 text-white'
                              : 'border-line bg-canvas text-muted hover:border-brand-700'
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-semibold text-muted">How can we help? *</label>
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full rounded-xl border border-line bg-canvas px-3.5 py-2.5 text-sm focus:border-brand-700 focus:bg-white focus:outline-none"
                      placeholder="Tell us about your preferred travel window, language preference, or question..."
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="flex items-start gap-2.5 text-xs text-muted">
                      <input
                        required
                        type="checkbox"
                        checked={form.consent}
                        onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                        className="mt-0.5 accent-brand-800"
                      />
                      <span>
                        I consent to Kayo Care contacting me regarding this enquiry. I understand Kayo Care is a
                        non-clinical facilitator, not a hospital or doctor.
                      </span>
                    </label>
                  </div>
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-brand-900 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-800"
                    >
                      Send Message <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>

        <div className="mt-8">
          <DisclaimerBanner title="Emergency Notice">
            For medical emergencies, please contact local emergency medical services or proceed directly to the nearest
            hospital emergency department. Kayo Care coordinates planned non-emergency medical travel only.
          </DisclaimerBanner>
        </div>
      </section>
    </div>
  );
}
