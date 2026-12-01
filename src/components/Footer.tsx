import React from 'react';
import { IstravaLogo } from './IstravaLogo';

export type ResourceTopic = 'privacy' | 'terms' | 'documentation';

interface FooterProps {
  onOpenResource: (topic: ResourceTopic) => void;
  productPage?: boolean;
}

const HOME_FOOTER_NAV = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'Demo', href: '#demo' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

const PRODUCT_FOOTER_NAV = [
  { label: 'Overview', href: '#product-overview' },
  { label: 'How it works', href: '#product-workflow' },
  { label: 'Roadmap', href: '#product-roadmap' },
  { label: 'Technology', href: '#product-technology' },
];

export const Footer: React.FC<FooterProps> = ({ onOpenResource, productPage = false }) => {
  const footerNav = productPage ? PRODUCT_FOOTER_NAV : HOME_FOOTER_NAV;
  return (
    <footer className="bg-white text-[#121E38] border-t border-[#E5E7EB]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        
        {/* Main Compact Row: Brand + Navigation + Social Links */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 pb-8 border-b border-[#E5E7EB]">
          
          {/* Brand Info */}
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <a
              href={productPage ? '/' : '#home'}
              className="inline-block transition-opacity hover:opacity-90"
              aria-label="Istrava home"
            >
              <IstravaLogo inverted={false} className="h-10 sm:h-12 md:h-14 max-w-[210px] sm:max-w-[250px]" />
            </a>
            <span className="hidden sm:inline-block h-4 w-px bg-[#E5E7EB]" />
            <p className="text-xs sm:text-[13px] text-[#5D6A85] max-w-sm">
              Quality Assurance &amp; Software Testing Management Platform
            </p>
          </div>

          {/* Compact Social Media Links */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {/* Facebook */}
            <a
              href="https://www.facebook.com/IstravaAI/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F8FAFF] border border-[#E5E7EB] text-[#5D6A85] transition-all duration-150 hover:bg-[#233876] hover:text-white hover:border-[#233876] hover:-translate-y-0.5"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
              </svg>
            </a>

            {/* YouTube */}
            <a
              href="https://www.youtube.com/@Istrava-AI"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F8FAFF] border border-[#E5E7EB] text-[#5D6A85] transition-all duration-150 hover:bg-[#233876] hover:text-white hover:border-[#233876] hover:-translate-y-0.5"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>

            {/* X / Twitter */}
            <a
              href="https://x.com/IstravaAI"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (formerly Twitter)"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F8FAFF] border border-[#E5E7EB] text-[#5D6A85] transition-all duration-150 hover:bg-[#233876] hover:text-white hover:border-[#233876] hover:-translate-y-0.5"
            >
              <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            {/* Pinterest */}
            <a
              href="https://www.pinterest.com/IstravaAI/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pinterest"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F8FAFF] border border-[#E5E7EB] text-[#5D6A85] transition-all duration-150 hover:bg-[#233876] hover:text-white hover:border-[#233876] hover:-translate-y-0.5"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F8FAFF] border border-[#E5E7EB] text-[#5D6A85] transition-all duration-150 hover:bg-[#233876] hover:text-white hover:border-[#233876] hover:-translate-y-0.5"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>

            {/* F6S */}
            <a
              href="https://www.f6s.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="F6S"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F8FAFF] border border-[#E5E7EB] text-[#5D6A85] transition-all duration-150 hover:bg-[#233876] hover:text-white hover:border-[#233876] hover:-translate-y-0.5"
            >
              <svg className="h-4.5 w-4.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M2.5 4h5v2.4H4.9v3.2h2.3V12H4.9v8H2.5V4zm6.8 0h5.4v2.4h-3v3.3h2.2c.6 0 1.1.5 1.1 1.1v8.1c0 .6-.5 1.1-1.1 1.1H10.4c-.6 0-1.1-.5-1.1-1.1V4zm2.4 8.1v5.5h.9v-5.5h-.9zm4.8-8.1h4.9v2.4h-2.5v3.3h1.4c.6 0 1.1.5 1.1 1.1v8.1c0 .6-.5 1.1-1.1 1.1h-4.9v-2.4h2.5v-5.5h-1.4c-.6 0-1.1-.5-1.1-1.1V4z" />
              </svg>
            </a>

            {/* Crunchbase */}
            <a
              href="https://www.crunchbase.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Crunchbase"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F8FAFF] border border-[#E5E7EB] text-[#5D6A85] transition-all duration-150 hover:bg-[#233876] hover:text-white hover:border-[#233876] hover:-translate-y-0.5"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <defs>
                  <mask id="cb-cutout">
                    <rect width="24" height="24" rx="4.5" fill="white" />
                    <text
                      x="12"
                      y="16.5"
                      textAnchor="middle"
                      fill="black"
                      fontFamily="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
                      fontWeight="900"
                      fontSize="13.5"
                      letterSpacing="-0.5"
                    >
                      cb
                    </text>
                  </mask>
                </defs>
                <rect width="24" height="24" rx="4.5" mask="url(#cb-cutout)" />
              </svg>
            </a>
          </div>

        </div>

        {/* Compact Navigation Links Row */}
        <div className="flex flex-wrap items-center justify-center lg:justify-between gap-y-3 gap-x-6 py-6 text-xs sm:text-sm text-[#5D6A85]">
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {footerNav.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-[#233876] font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4 text-xs text-[#5D6A85]">
            <button
              type="button"
              onClick={() => onOpenResource('privacy')}
              className="cursor-pointer hover:text-[#233876] transition-colors"
            >
              Privacy Policy
            </button>
            <span>|</span>
            <button
              type="button"
              onClick={() => onOpenResource('terms')}
              className="cursor-pointer hover:text-[#233876] transition-colors"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>

      </div>

      {/* Full-Width Copyright Strip with Dedicated Dark Background & Centered Content */}
      <div className="w-full bg-[#0E162E] py-4 border-t border-white/10 text-center">
        <p className="text-xs sm:text-[13px] text-white/60 font-sans tracking-wide">
          &copy; 2026 Istrava.net. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
