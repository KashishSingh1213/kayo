import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Building2, CheckCircle2, Globe2, GraduationCap, Stethoscope } from 'lucide-react';
import { DOCTORS, HOSPITALS } from '../data/mockData';
import { PageHero, DisclaimerBanner, CTASection, StatusPill } from '../components/ui';

export function DoctorDetailPage() {
  const { id } = useParams();
  const doctor = DOCTORS.find((d) => d.id === id);

  if (!doctor) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl text-ink">Specialist profile not found</h1>
        <Link to="/doctors" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-800">
          <ArrowLeft className="h-4 w-4" /> Back to doctors
        </Link>
      </div>
    );
  }

  const hospital = HOSPITALS.find((h) => h.id === doctor.hospitalId);

  return (
    <div>
      <PageHero
        eyebrow={`Illustrative Sample · ${doctor.department}`}
        title={doctor.name}
        description={doctor.bio}
        breadcrumbs={[
          { label: 'Doctors', to: '/doctors' },
          { label: doctor.name },
        ]}
        actions={
          <Link
            to={`/request-consultation?department=${encodeURIComponent(doctor.department)}`}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-900 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-800"
          >
            Request Specialist Consultation <ArrowRight className="h-4 w-4" />
          </Link>
        }
        aside={
          <div className="card-surface rounded-2xl p-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-800 ring-1 ring-brand-100">
              <Stethoscope className="h-8 w-8" />
            </div>
            <div className="mt-4 space-y-2.5 text-sm text-muted">
              <p className="flex items-start gap-2">
                <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" />
                <span className="text-ink font-medium">{doctor.qualifications}</span>
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-700" />
                <span>{doctor.experience}</span>
              </p>
              <p className="flex items-center gap-2">
                <Globe2 className="h-4 w-4 shrink-0 text-brand-700" />
                <span>{doctor.languages.join(', ')}</span>
              </p>
              {hospital && (
                <Link
                  to={`/hospitals/${hospital.id}`}
                  className="flex items-center gap-2 font-semibold text-brand-800 hover:underline"
                >
                  <Building2 className="h-4 w-4 shrink-0" />
                  <span>{hospital.name}</span>
                </Link>
              )}
            </div>
          </div>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <DisclaimerBanner title="Sample Profile Disclaimer">
          This is a placeholder profile demonstrating how Kayo Care displays verified hospital doctors once written
          facilitation agreements and authorisation forms are signed. All medical advice is given exclusively by the
          treating doctor.
        </DisclaimerBanner>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="card-surface rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-ink">Illustrative Focus Areas</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {doctor.focus.map((item) => (
                <StatusPill key={item} variant="teal">
                  {item}
                </StatusPill>
              ))}
            </div>
          </div>

          <div className="card-surface rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-ink">How Consultations Are Coordinated</h2>
            <ol className="mt-4 space-y-2.5 text-sm text-muted">
              <li>1. Submit your enquiry with informed consent to share reports.</li>
              <li>2. Kayo Care forwards reports securely to the hospital international desk.</li>
              <li>3. The hospital confirms doctor availability and consultation mode.</li>
              <li>4. Appointment details and fees are shared transparently before booking.</li>
            </ol>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
