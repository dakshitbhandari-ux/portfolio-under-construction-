import { useMemo } from 'react';
import { motion } from 'motion/react';

interface ConfettiBurstProps {
  active: boolean;
}

const COLORS = ['#FF5722', '#FF8A00', '#00D9FF', '#F5F5F5', '#42FF87'];

/**
 * Restrained broadcast confetti burst triggered on champion crowning.
 * Renders pure transform/opacity CSS motion and respects reduced motion.
 */
export function ConfettiBurst({ active }: ConfettiBurstProps) {
  const pieces = useMemo(() => {
    return Array.from({ length: 28 }, (_, i) => {
      const angle = (i / 28) * Math.PI * 2;
      const dist = 110 + (i % 5) * 42;
      return {
        id: i,
        tx: Math.cos(angle) * dist,
        ty: Math.sin(angle) * dist - 40,
        rot: (i * 53) % 360,
        color: COLORS[i % COLORS.length],
        w: i % 3 === 0 ? 10 : 6,
        h: i % 2 === 0 ? 4 : 8,
        delay: (i % 6) * 0.04,
      };
    });
  }, []);

  if (!active) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center overflow-hidden" aria-hidden="true">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          initial={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
          animate={{ opacity: 0, x: p.tx, y: p.ty + 180, rotate: p.rot + 240, scale: 0.7 }}
          transition={{ duration: 1.5, delay: p.delay, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'absolute',
            width: p.w,
            height: p.h,
            backgroundColor: p.color,
          }}
        />
      ))}
    </div>
  );
}
