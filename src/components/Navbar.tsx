import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { IstravaLogo } from './IstravaLogo';

interface NavbarProps {
  forceSolid?: boolean;
  productPage?: boolean;
}

const HEADER_NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ forceSolid = false, productPage = false }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>(productPage ? 'product-overview' : 'home');
  const showSolidHeader = productPage || forceSolid || isScrolled;
  const navItems = productPage
    ? [
        { label: 'Overview', href: '#product-overview' },
        { label: 'How it works', href: '#product-workflow' },
        { label: 'Roadmap', href: '#product-roadmap' },
        { label: 'Technology', href: '#product-technology' },
      ]
    : HEADER_NAV_ITEMS;

  useEffect(() => {
    const handleScroll = () => {
      // Scrolled state triggers solid navbar background
      setIsScrolled(window.scrollY > 20);

      // Section bounds detection: only mark a link active if the user is actually inside that section's boundary
      const sections = productPage
        ? [
            { id: 'product-overview', navId: 'product-overview' },
            { id: 'product-workflow', navId: 'product-workflow' },
            { id: 'product-roadmap', navId: 'product-roadmap' },
            { id: 'product-technology', navId: 'product-technology' },
          ]
        : [
            { id: 'home', navId: 'home' },
            { id: 'about', navId: 'about' },
            { id: 'features', navId: 'features' },
            { id: 'pricing', navId: 'pricing' },
            { id: 'contact', navId: 'contact' },
          ];

      const headerOffset = 100;
      const currentScroll = window.scrollY + headerOffset;

      // Special check: if near the very bottom of page, activate contact
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60
      ) {
        setActiveSection(productPage ? 'product-technology' : 'contact');
        return;
      }

      // Check each section's exact vertical bounds
      let matchedSection = '';
      for (const { id, navId } of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (currentScroll >= top && currentScroll < top + height) {
            matchedSection = navId;
            break;
          }
        }
      }

      setActiveSection(matchedSection);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [productPage]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        showSolidHeader
          ? 'border-b border-[#E5E7EB] bg-white/95 backdrop-blur-md shadow-sm py-1 sm:py-1.5'
          : 'bg-transparent border-b border-transparent py-2 sm:py-2.5'
      }`}
    >
      <div className="mx-auto flex h-13 sm:h-14 lg:h-15 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Left: Brand / Logo */}
        <a
          href={productPage ? '/' : '#home'}
          className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#233876] transition-transform duration-150 hover:opacity-90"
          aria-label="Istrava home"
        >
          <IstravaLogo inverted={false} />
        </a>

        {/* Right: Navigation Links + CTA Button */}
        <div className="hidden items-center gap-6 lg:flex xl:gap-8">
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-6 xl:gap-8"
          >
            {navItems.map((item) => {
              const targetId = item.href.replace('#', '');
              const isActive = activeSection === targetId;

              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`group relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                    isActive
                      ? showSolidHeader
                        ? 'text-[#F5A623] font-semibold'
                        : 'text-[#F5A623] font-semibold'
                      : showSolidHeader
                      ? 'text-[#5D6A85] hover:text-[#121E38]'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  
                  {/* Active & Hover Underline Accent */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-1 h-0.5 origin-left transition-transform duration-200 ${
                      isActive
                        ? 'scale-x-100 bg-[#F5A623]'
                        : showSolidHeader
                        ? 'scale-x-0 bg-[#F5A623] group-hover:scale-x-100'
                        : 'scale-x-0 bg-white group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <a
            href="/product"
            onClick={handleLinkClick}
            className={`cursor-pointer rounded-full px-5 py-2 text-sm font-bold transition-all duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 whitespace-nowrap shrink-0 ${
              showSolidHeader
                ? 'bg-[#233876] text-white hover:bg-[#1A2B5E] focus-visible:outline-[#233876]'
                : 'bg-[#F5A623] text-[#121E38] hover:bg-[#E59716] focus-visible:outline-[#F5A623]'
            }`}
          >
            ISTEXA
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-9 w-9 sm:h-10 sm:w-10 cursor-pointer items-center justify-center rounded-xl border border-[#E5E7EB] bg-white text-[#111827] shadow-xs transition-colors hover:bg-[#F8FAFF] focus-visible:outline-2 focus-visible:outline-[#233876] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-b border-[#E5E7EB] bg-white px-4 py-5 shadow-lg lg:hidden"
        >
          <nav className="flex flex-col space-y-3">
            {navItems.map((item) => {
              const targetId = item.href.replace('#', '');
              const isActive = activeSection === targetId;

              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F8FAFF] text-[#233876] font-semibold'
                      : 'text-[#64748B] hover:bg-[#F8FAFF] hover:text-[#111827]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#233876]" />
                  )}
                </a>
              );
            })}
            <div className="pt-2">
              <a
                href="/product"
                onClick={handleLinkClick}
                className="block w-full rounded-xl bg-[#233876] py-2.5 text-center text-sm font-bold text-white shadow-xs"
              >
                ISTEXA
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
