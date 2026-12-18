import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Plane, Play, Waves } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';

/* =========================================================
   9. AVIATOR (Live Rising Multiplier Flight Curve)
   ========================================================= */
export const AviatorGame: React.FC = () => {
  const { user, adjustDemoPoints, pushToast } = usePlatform();
  const [stake, setStake] = useState(100);
  const [flying, setFlying] = useState(false);
  const [mult, setMult] = useState(1.0);
  const [crashedAt, setCrashedAt] = useState<number | null>(null);
  const [cashedOutAt, setCashedOutAt] = useState<number | null>(null);
  const [recentFlights, setRecentFlights] = useState<number[]>([2.41, 1.18, 6.84, 3.12, 1.65]);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  const launch = () => {
    if (flying || user.points < stake) return;
    adjustDemoPoints(-stake);
    const crashPoint = Number(Math.min(18, Math.max(1.15, 0.96 / Math.max(0.05, Math.random()))).toFixed(2));
    setFlying(true);
    setCrashedAt(null);
    setCashedOutAt(null);
    let current = 1.0;
    setMult(1.0);

    timerRef.current = window.setInterval(() => {
      current = Number((current + 0.04 + current * 0.014).toFixed(2));
      if (current >= crashPoint) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        setMult(crashPoint);
        setCrashedAt(crashPoint);
        setRecentFlights((prev) => [crashPoint, ...prev.slice(0, 7)]);
        setFlying(false);
      } else {
        setMult(current);
      }
    }, 85);
  };

  const cashOut = () => {
    if (!flying) return;
    if (timerRef.current) window.clearInterval(timerRef.current);
    const payout = Math.round(stake * mult);
    adjustDemoPoints(payout);
    setCashedOutAt(mult);
    setFlying(false);
    pushToast('success', `Aviator Cashout @ ${mult.toFixed(2)}×`, `Collected ${payout.toLocaleString()} demo points!`);
  };

  const curveProgress = Math.min(100, ((mult - 1) / 5) * 100);

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="nw-card space-y-4 p-5 lg:col-span-4">
        <div>
          <label className="block font-mono text-[10px] uppercase text-[#8a96ab]">Points Entry</label>
          <input
            type="number"
            min={10}
            max={2500}
            disabled={flying}
            value={stake}
            onChange={(e) => setStake(Math.max(10, Number(e.target.value) || 10))}
            className="mt-1.5 w-full rounded-lg border border-[#29436a] bg-[#050a16] px-3 py-2 font-mono text-sm text-white"
          />
        </div>

        {flying ? (
          <button type="button" onClick={cashOut} className="nw-btn-gold w-full py-3.5 text-sm">
            Cash Out ({Math.round(stake * mult)} pts)
          </button>
        ) : (
          <button type="button" onClick={launch} className="nw-btn-primary flex w-full items-center justify-center gap-2 py-3.5 text-sm">
            <Plane className="h-4 w-4" />
            Launch Demo Flight
          </button>
        )}
      </div>

      <div className="nw-card relative flex min-h-[300px] flex-col items-center justify-center overflow-hidden p-6 lg:col-span-8">
        {/* Recent Flight Multipliers Strip */}
        <div className="absolute inset-x-4 top-3.5 z-10 flex flex-wrap items-center gap-1.5">
          {recentFlights.map((val, i) => (
            <span
              key={i}
              className={`rounded-md border px-2 py-0.5 font-mono text-[10.5px] font-bold ${
                val >= 2
                  ? 'border-[#2e8545]/70 bg-[#37ff00]/10 text-[#37ff00]'
                  : 'border-[#29436a] bg-[#050a15] text-[#8a96ab]'
              }`}
            >
              {val.toFixed(2)}×
            </span>
          ))}
        </div>

        {/* Glowing Area-Filled Flight Radar SVG */}
        <svg viewBox="0 0 400 190" className="pointer-events-none absolute inset-x-0 bottom-0 h-48 w-full">
          <defs>
            <linearGradient id="aviatorArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={crashedAt ? '#fb7185' : '#0099ff'} stopOpacity="0.32" />
              <stop offset="100%" stopColor={crashedAt ? '#fb7185' : '#0099ff'} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d={`M 0 185 Q ${150 + curveProgress} 175 ${45 + curveProgress * 3.3} ${175 - curveProgress * 1.45} L ${45 + curveProgress * 3.3} 190 L 0 190 Z`}
            fill="url(#aviatorArea)"
          />
          <path
            d={`M 0 185 Q ${150 + curveProgress} 175 ${45 + curveProgress * 3.3} ${175 - curveProgress * 1.45}`}
            fill="none"
            stroke={crashedAt ? '#fb7185' : '#289dff'}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle
            cx={45 + curveProgress * 3.3}
            cy={175 - curveProgress * 1.45}
            r="5"
            fill={crashedAt ? '#fb7185' : '#68c0fc'}
          />
        </svg>

        <div className="relative z-10 text-center">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8a96ab]">
            <Plane className={`h-4 w-4 ${flying ? 'animate-bounce text-[#68c0fc]' : 'text-[#8a96ab]'}`} />
            {flying ? 'IN FLIGHT' : crashedAt ? 'FLEW AWAY' : cashedOutAt ? 'CASHED OUT' : 'READY FOR TAKEOFF'}
          </div>
          <p
            className={`mt-2 font-mono text-6xl font-extrabold sm:text-7xl ${
              crashedAt ? 'text-rose-400' : cashedOutAt ? 'text-[#37ff00]' : 'text-white'
            }`}
          >
            {mult.toFixed(2)}×
          </p>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   10. SNAKE (Playable Neon Grid Arcade — Free Demo Points!)
   ========================================================= */
type Pt = { x: number; y: number };
const GRID = 14;

export const SnakeGame: React.FC = () => {
  const { adjustDemoPoints, pushToast } = usePlatform();
  const [running, setRunning] = useState(false);
  const [snake, setSnake] = useState<Pt[]>([
    { x: 6, y: 7 },
    { x: 5, y: 7 },
    { x: 4, y: 7 },
  ]);
  const [food, setFood] = useState<Pt>({ x: 10, y: 7 });
  const [score, setScore] = useState(0);
  const dirRef = useRef<Pt>({ x: 1, y: 0 });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!running) return;
      const d = dirRef.current;
      if ((e.key === 'ArrowUp' || e.key === 'w') && d.y === 0) { e.preventDefault(); dirRef.current = { x: 0, y: -1 }; }
      if ((e.key === 'ArrowDown' || e.key === 's') && d.y === 0) { e.preventDefault(); dirRef.current = { x: 0, y: 1 }; }
      if ((e.key === 'ArrowLeft' || e.key === 'a') && d.x === 0) { e.preventDefault(); dirRef.current = { x: -1, y: 0 }; }
      if ((e.key === 'ArrowRight' || e.key === 'd') && d.x === 0) { e.preventDefault(); dirRef.current = { x: 1, y: 0 }; }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [running]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSnake((prev) => {
        const head = { x: prev[0].x + dirRef.current.x, y: prev[0].y + dirRef.current.y };
        const hitWall = head.x < 0 || head.y < 0 || head.x >= GRID || head.y >= GRID;
        const hitSelf = prev.some((s) => s.x === head.x && s.y === head.y);
        if (hitWall || hitSelf) {
          setRunning(false);
          pushToast('info', 'Snake Run Complete', 'Press Start Snake to play another free demo round!');
          return prev;
        }
        const ate = head.x === food.x && head.y === food.y;
        const next = ate ? [head, ...prev] : [head, ...prev.slice(0, -1)];
        if (ate) {
          setScore((s) => s + 50);
          adjustDemoPoints(50);
          setFood({
            x: Math.floor(Math.random() * GRID),
            y: Math.floor(Math.random() * GRID),
          });
        }
        return next;
      });
    }, 155);
    return () => window.clearInterval(id);
  }, [running, food, adjustDemoPoints, pushToast]);

  const startSnake = () => {
    dirRef.current = { x: 1, y: 0 };
    setSnake([{ x: 6, y: 7 }, { x: 5, y: 7 }, { x: 4, y: 7 }]);
    setFood({ x: 10, y: 7 });
    setScore(0);
    setRunning(true);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="nw-card space-y-4 p-5 lg:col-span-4">
        <div className="flex items-center gap-2 text-sm font-bold text-white">
          <Waves className="h-4 w-4 text-[#37ff00]" />
          NovaWave Neon Snake
        </div>
        <p className="text-xs leading-relaxed text-[#8a96ab]">
          Collect glowing neon orbs with Arrow keys, WASD, or the mobile D-pad below. Each orb awards
          <strong className="text-[#37ff00]"> +50 free demo points</strong>.
        </p>
        <div className="nw-inset flex justify-between p-3 text-xs">
          <span className="text-[#8a96ab]">Run Score</span>
          <span className="font-mono font-bold text-[#37ff00]">+{score} pts</span>
        </div>
        <button type="button" onClick={startSnake} className="nw-btn-primary flex w-full items-center justify-center gap-2 py-3 text-sm">
          <Play className="h-4 w-4 fill-current" />
          {running ? 'Restart Snake' : 'Start Free Snake'}
        </button>

        {/* On-Screen D-Pad for Mobile & Click Play */}
        <div className="grid grid-cols-3 gap-1.5 pt-2">
          <div />
          <button type="button" onClick={() => { if (dirRef.current.y === 0) dirRef.current = { x: 0, y: -1 }; }} className="nw-btn-secondary flex items-center justify-center py-2"><ArrowUp className="h-4 w-4" /></button>
          <div />
          <button type="button" onClick={() => { if (dirRef.current.x === 0) dirRef.current = { x: -1, y: 0 }; }} className="nw-btn-secondary flex items-center justify-center py-2"><ArrowLeft className="h-4 w-4" /></button>
          <button type="button" onClick={() => { if (dirRef.current.y === 0) dirRef.current = { x: 0, y: 1 }; }} className="nw-btn-secondary flex items-center justify-center py-2"><ArrowDown className="h-4 w-4" /></button>
          <button type="button" onClick={() => { if (dirRef.current.x === 0) dirRef.current = { x: 1, y: 0 }; }} className="nw-btn-secondary flex items-center justify-center py-2"><ArrowRight className="h-4 w-4" /></button>
        </div>
      </div>

      <div className="nw-card flex items-center justify-center p-5 lg:col-span-8">
        <div
          className="grid aspect-square w-full max-w-[360px] gap-0.5 rounded-xl border border-[#29436a] bg-[#050a16] p-2"
          style={{ gridTemplateColumns: `repeat(${GRID}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: GRID * GRID }).map((_, idx) => {
            const x = idx % GRID;
            const y = Math.floor(idx / GRID);
            const isHead = snake[0].x === x && snake[0].y === y;
            const isBody = !isHead && snake.some((s) => s.x === x && s.y === y);
            const isFood = food.x === x && food.y === y;
            return (
              <div
                key={idx}
                className={`rounded-[3px] ${
                  isHead
                    ? 'bg-[#68c0fc] shadow-[0_0_8px_#0099ff]'
                    : isBody
                    ? 'bg-[#2077f8]'
                    : isFood
                    ? 'bg-[#37ff00] shadow-[0_0_8px_#37ff00]'
                    : 'bg-[#081124]'
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
