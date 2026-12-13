import React from 'react';

export default function BrandLogo({ className = '' }) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg width="38" height="38" viewBox="0 0 38 38" fill="none" aria-hidden="true">
        <circle cx="19" cy="19" r="17.5" stroke="#C6A46C" strokeWidth="1.4" />
        <path
          d="M11 20C13.5 24.5 24.5 24.5 27 20"
          stroke="#181512"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M14 14.5C16 12.5 22 12.5 24 14.5"
          stroke="#C6A46C"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      <div className="leading-none text-left">
        <span className="font-display text-xl font-semibold tracking-tight block text-[#181512]">
          Harmony
        </span>
        <span className="text-[10px] uppercase tracking-[0.26em] text-[#C6A46C] font-semibold">
          Clinique Dentaire · Oran
        </span>
      </div>
    </div>
  );
}
