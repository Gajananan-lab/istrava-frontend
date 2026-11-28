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
  ctaHref: string;
  openInNewTab?: boolean;
  isPopular?: boolean;
  features: PlanFeature[];
}

const PLANS: PlanData[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: '$29',
    period: '/user /mo',
    description: 'Get your testing activities organized with the essential tools your team needs to manage projects, maintain test cases, and keep track of reported defects.',
    ctaText: 'Start with Starter',
    ctaHref: 'https://buy.stripe.com/test_7sY28t64J3qI7I939WcbC00',
    openInNewTab: true,
    features: [
      { text: 'Manage testing projects and test cases', included: true },
      { text: 'Organize test suites and execution records', included: true },
      { text: 'Maintain defect reports and testing logs', included: true },
      { text: 'Access standard email support', included: true },
      { text: 'Configure custom QA automation webhooks', included: true },
      { text: 'Explore advanced cross-project analytics', included: true },
      { text: 'Access dedicated QA consulting', included: true },
      { text: 'Define custom enterprise service agreements', included: true },
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    price: '$79',
    period: '/user /mo',
    description: 'Take your QA operations further with expanded testing management, detailed execution history, and reporting capabilities designed to support growing development teams.',
    ctaText: 'Scale Your QA Operations',
    ctaHref: 'https://buy.stripe.com/test_28EeVf50F3qIfaBcKwcbC01',
    openInNewTab: true,
    isPopular: true,
    features: [
      { text: 'Manage unlimited testing projects and suites', included: true },
      { text: 'Review complete test execution history', included: true },
      { text: 'Track testing activities and execution statuses', included: true },
      { text: 'Organize defect triage and resolution workflows', included: true },
      { text: 'Explore interactive QA reports and performance metrics', included: true },
      { text: 'Get support with team onboarding and training', included: true },
      { text: 'Receive priority email and chat support', included: true },
      { text: 'Access custom-trained QA models', included: true },
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'Custom Pricing',
    description: 'Manage complex testing environments with an approach tailored to your organization\'s structure, security requirements, and operational needs. Get the flexibility to align QA management with your wider business processes.',
    ctaText: 'Discuss Your Requirements',
    ctaHref: '#contact',
    features: [
      { text: 'Configure QA architecture around your workflows', included: true },
      { text: 'Coordinate multiple teams with role-based access controls', included: true },
      { text: 'Gain access to advanced defect analytics and forecasting', included: true },
      { text: 'Work with dedicated QA consultants and architects', included: true },
      { text: 'Receive priority support and tailored service agreements', included: true },
      { text: 'Discuss custom integrations and project requirements', included: true },
      { text: 'Establish enterprise data privacy and compliance controls', included: true },
      { text: 'Arrange flexible billing and invoicing options', included: true },
    ],
  },
];

export const PricingSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="pricing" className="bg-[#F8FAFF] py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="mb-2 text-xs sm:text-sm font-semibold tracking-wider text-[#F5A623] uppercase">
            Pricing Plans
          </div>
          <h2 className="font-display font-medium text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#121E38] leading-[1.12]">
            Flexible Plans Smarter QA Growth
          </h2>
          <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#5D6A85] max-w-2xl mx-auto">
           Choose flexible QA plans that fit your team's needs and support growth.
          </p>
        </div>

        {/* 3 Pricing Cards Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-7 items-stretch w-full max-w-7xl mx-auto">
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

                  {/* CTA Button placed after the features */}
                  <a
                    href={plan.ctaHref}
                    {...(plan.openInNewTab
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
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
