import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  FolderKanban,
  ClipboardList,
  Layers,
  PlayCircle,
  Bug,
  ChartNoAxesCombined,
} from 'lucide-react';

interface FeatureCardItem {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  themeColor: 'navy' | 'yellow';
}

const FEATURES_LIST: FeatureCardItem[] = [
  {
    id: 'project-management',
    title: 'Testing Project Management',
    description: 'Create and organize testing projects, assign QA engineers across releases, and track end-to-end milestone readiness.',
    icon: FolderKanban,
    themeColor: 'navy',
  },
  {
    id: 'test-case-management',
    title: 'Test Case Management',
    description: 'Create structured test cases with clear objectives, expected outcomes, and tagged metadata to locate coverage gaps fast.',
    icon: ClipboardList,
    themeColor: 'yellow',
  },
  {
    id: 'test-suite-management',
    title: 'Test Suite Management',
    description: 'Group related test cases into organized suites for every release cycle and monitor suite execution readiness before production.',
    icon: Layers,
    themeColor: 'yellow',
  },
  {
    id: 'test-execution-tracking',
    title: 'Test Execution Tracking',
    description: 'Record test execution sessions in real time, record passed and blocked runs, and keep a reliable execution audit log.',
    icon: PlayCircle,
    themeColor: 'navy',
  },
  {
    id: 'defect-bug-management',
    title: 'Defect & Bug Management',
    description: 'Capture software defects directly from execution runs with severity tagging, trace bugs, and verify resolution closures.',
    icon: Bug,
    themeColor: 'navy',
  },
  {
    id: 'qa-reporting-analytics',
    title: 'QA Reporting & Analytics',
    description: 'Track testing completion rates, visualize defect distribution metrics across releases, and ship with measurable quality confidence.',
    icon: ChartNoAxesCombined,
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
            Platform Capabilities
          </div>
          <h2 className="font-display font-medium text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#121E38] leading-[1.12]">
            Everything Your QA Needs
          </h2>
          <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#5D6A85] max-w-2xl mx-auto">
            Manage every stage of your software testing lifecycle through one organized, high-efficiency platform.
          </p>
        </div>

        {/* Features Grid Matching User Reference Image */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 sm:gap-y-14 pt-4">
          {FEATURES_LIST.map((item, idx) => {
            const Icon = item.icon;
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
                  className={`absolute -top-10 left-1/2 -translate-x-1/2 flex h-20 w-20 items-center justify-center rounded-full text-white shadow-md transition-transform duration-200 group-hover:scale-105 ${
                    isNavy ? 'bg-[#233876]' : 'bg-[#F5A623]'
                  }`}
                >
                  <Icon className="h-10 w-10 sm:h-11 sm:w-11 stroke-[2.2]" />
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
