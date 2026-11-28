import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface FeatureCardItem {
  id: string;
  title: string;
  description: string;
  iconSrc: string;
  themeColor: 'navy' | 'yellow';
}

const FEATURES_LIST: FeatureCardItem[] = [
  {
    id: 'project-management',
    title: 'Testing Project Management',
    description: 'Have a clear picture of every testing project you\'re working on. Create projects, add the details your team needs, assign responsibilities, and follow progress as testing moves forward. You can easily check what\'s been completed and where your team needs to focus next.',
    iconSrc: '/Testing Project Management.svg',
    themeColor: 'navy',
  },
  {
    id: 'test-case-management',
    title: 'Test Case Management',
    description: 'Make it easier for your team to know what needs to be tested and how. Create test cases, add step-by-step instructions, record expected results, and organize them into relevant categories. Everyone can refer to the same testing information instead of having to search through separate documents.',
    iconSrc: '/Test Case Management.svg',
    themeColor: 'yellow',
  },
  {
    id: 'test-suite-management',
    title: 'Test Suite Management',
    description: 'Keep related test cases together so they\'re easier to manage and review. Create test suites for your projects, group relevant testing scenarios, and check their current status whenever you need to. This helps your team stay organized and makes it easier to see which testing activities are still pending.',
    iconSrc: '/Test Suite Management.svg',
    themeColor: 'yellow',
  },
  {
    id: 'test-execution-tracking',
    title: 'Test Execution Tracking',
    description: 'Record test execution sessions in real time, record passed and blocked runs, and keep a reliable execution audit log.',
    iconSrc: '/Test Execution Tracking.svg',
    themeColor: 'navy',
  },
  {
    id: 'defect-bug-management',
    title: 'Defect & Bug Management',
    description: 'Capture software defects directly from execution runs with severity tagging, trace bugs, and verify resolution closures.',
    iconSrc: '/Defect & Bug Management.svg',
    themeColor: 'navy',
  },
  {
    id: 'qa-reporting-analytics',
    title: 'QA Reporting & Analytics',
    description: 'Track testing completion rates, visualize defect distribution metrics across releases, and ship with measurable quality confidence.',
    iconSrc: '/QA Reporting & Analytics.svg',
    themeColor: 'yellow',
  },
];

export const FeaturesBento: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="features" className="bg-[#F8FAFF] py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="mb-2 text-xs sm:text-sm font-semibold tracking-wider text-[#F5A623] uppercase">
            Where Every Test Finds Its Purpose
          </div>
          <h2 className="font-display font-medium text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#121E38] leading-[1.12]">
            Your Testing Work, All in One Place
          </h2>
          <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#5D6A85] max-w-2xl mx-auto">
            Keeping software testing organized takes time, especially when your team is handling multiple projects, test cases, and reported issues. Istrava brings these activities together in one workspace, making it easier for you to keep track of your work, find the information you need, and understand what still needs attention.
          </p>
        </div>

        {/* Features Grid Matching User Reference Image */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 sm:gap-y-14 pt-4">
          {FEATURES_LIST.map((item, idx) => {
            const isNavy = item.themeColor === 'navy';

            return (
              <motion.div
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                className="relative flex flex-col items-center text-center rounded-2xl bg-white pt-16 pb-9 px-7 sm:px-8 shadow-xs border border-[#E5E7EB] transition-all duration-200 hover:-translate-y-1 group"
              >
                {/* Overhanging Top Floating Circular Badge */}
                <div
                  className={`absolute -top-10 left-1/2 -translate-x-1/2 flex h-20 w-20 items-center justify-center rounded-full text-white shadow-md transition-transform duration-200 group-hover:scale-105 p-2 ${
                    isNavy ? 'bg-[#233876]' : 'bg-[#F5A623]'
                  }`}
                >
                  <img
                    src={item.iconSrc}
                    alt={item.title}
                    className="h-14 w-14 sm:h-15 sm:w-15 object-contain"
                  />
                </div>

                {/* Card Title */}
                <h3 className="font-display font-medium text-lg sm:text-xl text-[#121E38] tracking-tight leading-snug">
                  {item.title}
                </h3>

                {/* Card Description */}
                <p className="mt-3 text-xs sm:text-[13.5px] leading-relaxed text-[#5D6A85]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
