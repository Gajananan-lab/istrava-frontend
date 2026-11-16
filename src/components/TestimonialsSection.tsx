import React, { useRef, useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { HeartHandshake, ChevronLeft, ChevronRight } from 'lucide-react';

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
    name: 'Sarah Jenkins',
    role: 'QA Team Lead · FinTech Solutions',
    category: 'Happy Client',
    quote: 'Istrava consolidated our scattered test suites into one clean workspace. Our sprint coverage reviews now take minutes instead of hours.',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '2',
    name: 'David Martinez',
    role: 'Engineering Director · CloudScale',
    category: 'Happy Client',
    quote: 'The live defect tracking and run verification gave us complete confidence before every production deployment. It transformed our release cycles.',
    avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '3',
    name: 'Alexandre Roy',
    role: 'Head of Product · DevPulse',
    category: 'Happy Client Voice',
    quote: 'Structured test cases, transparent run results, and zero spreadsheet clutter. Istrava delivers the exact quality oversight modern teams need.',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '4',
    name: 'Elena Rostova',
    role: 'Lead QA Architect · HealthStack',
    category: 'Happy Client',
    quote: 'Onboarding new testers used to take weeks. With Istrava’s intuitive test suite layout, new engineers are writing and executing cases on day one.',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '5',
    name: 'Marcus Vance',
    role: 'VP of Engineering · SaaSFlow',
    category: 'Happy Client',
    quote: 'Our defect escaped-to-production rate dropped by 42% in the first quarter of using Istrava. The real-time run visibility is unparalleled.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '6',
    name: 'Priya Patel',
    role: 'Senior Automation Engineer · NextGen Commerce',
    category: 'Happy Client Voice',
    quote: 'Connecting manual exploratory test passes with automated pipeline verification in one unified platform saved us countless hours every sprint.',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
  },
];

export const TestimonialsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);

  const checkScrollState = () => {
    if (!carouselRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);

    const pageIndex = Math.round(scrollLeft / clientWidth);
    setCurrentPage(pageIndex);
  };

  useEffect(() => {
    checkScrollState();
    const el = carouselRef.current;
    if (el) {
      el.addEventListener('scroll', checkScrollState, { passive: true });
      window.addEventListener('resize', checkScrollState);
      return () => {
        el.removeEventListener('scroll', checkScrollState);
        window.removeEventListener('resize', checkScrollState);
      };
    }
  }, []);

  const scrollByDirection = (direction: 'left' | 'right') => {
    if (!carouselRef.current) return;
    const clientWidth = carouselRef.current.clientWidth;
    carouselRef.current.scrollBy({
      left: direction === 'left' ? -clientWidth : clientWidth,
      behavior: 'smooth',
    });
  };

  const scrollToIndex = (pageIdx: number) => {
    if (!carouselRef.current) return;
    const clientWidth = carouselRef.current.clientWidth;
    carouselRef.current.scrollTo({
      left: pageIdx * clientWidth,
      behavior: 'smooth',
    });
  };

  return (
    <section id="testimonials" className="bg-[#F8FAFF] py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Top Header with Navigation Arrows */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl">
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

          {/* Carousel Next/Prev Controls */}
          <div className="flex items-center gap-3 shrink-0 self-start sm:self-end">
            <button
              type="button"
              onClick={() => scrollByDirection('left')}
              disabled={!canScrollLeft}
              aria-label="Previous testimonials"
              className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-200 cursor-pointer ${
                canScrollLeft
                  ? 'border-[#233876] bg-white text-[#233876] shadow-sm hover:bg-[#233876] hover:text-white'
                  : 'border-[#E5E7EB] bg-white/50 text-[#CBD5E1] cursor-not-allowed'
              }`}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByDirection('right')}
              disabled={!canScrollRight}
              aria-label="Next testimonials"
              className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-200 cursor-pointer ${
                canScrollRight
                  ? 'border-[#233876] bg-white text-[#233876] shadow-sm hover:bg-[#233876] hover:text-white'
                  : 'border-[#E5E7EB] bg-white/50 text-[#CBD5E1] cursor-not-allowed'
              }`}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Carousel Viewport: 3 by 3 (lg/xl), 2 by 2 (md), 1 by 1 (sm) with internal badge padding to prevent top cutoff */}
        <div className="relative">
          <div
            ref={carouselRef}
            className="flex gap-5 md:gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pt-2 pb-5 px-1 no-scrollbar"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {TESTIMONIALS.map((item, idx) => {
              return (
                <motion.article
                  key={item.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative flex-none snap-start flex flex-col justify-between rounded-2xl sm:rounded-3xl bg-white p-4 sm:p-5 shadow-[0_8px_24px_rgb(0,0,0,0.03)] border border-[#E5E7EB] transition-all duration-300 hover:shadow-[0_16px_32px_rgb(35,56,118,0.08)] hover:-translate-y-1 group w-full md:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-3rem)/3)]"
                >
                  <div>
                    {/* Top Header Row inside the card: Floating badge sits cleanly inside top-left with zero overflow risk */}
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

        {/* Carousel Pagination Dots */}
        <div className="flex items-center justify-center gap-2 mt-4">
          {[0, 1].map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => scrollToIndex(page)}
              aria-label={`Go to page ${page + 1}`}
              className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                currentPage === page
                  ? 'w-8 bg-[#233876]'
                  : 'w-2.5 bg-[#CBD5E1] hover:bg-[#94A3B8]'
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
