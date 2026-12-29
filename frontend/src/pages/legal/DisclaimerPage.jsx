import { ShieldAlert } from 'lucide-react';
import { LegalShell } from '../../components/LegalShell';

export function DisclaimerPage() {
  return (
    <LegalShell
      title="Medical & General Disclaimer"
      subtitle="Essential disclosures regarding non-clinical facilitation, prospective hospital profiles, sample doctors, indicative pricing, and official visa authorities."
      badge="Important Disclosures"
      icon={ShieldAlert}
      sections={[
        {
          id: 'not-medical',
          heading: 'No Medical Advice or Practice',
          body: 'Nothing on this website constitutes medical diagnosis, treatment advice, prescription, or surgical recommendation. Always seek independent clinical guidance from a qualified licensed physician.',
        },
        {
          id: 'emergencies',
          heading: 'Not an Emergency Service',
          body: 'Kayo Care coordinates planned, non-emergency medical value travel. If you are experiencing a medical emergency, contact local emergency services or visit the nearest hospital emergency department immediately.',
        },
        {
          id: 'partnerships',
          heading: 'Prospective Hospitals & Sample Profiles',
          body: 'Hospitals listed as “Prospective” are referenced for planning orientation only and are NOT confirmed official partners until a written facilitation agreement is executed. Doctor entries marked “Illustrative” or “Sample Profile” are placeholders prior to formal partner authorisation.',
        },
        {
          id: 'outcomes',
          heading: 'No Guaranteed Cures, Savings, or Visas',
          body: 'Kayo Care never promises guaranteed treatment results, specific cost savings, or visa approval. Every medical outcome and immigration decision depends on independent clinical and governmental authorities.',
        },
        {
          id: 'pricing',
          heading: 'Indicative Estimates & Illustrative Scenarios',
          body: 'Price calculators, package breakdowns (including the hypothetical ₹2,00,000 example), and patient journey scenarios are purely illustrative. Final bills depend strictly on hospital quotes and personal travel choices.',
        },
      ]}
    />
  );
}
