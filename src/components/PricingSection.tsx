import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, Sparkles, X } from 'lucide-react';

interface PlanFeature {
  text: string;
  included: boolean;
}

interface PlanData {
  id: string;
  name: string;
  price: string;
  period?: string;
  description: string;
  ctaText: string;
  isPopular?: boolean;
  features: PlanFeature[];
}

const PLANS: PlanData[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: '$29',
    period: '/user /mo',
    description: 'A solid starting point for agile teams looking to organize test cases & QA runs.',
    ctaText: 'Start with Starter',
    features: [
      { text: 'Testing project & test case management', included: true },
      { text: 'Structured test suites & runs', included: true },
      { text: 'Core defect tracking & logs', included: true },
      { text: 'Standard email support', included: true },
      { text: 'Custom QA automation webhooks', included: false },
      { text: 'Advanced cross-project analytics', included: false },
      { text: 'Dedicated QA consultant', included: false },
      { text: 'Custom enterprise SLA', included: false },
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    price: '$79',
    period: '/user /mo',
    description: 'Designed for scaling teams ready to streamline releases with full QA visibility.',
    ctaText: 'Scale my QA',
    isPopular: true,
    features: [
      { text: 'Unlimited testing projects & suites', included: true },
      { text: 'Full execution history & real-time tracking', included: true },
      { text: 'Advanced defect triage & resolutions', included: true },
      { text: 'Interactive QA reporting & metrics', included: true },
      { text: 'Team onboarding & training session', included: true },
      { text: 'Priority email & chat support', included: true },
      { text: 'Custom-trained QA models', included: false },
      { text: 'Dedicated QA account manager', included: false },
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'Custom',
    description: 'For complex multi-team systems, enterprise workflows and long-term QA governance.',
    ctaText: 'Personal consultation',
    features: [
      { text: 'Custom QA architecture & workspace design', included: true },
      { text: 'Multi-team organization & RBAC guards', included: true },
      { text: 'Advanced defect forecasting & analytics', included: true },
      { text: 'Dedicated QA consultant & architect', included: true },
      { text: 'Priority 24/7 support & tailored SLA', included: true },
      { text: 'Flexible scope of work & custom integrations', included: true },
      { text: 'Enterprise compliance & data privacy controls', included: true },
      { text: 'Custom billing & invoicing terms', included: true },
    ],
  },
];

export const PricingSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="pricing" className="bg-[#F8FAFF] py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="mb-2 text-xs sm:text-sm font-semibold tracking-wider text-[#F5A623] uppercase">
            Pricing Plans
          </div>
          <h2 className="font-display font-medium text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#121E38] leading-[1.12]">
            Simple Plans. Flexible Growth.
          </h2>
          <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#5D6A85] max-w-2xl mx-auto">
            Choose the right tier to organize your testing lifecycle and scale release confidence.
          </p>
        </div>

        {/* 3 Pricing Cards Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8 items-stretch max-w-6xl mx-auto">
          {PLANS.map((plan, index) => {
            const isHighlighted = Boolean(plan.isPopular);
            const isEnterprise = plan.id === 'enterprise';

            return (
              <motion.div
                key={plan.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`relative flex flex-col justify-between rounded-[2rem] bg-white transition-all duration-300 ${
                  isHighlighted
                    ? 'border-2 border-[#233876] shadow-[0_20px_50px_rgb(35,56,118,0.12)] -translate-y-1 lg:-translate-y-2'
                    : 'border border-[#E5E7EB] shadow-[0_10px_30px_rgb(0,0,0,0.03)] hover:border-[#233876]/40 hover:shadow-[0_16px_36px_rgb(0,0,0,0.06)]'
                }`}
              >
                {/* Most Recommended Top Banner Header for Center Card */}
                {isHighlighted && (
                  <div className="rounded-t-[1.85rem] bg-[#233876] py-2.5 px-4 text-center flex items-center justify-center gap-1.5 text-xs font-semibold text-white tracking-wide">
                    <span>Most Recommended</span>
                  </div>
                )}

                <div className={`p-7 sm:p-9 flex flex-col flex-1 ${!isHighlighted ? 'pt-8' : ''}`}>
                  {/* Plan Name */}
                  <div className="text-xs sm:text-sm font-semibold text-[#5D6A85] tracking-wide">
                    {plan.name}
                  </div>

                  {/* Price */}
                  <div className="mt-3 flex items-baseline gap-1.5">
                    <span className="font-display font-medium text-4xl sm:text-5xl text-[#121E38] tracking-tight">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className="text-xs sm:text-sm font-normal text-[#5D6A85]">
                        {plan.period}
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#5D6A85] min-h-[40px]">
                    {plan.description}
                  </p>

                  {/* Features List */}
                  <ul className="mt-8 space-y-3.5 flex-1">
                    {plan.features.map((feat) => (
                      <li
                        key={feat.text}
                        className={`flex items-start gap-2.5 text-xs sm:text-[13px] leading-snug ${
                          feat.included ? 'text-[#121E38]' : 'text-[#94A3B8]'
                        }`}
                      >
                        {feat.included ? (
                          <Check className="h-4 w-4 shrink-0 text-[#233876] mt-0.5 stroke-[2.5]" />
                        ) : (
                          <X className="h-4 w-4 shrink-0 text-[#CBD5E1] mt-0.5 stroke-[2]" />
                        )}
                        <span>{feat.text}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button placed after the features - scrolls to contact section */}
                  <a
                    href="#contact"
                    className="mt-8 w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer shadow-xs bg-[#233876] text-white hover:bg-[#192750]"
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
