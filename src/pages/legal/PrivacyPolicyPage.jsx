import { Lock } from 'lucide-react';
import { LegalShell } from '../../components/LegalShell';

export function PrivacyPolicyPage() {
  return (
    <LegalShell
      title="Privacy Policy"
      subtitle="How Kayo Care collects, protects, shares, and retains your personal and medical information in alignment with India’s Digital Personal Data Protection (DPDP) Act and its 2025 Rules."
      badge="DPDP Act Readiness"
      icon={Lock}
      sections={[
        {
          id: 'scope',
          heading: 'Information We Collect',
          body: 'When you submit an enquiry or use our patient portal, we collect only the details reasonably needed to coordinate your non-clinical medical travel plan.',
          bullets: [
            'Identity & contact details (name, country, email, WhatsApp/phone, preferred language).',
            'Medical records voluntarily submitted for hospital review (PDF scans, lab summaries, prescriptions).',
            'Travel preferences (attendant count, visa checklist progress, accommodation/transfer needs).',
          ],
        },
        {
          id: 'consent',
          heading: 'Consent-First Report Sharing',
          body: 'No medical document is ever forwarded to a hospital international desk without your explicit informed authorisation. You may choose which prospective hospitals receive your file.',
        },
        {
          id: 'purpose',
          heading: 'How We Use Your Data',
          body: 'Data is processed strictly to facilitate hospital-reviewed opinions, compile indicative planning budgets, coordinate visa invitation letters, and arrange requested travel/stay logistics.',
        },
        {
          id: 'security',
          heading: 'Security & Storage Controls',
          body: 'Production systems are designed around role-based access, encrypted storage, audit logs, and limited retention windows. In this frontend demo prototype, form uploads stay strictly inside your browser.',
        },
        {
          id: 'rights',
          heading: 'Your Rights & Deletion Requests',
          body: 'Subject to applicable Indian law, you may request access to, correction of, withdrawal of consent for, or permanent deletion of your stored personal and medical records at any time through our Grievance Desk.',
        },
        {
          id: 'retention',
          heading: 'Data Retention & Contact',
          body: 'We retain active enquiry data only for the duration necessary to coordinate your case, follow-up support, and statutory accounting obligations. For privacy questions, contact care@kayocare.example.',
        },
      ]}
    />
  );
}
