import React from 'react';

export function BrandMark({ className = 'w-8 h-8', strokeColor = 'currentColor' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Architectural monogram & botanical motif for Birds & Bees Cafeto */}
      <rect x="2" y="2" width="36" height="36" rx="2" stroke={strokeColor} strokeWidth="1.5" />
      <path
        d="M12.5 29V11H21.5C24.5 11 26.5 12.8 26.5 15.3C26.5 17.5 24.8 19.2 22.2 19.6C25.2 20 27.5 21.9 27.5 24.5C27.5 27.2 25.3 29 22 29H12.5Z"
        stroke={strokeColor}
        strokeWidth="1.65"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path d="M12.5 19.6H22.2" stroke={strokeColor} strokeWidth="1.5" />
      <path d="M2 11H7.5" stroke={strokeColor} strokeWidth="1.3" />
      <path d="M32.5 29H38" stroke={strokeColor} strokeWidth="1.3" />
    </svg>
  );
}

export function BrandLockup({ light = true }) {
  return (
    <div className={`inline-flex items-center gap-3 ${light ? 'text-[#F5F0E7]' : 'text-[#24231F]'}`}>
      <BrandMark className="w-8 h-8 shrink-0" />
      <div className="leading-none">
        <span className="block font-serif-display text-xl tracking-[0.04em] lowercase font-medium">
          birds &amp; bees
        </span>
        <span className="block text-[9px] uppercase tracking-[0.28em] opacity-70 mt-0.5">
          Cafeto • Indore
        </span>
      </div>
    </div>
  );
}
