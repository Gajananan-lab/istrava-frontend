import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

const HOW_IT_WORKS_STEPS = [
  {
    stepNumber: '01',
    title: 'Consultation & Planning',
    description: 'Set up dedicated testing projects, define quality objectives, and map out requirements for your upcoming release cycle.',
    iconSrc: '/Consultation & Planning.svg',
    isDarkNavy: false,
  },
  {
    stepNumber: '02',
    title: 'Detailed Test Suites',
    description: 'Author structured test cases, organize comprehensive test suites, and outline expected outcomes for full coverage.',
    iconSrc: '/Detailed Test Suites.svg',
    isDarkNavy: true, // highlighted dark navy circle from reference
  },
  {
    stepNumber: '03',
    title: 'Execution & QA Tracking',
    description: 'Execute planned test runs, log pass/fail status in real-time, coordinate team members, and flag bugs as they emerge.',
    iconSrc: '/Execution & QA Tracking.svg',
    isDarkNavy: false,
  },
  {
    stepNumber: '04',
    title: 'Completion & Insights',
    description: 'Review defect resolutions, verify sign-off readiness, and generate actionable QA reports with measurable confidence.',
    iconSrc: '/Completion & Insights.svg',
    isDarkNavy: false,
  },
];

export const HowItWorks: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="how-it-works" className="bg-[#F8FAFF] py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="mb-2 text-xs sm:text-sm font-semibold tracking-wider text-[#F5A623] uppercase">
            How It Works
          </div>
          <h2 className="font-display font-medium text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#121E38] leading-[1.12]">
            From Your First Test to the Final Review
          </h2>
          <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#5D6A85] max-w-2xl mx-auto">
            Managing software testing involves many small tasks, and keeping track of all of them isn't always easy. With Istrava, you can bring your testing activities together, from setting up projects and preparing test cases to recording results and following up on defects. Everything stays organized in one place, so you can see what's been completed, what needs attention, and how your team is progressing.
          </p>
        </div>

        {/* 4 Circular Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 items-stretch justify-items-center">
          {HOW_IT_WORKS_STEPS.map((step, idx) => {
            return (
              <motion.div
                key={step.stepNumber}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                className="relative flex flex-col items-center justify-center text-center w-full max-w-[280px] sm:max-w-[300px] aspect-square rounded-full p-6 sm:p-7 transition-all duration-300 group select-none shadow-[0_12px_36px_rgb(0,0,0,0.06)]"
                style={{
                  backgroundColor: step.isDarkNavy ? '#233876' : '#FFFFFF',
                }}
              >
                {/* Floating Number Badge: Theme Amber/Yellow circle */}
                <div className="absolute top-2 left-6 sm:top-3 sm:left-7 z-20 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-[#F5A623] text-white font-display text-sm font-bold shadow-md transition-transform duration-200 group-hover:scale-110">
                  {step.stepNumber}
                </div>

                {/* Center Icon - Increased size */}
                <div
                  className={`mb-3.5 flex items-center justify-center h-16 w-16 sm:h-20 sm:w-20 transition-transform duration-200 group-hover:scale-110 ${
                    step.isDarkNavy ? 'text-[#F5A623]' : 'text-[#233876]'
                  }`}
                >
                  <img
                    src={step.iconSrc}
                    alt={step.title}
                    className="h-full w-full object-contain pointer-events-none"
                  />
                </div>

                {/* Step Title */}
                <h3
                  className={`font-display font-medium text-base sm:text-lg tracking-tight leading-snug px-2 ${
                    step.isDarkNavy ? 'text-white' : 'text-[#121E38]'
                  }`}
                >
                  {step.title}
                </h3>

                {/* Step Description */}
                <p
                  className={`mt-2.5 text-xs sm:text-[13px] leading-relaxed line-clamp-4 px-2 ${
                    step.isDarkNavy ? 'text-white/80' : 'text-[#5D6A85]'
                  }`}
                >
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
