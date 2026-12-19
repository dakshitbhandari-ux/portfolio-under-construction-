import { useId } from 'react';

interface BrandMarkProps {
  size?: 'sm' | 'hero' | 'footer';
  showLiveDot?: boolean;
}

/**
 * Stylized peeking obsidian-fox mascot + two-line condensed wordmark
 * inspired by the stacked white/cyan creator mark of kevinlowroller.com.
 */
export function BrandMark({ size = 'sm', showLiveDot = false }: BrandMarkProps) {
  const uid = useId().replace(/:/g, '');
  const earGrad = `ls-ear-${uid}`;
  const eyeGlow = `ls-eye-${uid}`;

  if (size === 'hero') {
    return (
      <div className="relative inline-flex flex-col items-center select-none">
        {/* Peeking stylized dark mascot silhouette sitting above the wordmark */}
        <svg
          viewBox="0 0 180 78"
          className="w-[126px] sm:w-[154px] md:w-[176px] -mb-3 sm:-mb-4 drop-shadow-[0_10px_28px_rgba(124,58,237,0.55)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={earGrad} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#26183b" />
              <stop offset="60%" stopColor="#120a1f" />
              <stop offset="100%" stopColor="#07030e" />
            </linearGradient>
            <linearGradient id={eyeGlow} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00c4ff" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
          </defs>
          {/* Ears */}
          <path
            d="M44 68 L30 14 C29 9 35 6 40 9 L72 34 Z"
            fill={`url(#${earGrad})`}
            stroke="#7c3aed"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M136 68 L150 14 C151 9 145 6 140 9 L108 34 Z"
            fill={`url(#${earGrad})`}
            stroke="#7c3aed"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Inner ear violet/magenta flash */}
          <path d="M46 54 L38 22 L62 39 Z" fill="#8c0a52" opacity="0.72" />
          <path d="M134 54 L142 22 L118 39 Z" fill="#8c0a52" opacity="0.72" />
          {/* Peeking head dome */}
          <path
            d="M36 74 C38 42 62 24 90 24 C118 24 142 42 144 74 Z"
            fill={`url(#${earGrad})`}
            stroke="#ffffff"
            strokeOpacity="0.16"
            strokeWidth="2"
          />
          {/* Sharp glowing eyes */}
          <path
            d="M58 53 L78 58 L64 64 Z"
            fill={`url(#${eyeGlow})`}
          />
          <path
            d="M122 53 L102 58 L116 64 Z"
            fill={`url(#${eyeGlow})`}
          />
          {/* Tiny paws gripping the top of the wordmark */}
          <ellipse cx="48" cy="72" rx="13" ry="6.5" fill="#170d26" stroke="#7c3aed" strokeWidth="1.8" />
          <ellipse cx="132" cy="72" rx="13" ry="6.5" fill="#170d26" stroke="#7c3aed" strokeWidth="1.8" />
        </svg>

        <div className="flex flex-col items-center leading-[0.82] tracking-[0.04em]">
          <span
            className="font-display text-[74px] sm:text-[106px] md:text-[134px] text-white"
            style={{
              textShadow:
                '0 6px 26px rgba(0,0,0,0.9), 0 0 38px rgba(124,58,237,0.34)',
            }}
          >
            VEXEN
          </span>
          <span
            className="font-display text-[54px] sm:text-[78px] md:text-[98px] text-[#0082c3] -mt-1.5 sm:-mt-2.5"
            style={{
              textShadow:
                '0 6px 24px rgba(0,0,0,0.92), 0 0 34px rgba(0,130,195,0.42)',
            }}
          >
            LOWSTACK
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-[#120820] border border-[#7c3aed]/50 shadow-[0_0_16px_rgba(124,58,237,0.3)]">
        <svg viewBox="0 0 48 44" className="w-7 h-7" aria-hidden="true">
          <defs>
            <linearGradient id={earGrad} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#8c0a52" />
            </linearGradient>
          </defs>
          <path
            d="M11 32 L7 8 L19 17 Z"
            fill="#140a24"
            stroke={`url(#${earGrad})`}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M37 32 L41 8 L29 17 Z"
            fill="#140a24"
            stroke={`url(#${earGrad})`}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M9 36 C10 21 17 14 24 14 C31 14 38 21 39 36 Z"
            fill="#160c27"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1.5"
          />
          <path d="M15 26 L21 28 L16.5 30.5 Z" fill="#00b4ff" />
          <path d="M33 26 L27 28 L31.5 30.5 Z" fill="#00b4ff" />
        </svg>
        {showLiveDot && (
          <span
            title="Creator Hub Live"
            className="absolute -top-1 -right-1 flex h-2.5 w-2.5"
          >
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#09ae28] opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#09ae28] border border-black" />
          </span>
        )}
      </div>

      <div className="flex flex-col leading-[0.88] text-left">
        <span
          className={`font-display text-white ${
            size === 'footer' ? 'text-[26px]' : 'text-[22px]'
          }`}
        >
          VEXEN
        </span>
        <span
          className={`font-display text-[#0082c3] ${
            size === 'footer' ? 'text-[19px]' : 'text-[16px]'
          }`}
        >
          LOWSTACK
        </span>
      </div>
    </div>
  );
}
