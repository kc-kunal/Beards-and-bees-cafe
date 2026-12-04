import React from 'react';
import { ChevronUp, Instagram, MapPin, Phone } from 'lucide-react';
import { BrandLockup, BrandMark } from './BrandMark';
import { CAFE_INFO } from '../data/cafeData';

const FOOTER_LINKS = [
  { label: 'Walkthrough', href: '#hero' },
  { label: 'Our Story', href: '#about' },
  { label: 'Cold Bar', href: '#strawberry-shake' },
  { label: 'Menu & Spaces', href: '#experience' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Visit Us', href: '#visit' },
];

export default function FooterSection({ onScrollTo }) {
  return (
    <div className="bg-[#C4C5BF] pt-4 sm:pt-6">
      <footer className="relative bg-[#B8BEB3] text-[#212529] rounded-t-[28px] sm:rounded-t-[44px] overflow-hidden shadow-[0_-12px_40px_rgba(33,37,41,0.08)] border-t border-[#212529]/8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-8 pb-8 sm:pt-10 sm:pb-10">
          {/* Top Center Back-to-Top Button */}
          <div className="flex justify-center mb-8 sm:mb-10">
            <button
              type="button"
              onClick={() => onScrollTo?.('#hero')}
              aria-label="Scroll back to top"
              className="w-10 h-10 rounded-full border border-[#212529]/20 hover:border-[#525445] hover:bg-[#525445] text-[#212529] hover:text-[#F5F0E7] flex items-center justify-center transition-all duration-300"
            >
              <ChevronUp className="w-5 h-5" />
            </button>
          </div>

          {/* Balanced 3-Column Editorial Grid (Centered stack on mobile, 12-col aligned on md+) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 items-start pb-8 sm:pb-10 border-b border-[#212529]/12 text-center md:text-left">
            {/* Brand & Social */}
            <div className="md:col-span-4 flex flex-col items-center md:items-start space-y-3.5">
              <BrandLockup light={false} />
              <p className="font-serif-display italic text-xl sm:text-2xl text-[#212529]/90 leading-snug">
                “Find Your Little Escape.”
              </p>
              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href={CAFE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  title={CAFE_INFO.instagramHandle}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#212529]/18 hover:bg-[#525445] hover:border-[#525445] hover:text-[#F5F0E7] text-[11px] uppercase tracking-[0.16em] transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>Instagram</span>
                </a>
                <a
                  href={CAFE_INFO.googleMapsQuery}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google Maps"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#212529]/18 hover:bg-[#525445] hover:border-[#525445] hover:text-[#F5F0E7] text-[11px] uppercase tracking-[0.16em] transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Maps</span>
                </a>
              </div>
            </div>

            {/* Compact 2-Column Navigation */}
            <div className="md:col-span-4 flex flex-col items-center md:items-start space-y-3">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#525445] font-semibold">
                Explore
              </p>
              <ul className="grid grid-cols-2 gap-x-8 gap-y-2.5 text-xs sm:text-sm font-medium text-[#212529]/85">
                {FOOTER_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        onScrollTo?.(item.href);
                      }}
                      className="hover:text-[#525445] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Location, Hours & Direct Phone */}
            <div className="md:col-span-4 flex flex-col items-center md:items-end md:text-right space-y-2.5 text-xs sm:text-sm text-[#212529]/85">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#525445] font-semibold">
                Visit &amp; Contact
              </p>
              <p className="font-semibold text-[#212529]">
                Shop No. 14, 1st Floor, Orange Square
              </p>
              <p className="leading-relaxed">
                Scheme No. 71, Phooti Kothi Circle, Indore 452009
              </p>
              <p className="text-xs text-[#212529]/70">
                11:30 AM – 11:00 PM Daily
              </p>
              <a
                href={CAFE_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 font-semibold text-[#212529] hover:text-[#525445] underline decoration-[#212529]/35 pt-0.5"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{CAFE_INFO.phone}</span>
              </a>
            </div>
          </div>

          {/* Compact Architectural Seal & Copyright Row */}
          <div className="pt-6 sm:pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#212529]/70 text-center sm:text-left">
            <p>© {new Date().getFullYear()} {CAFE_INFO.name} • Indore</p>

            <div className="flex items-center gap-2.5 text-[10px] uppercase tracking-[0.22em] text-[#525445] font-semibold">
              <span>Pure Veg</span>
              <span className="w-7 h-7 rounded-lg bg-[#525445] flex items-center justify-center shrink-0">
                <BrandMark className="w-4 h-4" strokeColor="#F5F0E7" />
              </span>
              <span>Garden Cafe</span>
            </div>

            <p>{CAFE_INFO.shortAddress}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
