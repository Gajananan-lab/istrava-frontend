import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Cookie, X } from 'lucide-react';

const STORAGE_KEY = 'istrava_cookie_consent';

export const CookieBanner: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setIsVisible(true);
      }
    } catch {
      setIsVisible(true);
    }
  }, []);

  const handleChoice = (choice: 'accepted' | 'denied' | 'dismissed') => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignore storage errors in restricted environments
    }
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.aside
          role="dialog"
          aria-label="Cookie consent"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-4 left-4 right-4 sm:right-auto sm:bottom-5 sm:left-5 z-50 sm:w-[350px] rounded-2xl bg-white p-4 sm:p-5 shadow-[0_14px_36px_rgb(18,30,56,0.14)] border border-[#E5E7EB]"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={() => handleChoice('dismissed')}
            aria-label="Close cookie banner"
            className="cursor-pointer absolute top-3 right-3 flex h-7 w-7 items-center justify-center rounded-full text-[#5D6A85] transition-colors hover:bg-[#F8FAFF] hover:text-[#121E38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#233876]"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Header */}
          <div className="flex items-center gap-2.5 pr-7">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FFF6E7] text-[#F5A623]">
              <Cookie className="h-4 w-4" />
            </div>
            <h3 className="font-display font-medium text-base text-[#121E38] tracking-tight">
              Cookie Preferences
            </h3>
          </div>

          {/* Message */}
          <p className="mt-2.5 text-xs leading-relaxed text-[#5D6A85]">
            We use cookies to enhance your browsing experience and analyze site traffic. Choose whether to accept or deny non-essential cookies.
          </p>

          {/* Actions */}
          <div className="mt-4 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleChoice('accepted')}
              className="cursor-pointer flex-1 inline-flex items-center justify-center rounded-full bg-[#233876] px-4 py-2 text-xs font-semibold text-white transition-all duration-200 hover:bg-[#1A2B5E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#233876]"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => handleChoice('denied')}
              className="cursor-pointer flex-1 inline-flex items-center justify-center rounded-full border border-[#D5DCE8] bg-white px-4 py-2 text-xs font-semibold text-[#233876] transition-all duration-200 hover:border-[#F5A623] hover:bg-[#F8FAFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#233876]"
            >
              Deny
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};

