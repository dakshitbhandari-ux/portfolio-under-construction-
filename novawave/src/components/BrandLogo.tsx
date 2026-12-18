import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
  onClick?: () => void;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ compact = false, onClick }) => {
  const gradId = React.useId();

  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex items-center gap-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1583fa] rounded-lg"
      aria-label="NovaWave — The Creator Club Home"
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#29436a] bg-[#0c1930] shadow-md shadow-blue-950/50 transition group-hover:border-[#1583fa]">
        <svg
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradId} x1="2" y1="4" x2="26" y2="24" gradientUnits="userSpaceOnUse">
              <stop stopColor="#68C0FC" />
              <stop offset="0.55" stopColor="#2077F8" />
              <stop offset="1" stopColor="#37FF00" />
            </linearGradient>
          </defs>
          <path
            d="M4 19.5V8.5L11.5 18.5V8.5"
            stroke={`url(#${gradId})`}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.5 17.5C17.2 12.2 19 10.5 20.4 14.4C21.6 17.8 23.2 16 24.5 10.5"
            stroke={`url(#${gradId})`}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="24.5" cy="8.8" r="1.7" fill="#37FF00" />
        </svg>
      </span>

      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="nw-outlined-blue text-lg uppercase tracking-wider sm:text-[19px]">
            NOVAWAVE
          </span>
          <span className="mt-0.5 font-mono text-[8.5px] font-bold uppercase tracking-[0.22em] text-[#8a96ab]">
            The Creator Club
          </span>
        </span>
      )}
    </button>
  );
};
