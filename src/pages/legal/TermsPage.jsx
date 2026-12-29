import { FileText } from 'lucide-react';
import { LegalShell } from '../../components/LegalShell';

export function TermsPage() {
  return (
    <LegalShell
      title="Terms & Conditions"
      subtitle="Clear service boundaries governing the use of Kayo Care’s website, enquiry workflows, and non-clinical medical travel facilitation services."
      badge="Service Agreement"
      icon={FileText}
      sections={[
        {
          id: 'role',
          heading: 'Role as a Medical Value Travel Facilitator',
          body: 'Kayo Care acts exclusively as an independent non-clinical coordinator connecting international patients with hospitals and travel service providers. Kayo Care is not a hospital, clinic, doctor, or medical practice.',
        },
        {
          id: 'clinical',
          heading: 'Independent Clinical Responsibility',
          body: 'All diagnoses, suitability assessments, surgical decisions, prescriptions, hospital admissions, and post-treatment medical advice are solely the responsibility of the treating hospital and licensed medical practitioners.',
        },
        {
          id: 'estimates',
          heading: 'Indicative Estimates vs Final Quotes',
          body: 'All costs displayed on our website or calculators are indicative planning ranges only. Final hospital quotations are issued directly by the hospital after reviewing up-to-date clinical reports.',
        },
        {
          id: 'payments',
          heading: 'Direct Payment Policy',
          body: 'Patients are encouraged to pay hospitals directly for medical treatment and pay hotels, airlines, or transfer providers directly wherever possible. Kayo Care invoices its agreed coordination service fee separately.',
        },
        {
          id: 'visa',
          heading: 'Immigration & Visa Decisions',
          body: 'Kayo Care assists only with document checklists and hospital invitation letter requests. Visa approvals, delays, or rejections are decided exclusively by the Government of India immigration authorities.',
        },
        {
          id: 'liability',
          heading: 'Limitation of Liability & Jurisdiction',
          body: 'Kayo Care is not liable for clinical outcomes, airline schedule disruptions, third-party supplier errors, or force majeure events. Any disputes shall be subject to applicable Indian law and the courts of Maharashtra.',
        },
      ]}
    />
  );
}
