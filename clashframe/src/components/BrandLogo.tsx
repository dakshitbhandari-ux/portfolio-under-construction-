import { motion } from 'motion/react';

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export function BrandLogo({ compact = false, className = '' }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <motion.svg
        width={compact ? 32 : 38}
        height={compact ? 32 : 38}
        viewBox="0 0 44 44"
        fill="none"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      >
        {/* Outer angular shield frame */}
        <polygon
          points="7,2 37,2 42,7 42,31 31,42 7,42 2,37 2,7"
          fill="#111214"
          stroke="#282A30"
          strokeWidth="1.5"
        />
        {/* Orange & Ice Blue split energy accent corner ticks */}
        <polyline points="2,14 2,7 7,2 17,2" stroke="#FF5722" strokeWidth="2.5" />
        <polyline points="42,24 42,31 31,42 22,42" stroke="#00D9FF" strokeWidth="2.5" />
        {/* Stylized angular "C" */}
        <path
          d="M21 12H12.5L9.5 15V29L12.5 32H21V27.2H14.6V16.8H21V12Z"
          fill="#F5F5F5"
        />
        {/* Stylized angular "F" */}
        <path
          d="M23.5 12H35L32.8 16.8H28.3V20.2H33.6L31.4 24.8H28.3V32H23.5V12Z"
          fill="#FF5722"
        />
        {/* Diagonal clash blade */}
        <line x1="20" y1="34" x2="26.5" y2="9" stroke="#00D9FF" strokeWidth="1.6" />
      </motion.svg>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-lg sm:text-xl tracking-[0.06em] text-[#F5F5F5]">
            CLASH<span className="text-[#FF5722]">FRAME</span>
          </span>
          <span className="font-mono-tech text-[9.5px] tracking-[0.22em] text-[#94979E] uppercase mt-0.5">
            ARENA BROADCAST
          </span>
        </span>
      )}
    </span>
  );
}
