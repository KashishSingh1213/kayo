import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Cookie, X } from 'lucide-react';

const STORAGE_KEY = 'kayocare_cookie_consent_v1';

export function CookieBanner() {
  const [visible, setVisible] = useState(() => {
    try {
      return !localStorage.getItem(STORAGE_KEY);
    } catch {
      return true;
    }
  });

  const decide = (value) => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // ignore storage errors
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 left-5 z-40 max-w-sm rounded-2xl border border-line bg-white/95 p-4 shadow-2xl shadow-brand-950/15 backdrop-blur-md"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-800">
              <Cookie className="h-4.5 w-4.5" />
            </div>
            <div className="flex-1 text-xs leading-relaxed text-muted">
              <p className="font-bold text-ink">Cookie Preferences</p>
              <p className="mt-1">
                We use minimal storage for language & site preferences — never for sensitive medical files.{' '}
                <Link to="/cookie-policy" className="font-semibold text-brand-800 underline">
                  Cookie Policy
                </Link>
              </p>
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => decide('accepted')}
                  className="rounded-lg bg-brand-900 px-3.5 py-1.5 font-semibold text-white hover:bg-brand-800"
                >
                  Accept
                </button>
                <button
                  type="button"
                  onClick={() => decide('essential')}
                  className="rounded-lg border border-line bg-canvas px-3.5 py-1.5 font-semibold text-ink hover:border-brand-700"
                >
                  Essential Only
                </button>
              </div>
            </div>
            <button
              type="button"
              onClick={() => decide('dismissed')}
              className="text-muted hover:text-ink"
              aria-label="Close cookie banner"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
