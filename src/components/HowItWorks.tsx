import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  FolderKanban,
  FileSpreadsheet,
  PlayCircle,
  Award,
} from 'lucide-react';

const HOW_IT_WORKS_STEPS = [
  {
    stepNumber: '01',
    title: 'Consultation & Planning',
    description: 'Set up dedicated testing projects, define quality objectives, and map out requirements for your upcoming release cycle.',
    icon: FolderKanban,
    isDarkNavy: false,
  },
  {
    stepNumber: '02',
    title: 'Detailed Test Suites',
    description: 'Author structured test cases, organize comprehensive test suites, and outline expected outcomes for full coverage.',
    icon: FileSpreadsheet,
    isDarkNavy: true, // highlighted dark navy circle from reference
  },
  {
    stepNumber: '03',
    title: 'Execution & QA Tracking',
    description: 'Execute planned test runs, log pass/fail status in real-time, coordinate team members, and flag bugs as they emerge.',
    icon: PlayCircle,
    isDarkNavy: false,
  },
  {
    stepNumber: '04',
    title: 'Completion & Insights',
    description: 'Review defect resolutions, verify sign-off readiness, and generate actionable QA reports with measurable confidence.',
    icon: Award,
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
            Test Planning to Release
          </h2>
          <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#5D6A85] max-w-2xl mx-auto">
            A structured four-step quality assurance workflow keeping your teams in complete sync.
          </p>
        </div>

        {/* 4 Circular Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 items-stretch justify-items-center">
          {HOW_IT_WORKS_STEPS.map((step, idx) => {
            const Icon = step.icon;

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
                  className={`mb-3.5 flex items-center justify-center transition-transform duration-200 group-hover:scale-110 ${
                    step.isDarkNavy ? 'text-[#F5A623]' : 'text-[#233876]'
                  }`}
                >
                  <Icon className="h-11 w-11 sm:h-12 sm:w-12 stroke-[1.9]" />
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
