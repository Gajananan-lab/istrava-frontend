import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { HeroIllustration } from './HeroIllustration';

interface HeroProps {
  onOpenModal: (mode: 'get-started' | 'contact', plan?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenModal }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-[#F8FAFF] lg:min-h-screen lg:h-screen lg:max-h-screen lg:flex lg:flex-col lg:justify-center"
    >
      {/* ================= BACKGROUND SPLIT WAVE (DESKTOP) ================= */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block z-0">
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Single Clean Continuous Deep Navy Background Wave */}
          <path
            d="M 440 0 
               C 500 80, 640 160, 710 260 
               C 770 350, 780 450, 780 540 
               C 780 640, 860 720, 980 750 
               C 1120 780, 1280 800, 1440 820 
               L 1440 0 Z"
            fill="#233876"
          />
        </svg>
      </div>

      {/* ================= MAIN HERO CONTENT ================= */}
      <div className="relative z-10 w-full flex-1 flex flex-col justify-start lg:justify-center pt-14 sm:pt-16 md:pt-20 lg:pt-0 pb-0">
        <div className="mx-auto w-full max-w-7xl px-0 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 items-center gap-0 lg:grid-cols-12 lg:gap-8 xl:gap-12">
            
            {/* LEFT COLUMN: Typography & Primary Action (On Pure White) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 xl:col-span-5 flex flex-col justify-center px-4 sm:px-6 md:px-8 lg:px-0 pb-4 sm:pb-5 lg:pb-0"
            >
              {/* Eyebrow badge */}
              <div className="mb-4 sm:mb-5 inline-flex items-center self-start">
                <span className="text-sm sm:text-base font-semibold tracking-wider text-[#F5A623] uppercase">
                  One Platform · QA Visibility
                </span>
              </div>

              {/* Headline with animated underline */}
              <h1 className="font-display font-medium text-4xl sm:text-5xl md:text-6xl lg:text-[clamp(3.25rem,6vw,6rem)] tracking-tight leading-[1.08] lg:leading-[1.05] text-[#121E38] mb-4 sm:mb-5">
                Ship Faster,
                <span className="relative block text-[#121E38] w-fit mt-1 sm:mt-1.5 pb-2">
                  Test Smarter
                  {/* Animated organic SVG underline */}
                  <motion.svg
                    className="absolute -bottom-1 sm:bottom-0 left-0 w-full h-3 sm:h-3.5 text-[#F5A623] overflow-visible"
                    viewBox="0 0 250 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <motion.path
                      d="M3 10C65 3.5 175 2.5 247 9.5"
                      stroke="currentColor"
                      strokeWidth="5"
                      strokeLinecap="round"
                      initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </motion.svg>
                </span>
              </h1>

              {/* Subtitle / Paragraph */}
              <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#5D6A85] mb-6 sm:mb-7">
                Istrava brings testing projects, test cases, execution records, defect
                tracking, and QA reporting together in one organized platform designed
                for modern engineering teams.
              </p>

              {/* Primary Call to Action: Clean Rounded Buttons without glow/heavy shadow */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-5">
                <button
                  type="button"
                  onClick={() => onOpenModal('get-started')}
                  className="cursor-pointer inline-flex items-center justify-center rounded-full bg-[#233876] px-7 sm:px-8 py-2.5 sm:py-3 text-sm sm:text-base font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1A2B5E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#233876] active:translate-y-0 shrink-0"
                >
                  IstraIQ
                </button>

                <a
                  href="#demo"
                  className="inline-flex items-center justify-center rounded-full border border-[#D5DCE8] bg-white px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-semibold text-[#233876] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F5A623] hover:bg-[#F8FAFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#233876] shrink-0"
                >
                  Explore Platform
                </a>
              </div>
            </motion.div>

            {/* RIGHT COLUMN: Modern Vector Illustration Scene */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 xl:col-span-7 flex flex-col items-center justify-center relative w-full mt-2 sm:mt-3 lg:mt-0"
            >
              {/* Dark blue curved backdrop for mobile & tablet (< lg screens) */}
              <div className="w-full relative block lg:hidden overflow-hidden">
                {/* Organic curved wave divider header */}
                <div className="w-full overflow-hidden leading-none -mb-[1px]">
                  <svg
                    viewBox="0 0 1200 100"
                    preserveAspectRatio="none"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-8 sm:h-11 md:h-14 block"
                  >
                    <path
                      d="M 0 45 C 320 95, 780 10, 1200 65 L 1200 100 L 0 100 Z"
                      fill="#233876"
                    />
                  </svg>
                </div>

                {/* Dark blue container framing the illustration */}
                <div className="w-full bg-[#233876] px-3 sm:px-6 pt-0 pb-6 sm:pb-8 md:pb-10 flex items-center justify-center">
                  <div className="w-full max-w-[420px] sm:max-w-[540px] md:max-w-[620px] flex items-center justify-center">
                    <HeroIllustration />
                  </div>
                </div>
              </div>

              {/* Desktop Illustration (lg+ screens) */}
              <div className="hidden lg:flex w-full lg:max-w-none items-center justify-center">
                <HeroIllustration />
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};
