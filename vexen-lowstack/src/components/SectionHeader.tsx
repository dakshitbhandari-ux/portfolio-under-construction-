import type { ReactNode } from 'react';

interface SectionHeaderProps {
  icon: ReactNode;
  title: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function SectionHeader({
  icon,
  title,
  actionLabel,
  onAction,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
      <div className="flex items-center gap-3.5">
        <div className="w-10 h-10 rounded-[10px] ls-grad-brand flex items-center justify-center text-white shadow-[0_0_20px_rgba(124,58,237,0.38)] shrink-0">
          {icon}
        </div>
        <div>
          <h2 className="font-display text-[30px] sm:text-[34px] leading-none text-white tracking-[0.04em]">
            {title}
          </h2>
          <div className="w-14 h-[3px] rounded-full ls-grad-brand mt-1.5" />
        </div>
      </div>

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="px-5 py-2.5 rounded-lg bg-[#240037] hover:bg-[#350052] border border-[#7c3aed]/45 text-white text-[13px] font-bold uppercase tracking-[0.08em] transition-all cursor-pointer shadow-[0_0_18px_rgba(124,58,237,0.22)]"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
