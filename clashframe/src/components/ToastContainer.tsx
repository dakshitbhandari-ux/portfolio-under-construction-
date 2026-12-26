import { AnimatePresence, motion } from 'motion/react';
import { AlertTriangle, CheckCircle2, Flame, Snowflake, X } from 'lucide-react';
import { useArena } from '../context/ArenaContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useArena();

  return (
    <div
      className="fixed bottom-4 right-4 z-[80] flex flex-col gap-2.5 w-[min(92vw,360px)] pointer-events-none"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const borderColor =
            toast.tone === 'orange'
              ? 'border-[#FF5722]'
              : toast.tone === 'blue'
              ? 'border-[#00D9FF]'
              : toast.tone === 'green'
              ? 'border-[#42FF87]'
              : 'border-[#FF3547]';
          const Icon =
            toast.tone === 'orange'
              ? Flame
              : toast.tone === 'blue'
              ? Snowflake
              : toast.tone === 'green'
              ? CheckCircle2
              : AlertTriangle;
          const iconColor =
            toast.tone === 'orange'
              ? 'text-[#FF5722]'
              : toast.tone === 'blue'
              ? 'text-[#00D9FF]'
              : toast.tone === 'green'
              ? 'text-[#42FF87]'
              : 'text-[#FF3547]';

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 32, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 28, scale: 0.95 }}
              transition={{ duration: 0.22 }}
              className={`pointer-events-auto cf-cut-sm bg-[#111214]/95 border-l-4 ${borderColor} border border-[#282A30] px-4 py-3 shadow-2xl backdrop-blur-md`}
            >
              <div className="flex items-start gap-3">
                <Icon className={`w-4 h-4 shrink-0 mt-0.5 ${iconColor}`} />
                <div className="min-w-0 flex-1">
                  <p className="font-heading text-sm font-semibold text-[#F5F5F5] leading-snug">
                    {toast.title}
                  </p>
                  {toast.body && (
                    <p className="text-xs text-[#94979E] mt-0.5 leading-relaxed">{toast.body}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => dismissToast(toast.id)}
                  className="text-[#94979E] hover:text-[#F5F5F5] p-1 -mr-1 -mt-1 cursor-pointer"
                  aria-label="Dismiss notification"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
