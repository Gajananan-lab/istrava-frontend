import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown, Mail } from 'lucide-react';
import { FAQ_ITEMS } from '../data/landingData';

export const FaqSection: React.FC = () => {
  // First question opened by default (index 0)
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReducedMotion = useReducedMotion();

  const toggleIndex = (idx: number) => {
    setOpenIndex((current) => (current === idx ? null : idx));
  };

  return (
    <section id="faq" className="bg-[#F8FAFF] py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Two-column layout matching reference */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: Heading + "Still have a question?" Card */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-8 sm:space-y-10">
            <div>
              {/* Badge */}
              <div className="mb-3 text-xs sm:text-sm font-semibold tracking-wider text-[#F5A623] uppercase">
                FAQ
              </div>

              {/* Title */}
              <h2 className="font-display font-medium text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#121E38] leading-[1.12]">
                Frequently asked questions
              </h2>
              <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#5D6A85] max-w-lg">
                Find clear answers about Istrava's testing capabilities, workflow integrations, and enterprise rollout options.
              </p>
            </div>

            {/* "Still have a question?" Card matching reference design */}
            <div className="rounded-3xl bg-white p-7 sm:p-8 border border-[#E5E7EB] shadow-[0_10px_30px_rgb(0,0,0,0.03)]">
              <h3 className="font-display font-medium text-xl sm:text-2xl text-[#121E38] tracking-tight">
                Still have a questions?
              </h3>
              <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#5D6A85]">
                Can’t find the answer to your question? Send us an email and we’ll get back to you as soon as possible!
              </p>
              
              <a
                href="#contact"
                className="mt-6 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#233876] text-white text-xs sm:text-sm font-semibold transition-all duration-200 hover:bg-[#192750] shadow-xs cursor-pointer"
              >
                <Mail className="h-4 w-4" />
                <span>Send email</span>
              </a>
            </div>
          </div>

          {/* Right Column: FAQ Accordion Cards with Top-Right Chevron Badges */}
          <div className="lg:col-span-7 space-y-4">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-button-${idx}`;

              return (
                <div
                  key={item.question}
                  className={`overflow-hidden rounded-2xl sm:rounded-3xl bg-white border transition-all duration-200 ${
                    isOpen
                      ? 'border-[#233876]/40 shadow-[0_10px_28px_rgb(35,56,118,0.06)]'
                      : 'border-[#E5E7EB] hover:border-[#233876]/25 shadow-2xs'
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleIndex(idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 sm:p-6 text-left focus-visible:outline-2 focus-visible:outline-[#233876]"
                    >
                      <span className="font-display font-medium text-base sm:text-lg text-[#121E38] leading-snug">
                        {item.question}
                      </span>

                      {/* Small Square Chevron Badge matching reference image */}
                      <span
                        className={`flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg transition-all duration-200 ${
                          isOpen
                            ? 'bg-[#F8FAFF] text-[#233876]'
                            : 'bg-[#F8FAFF] text-[#5D6A85]'
                        }`}
                      >
                        <ChevronDown
                          className={`h-4.5 w-4.5 sm:h-5 sm:w-5 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#233876]' : 'rotate-0'
                          }`}
                        />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, height: 0 }
                        }
                        animate={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 1, height: 'auto' }
                        }
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, height: 0 }
                        }
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-sm leading-relaxed text-[#5D6A85] border-t border-[#F1F5F9] pt-3.5">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
