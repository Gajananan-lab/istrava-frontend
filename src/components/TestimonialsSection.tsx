import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { HeartHandshake } from 'lucide-react';

interface TestimonialCard {
  id: string;
  name: string;
  role: string;
  category: string;
  quote: string;
  avatarUrl: string;
}

const TESTIMONIALS: TestimonialCard[] = [
  {
    id: '1',
    name: 'Tristan Morgan',
    role: 'QA Team Lead · FinTech Solutions',
    category: 'Happy Client',
    quote: 'Istrava consolidated our scattered test suites into one clean workspace. Our sprint coverage reviews now take minutes instead of hours.',
    avatarUrl: '/Robert Williams.png',
  },
  {
    id: '2',
    name: 'Haruto Sato',
    role: 'Engineering Director · CloudScale',
    category: 'Happy Client',
    quote: 'The live defect tracking and run verification gave us complete confidence before every production deployment. It transformed our release cycles.',
    avatarUrl: '/David Martinez.png',
  },
  {
    id: '4',
    name: 'Natalie Pierce',
    role: 'Lead QA Architect · HealthStack',
    category: 'Happy Client',
    quote: 'Onboarding new testers used to take weeks. With Istrava’s intuitive test suite layout, new engineers are writing and executing cases on day one.',
    avatarUrl: '/Elena Rostova.png',
  },
];

export const TestimonialsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="testimonials" className="bg-[#F8FAFF] py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Top Header */}
        <div className="mb-10 sm:mb-14 max-w-2xl">
          <div className="mb-2 text-xs sm:text-sm font-semibold tracking-wider text-[#F5A623] uppercase">
            Testimonials
          </div>
          <h2 className="font-display font-medium text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#121E38] leading-[1.12]">
            Trusted by QA Teams
          </h2>
          <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#5D6A85]">
            See how quality engineering leaders use Istrava to accelerate testing and ship defect-free software.
          </p>
        </div>

        {/* 3 Clean Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {TESTIMONIALS.map((item, idx) => {
            return (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative flex flex-col justify-between rounded-2xl sm:rounded-3xl bg-white p-5 sm:p-6 shadow-[0_8px_24px_rgb(0,0,0,0.03)] border border-[#E5E7EB] transition-all duration-300 hover:shadow-[0_16px_32px_rgb(35,56,118,0.08)] hover:-translate-y-1 group w-full"
              >
                <div>
                  {/* Top Header Row inside the card */}
                  <div className="relative aspect-[4/3.2] w-full overflow-hidden rounded-xl sm:rounded-2xl bg-[#F8FAFF]">
                    <img
                      src={item.avatarUrl}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    
                    {/* Quote Badge anchored on the image top-left */}
                    <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-10 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-[#233876] text-white shadow-md">
                      <svg
                        className="h-4.5 w-4.5 sm:h-5 sm:w-5 fill-current text-white"
                        viewBox="0 0 24 24"
                      >
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                      </svg>
                    </div>
                  </div>

                  {/* Category Pill with Icon */}
                  <div className="mt-3.5 flex items-center gap-1.5 text-xs font-semibold text-[#F5A623]">
                    <HeartHandshake className="h-3.5 w-3.5" />
                    <span>{item.category}</span>
                  </div>

                  {/* Testimonial Quote */}
                  <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#5D6A85] line-clamp-3">
                    "{item.quote}"
                  </p>
                </div>

                {/* Author Info */}
                <div className="mt-4 pt-3 border-t border-[#E5E7EB]">
                  <div className="font-display font-medium text-xs sm:text-sm text-[#121E38]">
                    {item.name}
                  </div>
                  <div className="mt-0.5 text-[11px] sm:text-xs text-[#5D6A85] truncate">
                    {item.role}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
};
