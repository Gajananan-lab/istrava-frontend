import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme?: 'light' | 'dark' | 'auto';
          callback?: (token: string) => void;
          'expired-callback'?: () => void;
          'error-callback'?: () => void;
        }
      ) => string;
      remove: (widgetId: string) => void;
    };
  }
}

const TURNSTILE_SITE_KEY = '0x4AAAAAAGW7adXd2D0orJz-';

export const ContactSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  // Active office location for the map iframe: default to 'USA'
  const [activeLocation, setActiveLocation] = useState<'SL' | 'USA'>('USA');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (submitted) return;

    let cancelled = false;
    let pollTimer: number | undefined;

    const renderWidget = () => {
      if (cancelled || !turnstileContainerRef.current || !window.turnstile) return;
      if (turnstileWidgetIdRef.current) return;

      turnstileWidgetIdRef.current = window.turnstile.render(
        turnstileContainerRef.current,
        {
          sitekey: TURNSTILE_SITE_KEY,
          theme: 'light',
          callback: (token: string) => {
            setTurnstileToken(token);
            setError((prev) =>
              prev === 'Please complete the Cloudflare verification.' ? '' : prev
            );
          },
          'expired-callback': () => setTurnstileToken(null),
          'error-callback': () => setTurnstileToken(null),
        }
      );
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      pollTimer = window.setInterval(() => {
        if (window.turnstile) {
          window.clearInterval(pollTimer);
          renderWidget();
        }
      }, 200);
    }

    return () => {
      cancelled = true;
      if (pollTimer) window.clearInterval(pollTimer);
      if (turnstileWidgetIdRef.current && window.turnstile) {
        window.turnstile.remove(turnstileWidgetIdRef.current);
        turnstileWidgetIdRef.current = null;
      }
    };
  }, [submitted]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!turnstileToken) {
      setError('Please complete the Cloudflare verification.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      const response = await fetch('https://formspree.io/f/meagwglq', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          service,
          address: address.trim(),
          'cf-turnstile-response': turnstileToken,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        const message =
          data?.errors?.[0]?.message ||
          'Something went wrong while sending your message. Please try again.';
        setError(message);
        return;
      }

      setSubmitted(true);
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Pre-configured URLs for Sri Lanka and USA
  const SL_MAP_URL = 'https://maps.google.com/maps?q=6.8778,79.8660&z=16&hl=en&output=embed';
  const USA_MAP_URL = 'https://maps.google.com/maps?q=31.3090,-85.4925&z=14&hl=en&output=embed';

  return (
    <section id="contact" className="bg-[#F8FAFF] py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="mb-2 text-xs sm:text-sm font-semibold tracking-wider text-[#F5A623] uppercase">
            Let's Connect Beyond Testing
          </div>
          <h2 className="font-display font-medium text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#121E38] leading-[1.12]">
            Let's Talk About Better Software Quality
          </h2>
          <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#5D6A85] max-w-2xl mx-auto">
            Have questions about managing your QA operations, exploring Istrava's capabilities, or finding the right solution for your team? We're here to understand your requirements, discuss your goals, and help you explore how Istrava can support your software testing workflows.
          </p>
        </div>

        {/* 3 Dedicated Contact Information Cards: USA Office, SL Office, Email Address */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-12 lg:mb-16 items-stretch">
          
          {/* Card 1: USA Office */}
          <div className="flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-white border border-[#E5E7EB] shadow-[0_8px_24px_rgb(0,0,0,0.03)] transition-all hover:-translate-y-0.5">
            <div>
              <div className="flex items-center gap-3.5 mb-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#233876] text-white shadow-md">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display font-semibold text-base sm:text-lg text-[#121E38]">
                    USA Office
                  </div>
                  <span className="text-[11px] font-semibold text-[#F5A623] uppercase tracking-wider">
                     Istrava LLC
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 text-xs sm:text-[13.5px] leading-relaxed text-[#5D6A85]">
                <p>
                  157 Private 1539 Rd, Midland City,<br />
                  AL 36350, United States
                </p>
                <div className="pt-2 border-t border-[#F1F5F9] flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-[#233876] shrink-0" />
                  <a href="tel:+13349840315" className="font-medium text-[#121E38] hover:text-[#233876] transition-colors">
                    +1 (334) 984-0315
                  </a>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setActiveLocation('USA')}
              className={`mt-4 w-full py-2 px-3 rounded-xl text-xs font-semibold cursor-pointer transition-colors border text-center ${
                activeLocation === 'USA'
                  ? 'bg-[#233876] text-white border-[#233876]'
                  : 'bg-white text-[#233876] border-[#E5E7EB] hover:border-[#233876]'
              }`}
            >
              {activeLocation === 'USA' ? '✓ Showing on Map' : 'View on Map'}
            </button>
          </div>

          {/* Card 2: Sri Lanka Office */}
          <div className="flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-white border border-[#E5E7EB] shadow-[0_8px_24px_rgb(0,0,0,0.03)] transition-all hover:-translate-y-0.5">
            <div>
              <div className="flex items-center gap-3.5 mb-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#233876] text-white shadow-md">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display font-semibold text-base sm:text-lg text-[#121E38]">
                    Sri Lanka Office
                  </div>
                  <span className="text-[11px] font-semibold text-[#F5A623] uppercase tracking-wider">
                     Istrava PVT LTD
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 text-xs sm:text-[13.5px] leading-relaxed text-[#5D6A85]">
                <p>
                  291 Havelock Road, 06<br />
                  Colombo, Sri Lanka
                </p>
                <div className="pt-2 border-t border-[#F1F5F9] flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-[#233876] shrink-0" />
                  <a href="tel:+94771324319" className="font-medium text-[#121E38] hover:text-[#233876] transition-colors">
                    +94 77 132 4319
                  </a>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setActiveLocation('SL')}
              className={`mt-4 w-full py-2 px-3 rounded-xl text-xs font-semibold cursor-pointer transition-colors border text-center ${
                activeLocation === 'SL'
                  ? 'bg-[#233876] text-white border-[#233876]'
                  : 'bg-white text-[#233876] border-[#E5E7EB] hover:border-[#233876]'
              }`}
            >
              {activeLocation === 'SL' ? '✓ Showing on Map' : 'View on Map'}
            </button>
          </div>

          {/* Card 3: Email Address */}
          <div className="flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-white border border-[#E5E7EB] shadow-[0_8px_24px_rgb(0,0,0,0.03)] transition-all hover:-translate-y-0.5">
            <div>
              <div className="flex items-center gap-3.5 mb-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#233876] text-white shadow-md">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display font-semibold text-base sm:text-lg text-[#121E38]">
                    Email Address
                  </div>
                  <span className="text-[11px] font-semibold text-[#F5A623] uppercase tracking-wider">
                    Online Support
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-xs sm:text-[13.5px] leading-relaxed text-[#5D6A85]">
                <p>
                  <strong className="text-[#121E38] font-medium block">Email:</strong>
                  <a href="mailto:info@istrava.net" className="hover:text-[#233876] transition-colors font-medium text-[#233876]">
                    info@istrava.net
                  </a>
                </p>
                <p className="text-xs text-[#5D6A85]">
                  Our advisors are available 24/7 for consultation bookings and enterprise inquiries.
                </p>
              </div>
            </div>

            <a
              href="mailto:info@istrava.net"
              className="mt-4 w-full py-2 px-3 rounded-xl text-xs font-semibold text-center bg-[#F8FAFF] text-[#233876] border border-[#E5E7EB] hover:border-[#233876] transition-colors"
            >
              Send an Email
            </a>
          </div>

        </div>

        {/* Side-by-Side Composition: Google Map on Left, Contact Form on Right overlapping over the map */}
        <div className="relative mx-auto w-full">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-center">
            
            {/* Left Side: Google Map Container with pre-warmed iframes for 0-latency instant switching */}
            <div className="lg:col-span-7 relative h-[420px] sm:h-[480px] lg:h-[560px] w-full rounded-3xl overflow-hidden border border-[#E5E7EB] shadow-[0_12px_40px_rgb(0,0,0,0.05)] bg-[#F8FAFF]">
              {/* Sri Lanka Map Iframe */}
              <iframe
                title="Google Map - Sri Lanka Office"
                src={SL_MAP_URL}
                className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-300 ${
                  activeLocation === 'SL' ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
                }`}
                loading="eager"
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* USA Map Iframe */}
              <iframe
                title="Google Map - USA Office"
                src={USA_MAP_URL}
                className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-300 ${
                  activeLocation === 'USA' ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
                }`}
                loading="eager"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Right Side: Overlapping Contact Form (overlaps over the left map with negative margin on lg screens) */}
            <div className="lg:col-span-5 lg:-ml-16 z-20 mt-6 lg:mt-0">
              <div className="rounded-3xl bg-white/95 backdrop-blur-md p-6 sm:p-8 border border-[#E5E7EB] shadow-[0_20px_50px_rgb(18,30,56,0.14)]">
                {submitted ? (
                  <div className="py-8 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF6E7] text-[#F5A623]">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h3 className="mt-5 font-display font-medium text-2xl text-[#121E38]">
                      Appointment Received
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5D6A85]">
                      Thank you, <span className="font-semibold text-[#121E38]">{name}</span>. We will follow up via <span className="font-semibold text-[#121E38]">{email}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setPhone('');
                        setAddress('');
                      }}
                      className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-xl bg-[#233876] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#192750]"
                    >
                      Book Another
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <div className="space-y-4">
                      {/* Name */}
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-semibold text-[#121E38] mb-1">
                          Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your full name"
                          className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#121E38] placeholder:text-[#94A3B8] focus:border-[#233876] focus:outline-none transition-colors"
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-semibold text-[#121E38] mb-1">
                          Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#121E38] placeholder:text-[#94A3B8] focus:border-[#233876] focus:outline-none transition-colors"
                        />
                      </div>

                      {/* Phone & Service Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#121E38] mb-1">
                            Phone
                          </label>
                          <input
                            id="contact-phone"
                            type="text"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+1 / +94..."
                            className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#121E38] placeholder:text-[#94A3B8] focus:border-[#233876] focus:outline-none transition-colors"
                          />
                        </div>

                        <div>
                          <label htmlFor="contact-service" className="block text-xs font-semibold text-[#121E38] mb-1">
                            Service
                          </label>
                          <select
                            id="contact-service"
                            value={service}
                            onChange={(e) => setService(e.target.value)}
                            className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3 py-2.5 text-xs sm:text-sm text-[#121E38] focus:border-[#233876] focus:outline-none transition-colors"
                          >
                            <option value="">Choose Service</option>
                            <option value="QA Test Suite Setup">QA Test Suite Setup</option>
                            <option value="Execution & Defect Tracking">Execution & Defect Tracking</option>
                            <option value="Enterprise Consultation">Enterprise Consultation</option>
                          </select>
                        </div>
                      </div>

                      {/* Full Address */}
                      <div>
                        <label htmlFor="contact-address" className="block text-xs font-semibold text-[#121E38] mb-1">
                          Full Address
                        </label>
                        <textarea
                          id="contact-address"
                          rows={2}
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="Your company or team location"
                          className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#121E38] placeholder:text-[#94A3B8] focus:border-[#233876] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    {/* Cloudflare Turnstile Verification */}
                    <div className="mt-4 flex justify-center">
                      <div ref={turnstileContainerRef} />
                    </div>

                    {error && (
                      <p role="alert" className="mt-2 text-xs font-medium text-[#F5A623]">
                        {error}
                      </p>
                    )}

                    {/* Centered Yellow CTA Button */}
                    <div className="mt-6 flex justify-center">
                      <button
                        type="submit"
                        disabled={isSubmitting || !turnstileToken}
                        className="w-full sm:w-auto px-8 py-3 rounded-xl bg-[#F5A623] text-[#121E38] font-display font-semibold text-xs sm:text-sm transition-all duration-200 hover:bg-[#e59716] shadow-sm cursor-pointer text-center disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? 'Sending...' : 'Book An Appointment'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
