import React from 'react';
import { AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = usePlatform();

  if (toasts.length === 0) return null;

  return (
    <div
      className="pointer-events-none fixed bottom-4 right-4 z-[80] flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2.5 sm:bottom-6 sm:right-6"
      aria-live="polite"
      aria-label="Notifications"
    >
      {toasts.map((toast) => {
        const styleMap = {
          success: {
            border: 'border-emerald-500/35',
            bg: 'bg-[#0b1322]/95',
            icon: <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />,
          },
          info: {
            border: 'border-blue-500/35',
            bg: 'bg-[#0b1322]/95',
            icon: <Info className="h-5 w-5 shrink-0 text-sky-400" />,
          },
          warning: {
            border: 'border-amber-500/35',
            bg: 'bg-[#14111d]/95',
            icon: <AlertTriangle className="h-5 w-5 shrink-0 text-amber-400" />,
          },
        }[toast.type];

        return (
          <div
            key={toast.id}
            className={`animate-toast pointer-events-auto flex items-start gap-3 rounded-2xl border ${styleMap.border} ${styleMap.bg} p-3.5 shadow-2xl shadow-black/50 backdrop-blur-xl`}
          >
            <div className="mt-0.5">{styleMap.icon}</div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-white">{toast.title}</p>
              {toast.message && (
                <p className="mt-0.5 text-xs leading-relaxed text-slate-300">{toast.message}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="rounded-lg p-1 text-slate-400 transition hover:bg-white/5 hover:text-white"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
