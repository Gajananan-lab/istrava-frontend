import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

const ABOUT_CARDS = [
  {
    title: 'Know What Needs to Be Tested',
    copy: 'Every project has different testing requirements. You need a clear idea of what your team is working on and what still needs to be checked. With Istrava, you can organize your testing goals, document requirements, and follow project progress so nothing important gets overlooked.',
    iconSrc: '/Set Your Quality Goals.svg',
  },
  {
    title: 'Keep Everything in One Place',
    copy: 'Finding an old test case or following up on a reported bug shouldn\'t take up your team\'s valuable time. You can keep test cases, test suites, execution results, and defect records together in one workspace, making everyday testing information easier to find, update, and share.',
    iconSrc: '/Connect All Your Testing.svg',
  },
  {
    title: 'Stay on Top of Your Testing Work',
    copy: 'When several people are involved in testing, keeping everyone updated can be a challenge. Istrava helps you keep track of test results, know who is handling reported issues, and see how your projects are progressing. This gives you and your team more time to focus on solving problems and improving the quality of your software.',
    iconSrc: '/Tailored QA Solutions.svg',
  },
];

export const AboutSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="bg-[#F8FAFF] py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Simple Badge Above Header Grid */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mb-4"
        >
          <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#F5A623] uppercase">
            About Istrava
          </span>
        </motion.div>

        {/* Top Header: Two-column split with title and description aligned at the same line */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-10 pb-8 sm:pb-10">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 xl:col-span-7"
          >
            <h2 className="font-display font-medium text-3xl sm:text-4xl md:text-5xl lg:text-[clamp(2.5rem,3.8vw,3.75rem)] tracking-tight text-[#121E38] leading-[1.15]">
              Making Software Testing Easier to Manage
            </h2>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 xl:col-span-5"
          >
            <p className="text-sm sm:text-base leading-relaxed text-[#5D6A85] m-0 p-0">
              Keeping a software project on track takes more than good development. You also need to know what's been tested, what still needs attention, and where problems have come up. We understand how difficult it can be to keep all that information organized. That's why we're building Istrava to help you manage your testing work in one place, without making your everyday tasks more complicated.
            </p>
          </motion.div>
        </div>

        {/* 3 Horizontal Cards Grid with tighter gap */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3 lg:gap-6">
          {ABOUT_CARDS.map((card, idx) => {
            return (
              <motion.div
                key={card.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="group relative flex flex-col justify-between rounded-3xl bg-white p-7 sm:p-8 shadow-[0_4px_24px_rgb(0,0,0,0.03)] border border-[#E5E7EB]/60 transition-all duration-200 hover:shadow-[0_16px_36px_rgb(35,56,118,0.08)] hover:border-[#233876]/25"
              >
                <div className="flex flex-col">
                  {/* Top row: Icon positioned on the top rightside with larger size */}
                  <div className="flex justify-end w-full">
                    <div className="flex h-16 w-16 sm:h-[4.25rem] sm:w-[4.25rem] items-center justify-center rounded-2xl bg-[#FFF6E7] p-1.5 sm:p-2 text-[#F5A623] transition-transform duration-200 group-hover:scale-105 shadow-xs">
                      <img
                        src={card.iconSrc}
                        alt={card.title}
                        className="h-12 w-12 sm:h-13 sm:w-13 object-contain pointer-events-none"
                      />
                    </div>
                  </div>

                  {/* Card Title */}
                  <h3 className="mt-8 font-display font-medium text-lg sm:text-xl text-[#121E38] tracking-tight leading-snug">
                    {card.title}
                  </h3>

                  {/* Card Description */}
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#5D6A85]">
                    {card.copy}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
