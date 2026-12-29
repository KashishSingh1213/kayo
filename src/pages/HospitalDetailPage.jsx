import { Link, useParams } from 'react-router-dom';
import {
  MapPin,
  Clock,
  ExternalLink,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Building2,
} from 'lucide-react';
import { HOSPITALS, DOCTORS, ACCOMMODATION_OPTIONS } from '../data/mockData';
import {
  PageHero,
  StatusPill,
  DisclaimerBanner,
  DoctorCard,
  CTASection,
} from '../components/ui';

export function HospitalDetailPage() {
  const { id } = useParams();
  const hospital = HOSPITALS.find((h) => h.id === id);

  if (!hospital) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl text-ink">Hospital profile not found</h1>
        <Link to="/hospitals" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-800">
          <ArrowLeft className="h-4 w-4" /> Back to hospitals
        </Link>
      </div>
    );
  }

  const relatedDoctors = DOCTORS.filter((d) => d.hospitalId === hospital.id);

  return (
    <div>
      <PageHero
        eyebrow={hospital.partnershipStatus}
        title={hospital.name}
        description={hospital.summary}
        breadcrumbs={[
          { label: 'Hospitals', to: '/hospitals' },
          { label: hospital.name },
        ]}
        actions={
          <>
            <Link
              to={`/request-consultation?hospital=${encodeURIComponent(hospital.name)}`}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-900 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-800"
            >
              Request Estimate Through This Hospital <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={hospital.website}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-white px-4 py-3 text-sm font-semibold text-ink hover:border-brand-700"
            >
              Official Website <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </>
        }
        aside={
          <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
            <img src={hospital.image} alt={hospital.name} className="h-52 w-full object-cover" />
            <div className="space-y-2 p-4 text-xs text-muted">
              <p className="flex items-center gap-2 text-ink font-medium">
                <MapPin className="h-4 w-4 text-brand-700" /> {hospital.area}, {hospital.city}
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-brand-700" /> {hospital.airportDistance}
              </p>
              <p className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-brand-700" /> {hospital.accreditationNote}
              </p>
            </div>
          </div>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <DisclaimerBanner title="Illustrative Network Profile">
          {hospital.indicativeNote} Information shown is for planning orientation only. Final admission procedures,
          international desk policies, and medical estimates must be confirmed directly with the hospital.
        </DisclaimerBanner>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <div className="card-surface rounded-2xl p-6">
              <h2 className="text-xl font-semibold text-ink">Key Specialities</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {hospital.specialties.map((sp) => (
                  <StatusPill key={sp} variant="teal">
                    {sp}
                  </StatusPill>
                ))}
              </div>
            </div>

            <div className="card-surface rounded-2xl p-6">
              <h2 className="text-xl font-semibold text-ink">International Patient Coordination Highlights</h2>
              <ul className="mt-4 space-y-3 text-sm text-muted">
                {hospital.internationalDesk.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {relatedDoctors.length > 0 && (
              <div>
                <h2 className="mb-4 text-xl font-semibold text-ink">
                  Illustrative Specialist Profiles (Sample Only)
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {relatedDoctors.map((doc) => (
                    <DoctorCard key={doc.id} doctor={doc} hospitalName={hospital.name} />
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="card-surface rounded-2xl p-6">
              <h3 className="text-base font-semibold text-ink">Nearby Recovery Stays</h3>
              <div className="mt-4 space-y-3">
                {ACCOMMODATION_OPTIONS.slice(0, 2).map((acc) => (
                  <div key={acc.id} className="rounded-xl bg-canvas p-3.5 text-xs">
                    <p className="font-semibold text-ink">{acc.name}</p>
                    <p className="text-muted">{acc.area}</p>
                    <p className="mt-1 font-semibold text-brand-800">{acc.indicativePerNightInr} / night</p>
                  </div>
                ))}
              </div>
              <Link
                to="/accommodation"
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-800 hover:underline"
              >
                Explore accommodation options <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="rounded-2xl border border-brand-100 bg-brand-50/70 p-5 text-xs leading-relaxed text-brand-950">
              <strong className="block text-sm">Direct Payment Assurance</strong>
              Medical treatment invoices are settled directly with the hospital. Kayo Care never marks up clinical
              charges.
            </div>
          </aside>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
