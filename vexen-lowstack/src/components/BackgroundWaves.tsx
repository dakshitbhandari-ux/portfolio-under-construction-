export function BackgroundWaves() {
  return (
    <div className="ls-page-backdrop" aria-hidden="true">
      {/* Subtle violet & magenta depth blooms near bottom floor */}
      <div
        className="absolute -bottom-48 left-1/4 w-[680px] h-[420px] rounded-full blur-[160px] opacity-25"
        style={{ background: 'radial-gradient(circle, #7c3aed 0%, transparent 70%)' }}
      />
      <div
        className="absolute -bottom-56 right-1/5 w-[620px] h-[420px] rounded-full blur-[160px] opacity-20"
        style={{ background: 'radial-gradient(circle, #8c0a52 0%, transparent 70%)' }}
      />

      {/* Slowly counter-rotating low-opacity SVG wave ribbons */}
      <svg
        viewBox="0 0 1200 1200"
        className="wave-ribbon-1 absolute top-[22%] left-[52%] w-[1500px] h-[1500px] opacity-[0.055]"
        fill="none"
      >
        <path
          d="M120 600 C280 260, 560 180, 820 340 C1040 475, 1110 740, 920 940 C720 1150, 340 1080, 180 860 C90 735, 70 680, 120 600 Z"
          stroke="#7c3aed"
          strokeWidth="3"
        />
        <path
          d="M210 610 C340 330, 590 265, 810 410 C980 520, 1020 740, 860 895 C690 1055, 385 995, 255 815 C190 725, 175 680, 210 610 Z"
          stroke="#8c0a52"
          strokeWidth="2"
        />
      </svg>

      <svg
        viewBox="0 0 1200 1200"
        className="wave-ribbon-2 absolute top-[62%] left-[48%] w-[1400px] h-[1400px] opacity-[0.05]"
        fill="none"
      >
        <path
          d="M160 560 C340 210, 740 150, 960 400 C1140 605, 1020 960, 720 1040 C420 1120, 150 880, 160 560 Z"
          stroke="#0082c3"
          strokeWidth="2.5"
        />
      </svg>

      <svg
        viewBox="0 0 1200 1200"
        className="wave-ribbon-3 absolute top-[82%] left-[30%] w-[1200px] h-[1200px] opacity-[0.045]"
        fill="none"
      >
        <circle cx="600" cy="600" r="410" stroke="#7c3aed" strokeWidth="2" strokeDasharray="18 14" />
        <circle cx="600" cy="600" r="320" stroke="#8c0a52" strokeWidth="1.5" />
      </svg>

      <svg
        viewBox="0 0 1200 1200"
        className="wave-ribbon-4 absolute top-[14%] left-[72%] w-[1100px] h-[1100px] opacity-[0.045]"
        fill="none"
      >
        <path
          d="M240 620 Q 480 180 780 420 T 940 780 Q 620 1060 320 840 Z"
          stroke="#7c3aed"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}
