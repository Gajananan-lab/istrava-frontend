/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactModal } from './components/ContactModal';
import { ContactSection } from './components/ContactSection';
import { CookieBanner } from './components/CookieBanner';
import { DemoSection } from './components/DemoSection';
import { FaqSection } from './components/FaqSection';
import { FeaturesBento } from './components/FeaturesBento';
import { Footer, ResourceTopic } from './components/Footer';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { ResourceModal } from './components/ResourceModal';
import { TermsConditionsPage } from './components/TermsConditionsPage';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TeamSection } from './components/TeamSection';
import { ISTEXAProductPage } from './components/ISTEXAProductPage';

export default function App() {
  const isProductPage = window.location.pathname.replace(/\/$/, '') === '/product';
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    mode: 'get-started' | 'contact';
    plan?: string;
  }>({
    isOpen: false,
    mode: 'get-started',
  });

  const [resourceTopic, setResourceTopic] = useState<ResourceTopic | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(() =>
    window.location.hash === '#privacy-policy'
  );
  const [showTermsConditions, setShowTermsConditions] = useState(() =>
    window.location.hash === '#terms-and-conditions'
  );

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      const isPrivacy = hash === '#privacy-policy';
      const isTerms = hash === '#terms-and-conditions';
      setShowPrivacyPolicy(isPrivacy);
      setShowTermsConditions(isTerms);

      if (isPrivacy || isTerms) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (hash && hash.startsWith('#')) {
        const targetId = hash.slice(1);
        window.setTimeout(() => {
          const el = document.getElementById(targetId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 60);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const handleQuotaExceeded = () => {
      setMapsQuotaExceeded(true);
    };
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () =>
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const openModal = (mode: 'get-started' | 'contact', plan?: string) => {
    setModalState({ isOpen: true, mode, plan });
  };

  const closeModal = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="min-h-screen bg-[#F8FAFF] text-[#111827] overflow-x-clip">
      {mapsQuotaExceeded && (
        <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Navigation Bar */}
      <Navbar forceSolid={showPrivacyPolicy || showTermsConditions} productPage={isProductPage} />

      <main>
        {isProductPage ? (
          <ISTEXAProductPage />
        ) : showPrivacyPolicy ? (
          <PrivacyPolicyPage
            onBack={() => {
              window.location.hash = '#home';
              setShowPrivacyPolicy(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        ) : showTermsConditions ? (
          <TermsConditionsPage
            onBack={() => {
              window.location.hash = '#home';
              setShowTermsConditions(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        ) : (
          <>
            {/* Hero Section */}
            <Hero />

            {/* About Istrava */}
            <AboutSection />

            {/* How It Works */}
            <HowItWorks />

            {/* Platform Features (Bento Grid) */}
            <FeaturesBento />

            {/* Interactive Demo Section */}
            <DemoSection />

            {/* Pricing (Before Testimonials) */}
            <PricingSection />

            {/* Testimonials / What Teams Can Expect */}
            <TestimonialsSection />

            {/* Leadership & QA Experts Team */}
            <TeamSection />

            {/* Frequently Asked Questions */}
            <FaqSection />

            {/* Contact & Interactive Map Section */}
            <ContactSection />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer
        productPage={isProductPage}
        onOpenResource={(topic) => {
          if (topic === 'privacy') {
            window.location.hash = '#privacy-policy';
            setShowPrivacyPolicy(true);
            setShowTermsConditions(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
          }
          if (topic === 'terms') {
            window.location.hash = '#terms-and-conditions';
            setShowTermsConditions(true);
            setShowPrivacyPolicy(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
          }
          setResourceTopic(topic);
        }}
      />

      {/* Interactive Modals */}
      <ContactModal
        isOpen={modalState.isOpen}
        mode={modalState.mode}
        initialPlan={modalState.plan}
        onClose={closeModal}
      />

      <ResourceModal
        topic={resourceTopic}
        onClose={() => setResourceTopic(null)}
      />

      {/* Global Cookie Consent Banner */}
      <CookieBanner />
    </div>
  );
}
