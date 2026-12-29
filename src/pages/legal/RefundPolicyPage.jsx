import { RotateCcw } from 'lucide-react';
import { LegalShell } from '../../components/LegalShell';

export function RefundPolicyPage() {
  return (
    <LegalShell
      title="Refund & Cancellation Policy"
      subtitle="Transparent cancellation rules separating Kayo Care’s coordination fee from direct hospital, airline, and hotel supplier payments."
      badge="Fair Billing"
      icon={RotateCcw}
      sections={[
        {
          id: 'coordination-fee',
          heading: 'Kayo Care Coordination Fee',
          body: 'Initial enquiries and indicative planning checklists carry zero fee. Where a paid coordination service agreement is signed, cancellations are handled transparently based on completed work.',
          bullets: [
            'Before hospital file routing begins: full refund of any advance coordination fee paid.',
            'After hospital opinion & invitation letter coordination: pro-rata deduction covering completed administrative work.',
            'Completed in-India coordination services are non-refundable once delivered.',
          ],
        },
        {
          id: 'hospital-payments',
          heading: 'Direct Hospital Payments',
          body: 'Medical deposits and treatment bills paid directly to hospitals are governed solely by that hospital’s official refund and cancellation policy. Kayo Care helps coordinate communication but does not hold hospital funds.',
        },
        {
          id: 'travel-suppliers',
          heading: 'Flights, Hotels & Transfers',
          body: 'Airlines, hotels, serviced apartments, and transport vendors apply their own fare and cancellation terms. Because visa timelines can shift, we strongly advise booking flexible or refundable travel options until your visa is granted.',
        },
        {
          id: 'visa-denial',
          heading: 'Cancellation Due to Visa Delay or Refusal',
          body: 'No facilitator can guarantee visa approval. If travel must be postponed or cancelled due to visa outcomes, we help request date adjustments from suppliers wherever permitted by vendor policy.',
        },
        {
          id: 'timeline',
          heading: 'Refund Processing Timeline',
          body: 'Approved refunds of Kayo Care coordination fees are processed back to the original payment method within 7–14 business days after written confirmation, subject to international banking timelines.',
        },
      ]}
    />
  );
}
