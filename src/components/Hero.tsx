import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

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
      <div className="relative z-10 w-full flex-1 flex flex-col justify-start lg:justify-center pt-24 sm:pt-28 md:pt-32 lg:pt-0 pb-0">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8 xl:gap-12">
            
            {/* LEFT COLUMN: Typography & Primary Action (On Pure White) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 xl:col-span-6 flex flex-col justify-center px-0 pb-4 sm:pb-5 lg:pb-0"
            >
              {/* Eyebrow badge */}
              <div className="mb-4 sm:mb-5 inline-flex items-center self-start">
                <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#F5A623] uppercase">
                  Build Better Software Through Better Testing.
                </span>
              </div>

              {/* Headline with animated underline: strictly 2 lines */}
              <h1 className="font-display font-medium text-5xl sm:text-6xl md:text-7xl lg:text-[clamp(3.5rem,5.5vw,5.5rem)] tracking-tight leading-[1.08] lg:leading-[1.04] text-[#121E38] mb-5 sm:mb-6 whitespace-normal">
                <span className="block whitespace-nowrap">Organize, Test,</span>
                <span className="relative inline-block text-[#121E38] whitespace-nowrap mt-1 sm:mt-1.5 pb-2">
                  Track &amp; Improve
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
              <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[#5D6A85] mb-6 sm:mb-7">
                We help software teams bring their testing activities, test cases, execution results in one organized workspace. With Istrava, you can gain clearer visibility into software quality and keep every testing project moving forward.
              </p>

              {/* Primary Call to Action: Clean Rounded Buttons without glow/heavy shadow */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-5">
                <a
                  href="#contact"
                  className="cursor-pointer inline-flex items-center justify-center rounded-full bg-[#233876] px-7 sm:px-8 py-2.5 sm:py-3 text-sm sm:text-base font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1A2B5E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#233876] active:translate-y-0 shrink-0"
                >
                  Explore the Platform
                </a>

                <a
                  href="#demo"
                  className="inline-flex items-center justify-center rounded-full border border-[#D5DCE8] bg-white px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-semibold text-[#233876] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F5A623] hover:bg-[#F8FAFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#233876] shrink-0"
                >
                  Discover Our Capabilities
                </a>
              </div>
            </motion.div>

            {/* RIGHT COLUMN: Modern Hero Image */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 xl:col-span-6 flex flex-col items-center justify-end relative w-full mt-4 sm:mt-6 lg:mt-6 xl:mt-8 pt-2 sm:pt-4"
            >
              {/* Dark blue curved backdrop for mobile & tablet (< lg screens) */}
              <div className="w-full relative block lg:hidden overflow-hidden rounded-3xl">
                {/* Dark blue container framing the image */}
                <div className="w-full bg-[#233876] p-4 sm:p-6 flex items-center justify-center">
                  <img
                    src="/Hero.png"
                    alt="Istrava Software Testing and QA Management"
                    className="w-full h-auto max-h-[500px] object-contain rounded-2xl"
                  />
                </div>
              </div>

              {/* Desktop Image (lg+ screens) */}
              <div className="hidden lg:flex w-full items-end justify-center pt-4">
                <img
                  src="/Hero.png"
                  alt="Istrava Software Testing and QA Management"
                  className="w-full h-auto max-h-[620px] xl:max-h-[700px] 2xl:max-h-[760px] object-contain"
                />
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};
