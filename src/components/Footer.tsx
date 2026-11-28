import React from 'react';
import { IstravaLogo } from './IstravaLogo';

export type ResourceTopic = 'privacy' | 'terms' | 'documentation';

interface FooterProps {
  onOpenResource: (topic: ResourceTopic) => void;
}

const FOOTER_NAV = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Features', href: '#features' },
  { label: 'Demo', href: '#demo' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

export const Footer: React.FC<FooterProps> = ({ onOpenResource }) => {
  return (
    <footer className="bg-white text-[#121E38] border-t border-[#E5E7EB]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        
        {/* Main Compact Row: Brand + Navigation + Social Links */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 pb-8 border-b border-[#E5E7EB]">
          
          {/* Brand Info */}
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <a
              href="#home"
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
              href="https://facebook.com"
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
              href="https://youtube.com"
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
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (formerly Twitter)"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F8FAFF] border border-[#E5E7EB] text-[#5D6A85] transition-all duration-150 hover:bg-[#233876] hover:text-white hover:border-[#233876] hover:-translate-y-0.5"
            >
              <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            {/* Medium */}
            <a
              href="https://medium.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Medium"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F8FAFF] border border-[#E5E7EB] text-[#5D6A85] transition-all duration-150 hover:bg-[#233876] hover:text-white hover:border-[#233876] hover:-translate-y-0.5"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
              </svg>
            </a>

            {/* F6S */}
            <a
              href="https://www.f6s.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="F6S"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F8FAFF] border border-[#E5E7EB] text-[#5D6A85] font-display font-bold text-xs transition-all duration-150 hover:bg-[#233876] hover:text-white hover:border-[#233876] hover:-translate-y-0.5"
            >
              F6S
            </a>

            {/* Crunchbase */}
            <a
              href="https://www.crunchbase.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Crunchbase"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F8FAFF] border border-[#E5E7EB] text-[#5D6A85] font-display font-black text-xs transition-all duration-150 hover:bg-[#233876] hover:text-white hover:border-[#233876] hover:-translate-y-0.5"
            >
              cb
            </a>
          </div>

        </div>

        {/* Compact Navigation Links Row */}
        <div className="flex flex-wrap items-center justify-center lg:justify-between gap-y-3 gap-x-6 py-6 text-xs sm:text-sm text-[#5D6A85]">
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {FOOTER_NAV.map((link) => (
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
