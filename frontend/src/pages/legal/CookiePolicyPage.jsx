import { Cookie } from 'lucide-react';
import { LegalShell } from '../../components/LegalShell';

export function CookiePolicyPage() {
  return (
    <LegalShell
      title="Cookie Policy"
      subtitle="How Kayo Care uses minimal browser cookies and local storage to preserve language preferences, accessibility, and smooth portal interactions."
      badge="Minimal Tracking"
      icon={Cookie}
      sections={[
        {
          id: 'what',
          heading: 'What Are Cookies & Local Storage?',
          body: 'Cookies are small text files stored by your browser to remember essential preferences such as your chosen language (English, বাংলা, नेपाली) or currency display (`INR` / `USD`).',
        },
        {
          id: 'essential',
          heading: 'Strictly Necessary Cookies',
          body: 'Required for core site navigation, form progression, and session handling inside the Patient Portal and Admin Console. These cannot be switched off while using authenticated flows.',
        },
        {
          id: 'preferences',
          heading: 'Preference Storage',
          body: 'Used to remember UI selections like language mode, cookie banner acknowledgement, and filter choices so you do not have to re-select them on every visit.',
        },
        {
          id: 'analytics',
          heading: 'Optional Analytics',
          body: 'If analytics tools are enabled in production, they will load only after consent and will never capture sensitive medical documents or clinical report contents.',
        },
        {
          id: 'control',
          heading: 'Managing Your Preferences',
          body: 'You can clear or block cookies at any time through your browser settings. Note that clearing storage may reset saved language or demo preferences.',
        },
      ]}
    />
  );
}
