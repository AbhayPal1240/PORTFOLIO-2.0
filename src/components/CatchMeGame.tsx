import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownRight, Gauge, RotateCcw, Trophy } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

type GamePhase = 'idle' | 'playing' | 'caught';

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  color: string;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vr: number;
  color: string;
  alpha: number;
}

const CAR_WIDTH = 92;
const CAR_HEIGHT = 48;
const ARENA_PADDING = 34;
const BASE_MAX_SPEED = 5.4;
const SPEED_STEP_PER_CATCH = 1.05;
const MAX_SPEED_LIMIT = 10.6;

export const CatchMeGame: React.FC = () => {
  const { theme } = useTheme();
  const isDarkRef = useRef(theme === 'dark');
  useEffect(() => {
    isDarkRef.current = theme === 'dark';
  }, [theme]);

  const [phase, setPhase] = useState<GamePhase>('idle');
  const [catches, setCatches] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [touchDodgeCount, setTouchDodgeCount] = useState(0);

  const arenaRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const carNodeRef = useRef<HTMLButtonElement>(null);
  const wheelTreadsRef = useRef<SVGGElement>(null);
  const speedTextRef = useRef<HTMLSpanElement>(null);
  const speedBarRef = useRef<HTMLDivElement>(null);

  const phaseRef = useRef<GamePhase>('idle');
  const catchesRef = useRef(0);
  const carPos = useRef({ x: 300, y: 160, vx: 0, vy: 0, angle: 0 });
  const pointerPos = useRef<{ x: number; y: number; active: boolean }>({
    x: -999,
    y: -999,
    active: false,
  });
  const wheelPhase = useRef(0);
  const dustPool = useRef<DustParticle[]>([]);
  const confettiPool = useRef<ConfettiPiece[]>([]);
  const lastHudUpdate = useRef(0);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    catchesRef.current = catches;
  }, [catches]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);

    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const syncCanvasSize = useCallback(() => {
    const arena = arenaRef.current;
    const canvas = canvasRef.current;
    if (!arena || !canvas) return;
    const rect = arena.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }, []);

  const centerCar = useCallback(() => {
    const arena = arenaRef.current;
    if (!arena) return;
    const rect = arena.getBoundingClientRect();
    carPos.current = {
      x: rect.width / 2,
      y: rect.height / 2,
      vx: 0,
      vy: 0,
      angle: 0,
    };
    if (carNodeRef.current) {
      carNodeRef.current.style.transform = `translate3d(${carPos.current.x - CAR_WIDTH / 2}px, ${carPos.current.y - CAR_HEIGHT / 2}px, 0) rotate(0rad)`;
    }
  }, []);

  const spawnConfetti = useCallback((originX: number, originY: number) => {
    const colors = isDarkRef.current
      ? ['#3B82F6', '#22D3EE', '#8B5CF6', '#F8FAFC', '#60A5FA', '#38BDF8']
      : ['#2563EB', '#0891B2', '#7C3AED', '#0F172A', '#3B82F6', '#0284C7'];
    const burst: ConfettiPiece[] = [];
    for (let i = 0; i < 64; i++) {
      const angle = (Math.PI * 2 * i) / 64 + (Math.random() - 0.5) * 0.35;
      const speed = 2.8 + Math.random() * 6.5;
      burst.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.2,
        size: 4 + Math.random() * 5,
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.28,
        color: colors[i % colors.length],
        alpha: 1,
      });
    }
    confettiPool.current = burst;
  }, []);

  const startChase = useCallback((initialPointer?: { x: number; y: number }) => {
    const arena = arenaRef.current;
    if (!arena) return;
    const rect = arena.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;

    let initVx = 0;
    let initVy = 0;
    let initAngle = 0;

    if (initialPointer) {
      const dx = cx - initialPointer.x;
      const dy = cy - initialPointer.y;
      const dist = Math.hypot(dx, dy) || 1;
      initVx = (dx / dist) * 5.2;
      initVy = (dy / dist) * 5.2;
      initAngle = Math.atan2(initVy, initVx);
    }

    carPos.current = { x: cx, y: cy, vx: initVx, vy: initVy, angle: initAngle };
    dustPool.current = [];
    setTouchDodgeCount(0);
    setPhase('playing');
  }, []);

  const handleCatch = useCallback(() => {
    if (phaseRef.current !== 'playing') return;
    setCatches((prev) => prev + 1);
    setPhase('caught');
    spawnConfetti(carPos.current.x, carPos.current.y);
    if (speedTextRef.current) speedTextRef.current.textContent = '0 km/h';
    if (speedBarRef.current) speedBarRef.current.style.transform = 'scaleX(0)';
  }, [spawnConfetti]);

  const handlePlayAgain = useCallback(() => {
    confettiPool.current = [];
    dustPool.current = [];
    pointerPos.current.active = false;
    centerCar();
    setTouchDodgeCount(0);
    setPhase('playing');
  }, [centerCar]);

  useEffect(() => {
    syncCanvasSize();
    centerCar();

    const onResize = () => {
      syncCanvasSize();
      const arena = arenaRef.current;
      if (!arena) return;
      const rect = arena.getBoundingClientRect();
      carPos.current.x = Math.min(
        Math.max(carPos.current.x, ARENA_PADDING + CAR_WIDTH / 2),
        Math.max(
          ARENA_PADDING + CAR_WIDTH / 2,
          rect.width - ARENA_PADDING - CAR_WIDTH / 2
        )
      );
      carPos.current.y = Math.min(
        Math.max(carPos.current.y, ARENA_PADDING + CAR_HEIGHT / 2),
        Math.max(
          ARENA_PADDING + CAR_HEIGHT / 2,
          rect.height - ARENA_PADDING - CAR_HEIGHT / 2
        )
      );
    };

    window.addEventListener('resize', onResize);

    let rafId = 0;

    const tick = (now: number) => {
      const arena = arenaRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');

      if (arena) {
        const rect = arena.getBoundingClientRect();
        const minX = ARENA_PADDING + CAR_WIDTH / 2;
        const maxX = Math.max(minX, rect.width - ARENA_PADDING - CAR_WIDTH / 2);
        const minY = ARENA_PADDING + CAR_HEIGHT / 2;
        const maxY = Math.max(minY, rect.height - ARENA_PADDING - CAR_HEIGHT / 2);

        if (phaseRef.current === 'playing' && !reducedMotion) {
          const state = carPos.current;
          const levelMaxSpeed = Math.min(
            BASE_MAX_SPEED + catchesRef.current * SPEED_STEP_PER_CATCH,
            MAX_SPEED_LIMIT
          );
          const detectionRadius = Math.min(185 + catchesRef.current * 14, 250);

          if (pointerPos.current.active) {
            const dx = state.x - pointerPos.current.x;
            const dy = state.y - pointerPos.current.y;
            const dist = Math.hypot(dx, dy);

            if (dist < detectionRadius) {
              const safeDist = Math.max(dist, 1);
              const urgency = Math.pow(1 - dist / detectionRadius, 0.85);
              const accel =
                (0.85 + catchesRef.current * 0.14) * (0.6 + urgency * 1.4);

              let dirX = dx / safeDist;
              let dirY = dy / safeDist;

              const edgeBuffer = 68;
              let wallPushX = 0;
              let wallPushY = 0;

              if (state.x < minX + edgeBuffer) {
                wallPushX += ((minX + edgeBuffer - state.x) / edgeBuffer) * 1.35;
              } else if (state.x > maxX - edgeBuffer) {
                wallPushX -= ((state.x - (maxX - edgeBuffer)) / edgeBuffer) * 1.35;
              }

              if (state.y < minY + edgeBuffer) {
                wallPushY += ((minY + edgeBuffer - state.y) / edgeBuffer) * 1.35;
              } else if (state.y > maxY - edgeBuffer) {
                wallPushY -= ((state.y - (maxY - edgeBuffer)) / edgeBuffer) * 1.35;
              }

              if (Math.abs(wallPushX) > 0.35 && Math.abs(wallPushY) > 0.35) {
                const toCenterX = rect.width / 2 - state.x;
                const toCenterY = rect.height / 2 - state.y;
                const tcLen = Math.hypot(toCenterX, toCenterY) || 1;
                dirX += (toCenterX / tcLen) * 0.9;
                dirY += (toCenterY / tcLen) * 0.9;
              }

              dirX += wallPushX;
              dirY += wallPushY;
              const finalLen = Math.hypot(dirX, dirY) || 1;
              state.vx += (dirX / finalLen) * accel;
              state.vy += (dirY / finalLen) * accel;
            }
          }

          state.vx *= 0.915;
          state.vy *= 0.915;

          const speed = Math.hypot(state.vx, state.vy);
          if (speed > levelMaxSpeed) {
            state.vx = (state.vx / speed) * levelMaxSpeed;
            state.vy = (state.vy / speed) * levelMaxSpeed;
          }

          state.x += state.vx;
          state.y += state.vy;

          if (state.x < minX) {
            state.x = minX;
            state.vx = Math.abs(state.vx) * 0.55;
          } else if (state.x > maxX) {
            state.x = maxX;
            state.vx = -Math.abs(state.vx) * 0.55;
          }

          if (state.y < minY) {
            state.y = minY;
            state.vy = Math.abs(state.vy) * 0.55;
          } else if (state.y > maxY) {
            state.y = maxY;
            state.vy = -Math.abs(state.vy) * 0.55;
          }

          const finalSpeed = Math.hypot(state.vx, state.vy);
          if (finalSpeed > 0.22) {
            const targetAngle = Math.atan2(state.vy, state.vx);
            let diff = targetAngle - state.angle;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            state.angle += diff * 0.2;
          }

          if (carNodeRef.current) {
            carNodeRef.current.style.transform = `translate3d(${(state.x - CAR_WIDTH / 2).toFixed(1)}px, ${(state.y - CAR_HEIGHT / 2).toFixed(1)}px, 0) rotate(${state.angle.toFixed(3)}rad)`;
          }

          if (wheelTreadsRef.current && finalSpeed > 0.15) {
            wheelPhase.current = (wheelPhase.current + finalSpeed * 1.4) % 12;
            wheelTreadsRef.current.setAttribute(
              'stroke-dashoffset',
              `${wheelPhase.current.toFixed(1)}`
            );
          }

          if (finalSpeed > 1.35 && dustPool.current.length < 45) {
            const rearOffset = CAR_WIDTH * 0.44;
            const rearX = state.x - Math.cos(state.angle) * rearOffset;
            const rearY = state.y - Math.sin(state.angle) * rearOffset;
            const perpX = -Math.sin(state.angle) * (Math.random() > 0.5 ? 11 : -11);
            const perpY = Math.cos(state.angle) * (Math.random() > 0.5 ? 11 : -11);
            dustPool.current.push({
              x: rearX + perpX,
              y: rearY + perpY,
              vx:
                -Math.cos(state.angle) * (0.5 + Math.random() * 0.8) +
                (Math.random() - 0.5) * 0.6,
              vy:
                -Math.sin(state.angle) * (0.5 + Math.random() * 0.8) +
                (Math.random() - 0.5) * 0.6,
              radius: 2.5 + Math.random() * 3.5,
              alpha: 0.42,
              color:
                finalSpeed > 6
                  ? isDarkRef.current
                    ? '#22D3EE'
                    : '#3B82F6'
                  : isDarkRef.current
                    ? '#94A3B8'
                    : '#64748B',
            });
          }

          if (now - lastHudUpdate.current > 80) {
            lastHudUpdate.current = now;
            const kmh = Math.round(finalSpeed * 22);
            if (speedTextRef.current) {
              speedTextRef.current.textContent = `${kmh} km/h`;
            }
            if (speedBarRef.current) {
              const ratio = Math.min(finalSpeed / MAX_SPEED_LIMIT, 1);
              speedBarRef.current.style.transform = `scaleX(${ratio.toFixed(3)})`;
            }
          }
        }

        if (ctx) {
          ctx.clearRect(0, 0, rect.width, rect.height);

          for (let i = dustPool.current.length - 1; i >= 0; i--) {
            const p = dustPool.current[i];
            p.x += p.vx;
            p.y += p.vy;
            p.radius += 0.14;
            p.alpha -= 0.018;
            if (p.alpha <= 0) {
              dustPool.current.splice(i, 1);
              continue;
            }
            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }

          for (let i = confettiPool.current.length - 1; i >= 0; i--) {
            const c = confettiPool.current[i];
            c.x += c.vx;
            c.y += c.vy;
            c.vy += 0.14;
            c.vx *= 0.985;
            c.rotation += c.vr;
            c.alpha -= 0.0085;
            if (c.alpha <= 0) {
              confettiPool.current.splice(i, 1);
              continue;
            }
            ctx.save();
            ctx.globalAlpha = c.alpha;
            ctx.translate(c.x, c.y);
            ctx.rotate(c.rotation);
            ctx.fillStyle = c.color;
            ctx.fillRect(-c.size / 2, -c.size * 0.35, c.size, c.size * 0.7);
            ctx.restore();
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, [centerCar, reducedMotion, syncCanvasSize]);

  const handleArenaPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const rect = arenaRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerPos.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  const handleArenaPointerLeave = () => {
    pointerPos.current.active = false;
  };

  const handleArenaPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'touch' || phaseRef.current !== 'playing') return;
    const rect = arenaRef.current?.getBoundingClientRect();
    if (!rect) return;
    const tapX = e.clientX - rect.left;
    const tapY = e.clientY - rect.top;

    const state = carPos.current;
    const dx = state.x - tapX;
    const dy = state.y - tapY;
    const dist = Math.hypot(dx, dy);

    if (dist > 28 && dist < 190) {
      const safeDist = Math.max(dist, 1);
      const impulse = Math.min(6.2 + catchesRef.current * 0.75, 9.2);
      state.vx = (dx / safeDist) * impulse;
      state.vy = (dy / safeDist) * impulse;
      setTouchDodgeCount((c) => c + 1);
    }
  };

  const handleInitialButtonHover = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reducedMotion || e.pointerType === 'touch') return;
    const rect = arenaRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    pointerPos.current = { x: px, y: py, active: true };
    startChase({ x: px, y: py });
  };

  const handleInitialButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = arenaRef.current?.getBoundingClientRect();
    if (!rect) {
      startChase();
      return;
    }
    startChase({
      x: e.clientX - rect.left - 40,
      y: e.clientY - rect.top - 20,
    });
  };

  const currentSpeedTier = Math.min(catches + 1, 6);

  return (
    <section
      aria-labelledby="catch-me-heading"
      className="py-14 sm:py-18"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[28px] neu-surface p-6 sm:p-8">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-mono text-[#0891B2] dark:text-[#22D3EE] tracking-wider">
                Interactive Break · Reflex Challenge
              </p>
              <h2
                id="catch-me-heading"
                className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-[#F8FAFC] tracking-tight"
              >
                Catch Me If You Can!
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-[#94A3B8] max-w-xl">
                {isTouchDevice
                  ? 'Tap the button to launch the sports car, then tap the car directly before it dodges away.'
                  : 'Move your cursor toward the button to watch it transform — then try to click the escaping electric-blue sports car.'}
              </p>
            </div>

            {/* Neumorphic Speedometer & Catch Counter */}
            <div className="flex flex-wrap items-center gap-5 text-sm">
              <div className="flex items-center gap-2.5 rounded-xl neu-inset px-3.5 py-2">
                <Gauge className="w-4 h-4 text-[#0891B2] dark:text-[#22D3EE]" />
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-xs text-slate-500 dark:text-[#94A3B8]">
                      Speed
                    </span>
                    <span
                      ref={speedTextRef}
                      className="font-mono tabular-nums text-sm font-semibold text-slate-900 dark:text-[#F8FAFC] min-w-[64px]"
                    >
                      0 km/h
                    </span>
                  </div>
                  <div className="mt-1 w-24 h-1.5 rounded-full bg-slate-300/60 dark:bg-slate-800 overflow-hidden">
                    <div
                      ref={speedBarRef}
                      style={{ transform: 'scaleX(0)', transformOrigin: 'left' }}
                      className="h-full w-full bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] transition-transform duration-75"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-xl neu-inset px-3.5 py-2.5">
                <Trophy className="w-4 h-4 text-[#3B82F6]" />
                <span className="text-xs text-slate-500 dark:text-[#94A3B8]">
                  Caught
                </span>
                <span className="font-mono tabular-nums text-sm font-bold text-slate-900 dark:text-[#F8FAFC]">
                  {catches}
                </span>
                <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
                  ·
                </span>
                <span className="text-xs text-slate-600 dark:text-[#94A3B8] tabular-nums">
                  Gear {currentSpeedTier}
                </span>
              </div>

              {phase === 'playing' && (
                <button
                  type="button"
                  onClick={() => {
                    pointerPos.current.active = false;
                    setPhase('idle');
                    centerCar();
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-[#CBD5E1] rounded-xl neu-btn-soft whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* Recessed Neumorphic Track Arena */}
          <div
            ref={arenaRef}
            onPointerMove={handleArenaPointerMove}
            onPointerLeave={handleArenaPointerLeave}
            onPointerDown={handleArenaPointerDown}
            className="relative w-full h-[290px] sm:h-[340px] rounded-2xl neu-inset-lg overflow-hidden select-none"
          >
            {/* Track Markings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-xl border border-dashed border-slate-400/40 dark:border-slate-700/60"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-slate-400/40 dark:via-slate-700/60 to-transparent"
            />

            {/* Dust & Confetti Canvas */}
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full"
            />

            {/* Phase 1: Initial Button */}
            <AnimatePresence>
              {phase === 'idle' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-0 flex flex-col items-center justify-center p-4"
                >
                  <button
                    type="button"
                    onPointerEnter={handleInitialButtonHover}
                    onClick={handleInitialButtonClick}
                    className="group relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl font-display font-semibold text-base text-white bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#0EA5E9] neu-btn-primary hover:scale-[1.03] active:scale-[0.98] transition-transform duration-150 cursor-pointer whitespace-nowrap"
                  >
                    <span>Catch Me If You Can? 🚗</span>
                  </button>
                  <p className="mt-3 text-xs text-slate-600 dark:text-[#94A3B8]">
                    Optional interactive mini-game — scroll freely anytime to explore my work.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Phase 2: Escaping Electric-Blue Sports Car */}
            <button
              ref={carNodeRef}
              type="button"
              onClick={handleCatch}
              aria-label="Electric blue sports car — click or press Enter to catch"
              style={{
                width: `${CAR_WIDTH}px`,
                height: `${CAR_HEIGHT}px`,
                opacity: phase === 'playing' ? 1 : 0,
                pointerEvents: phase === 'playing' ? 'auto' : 'none',
              }}
              className="absolute top-0 left-0 will-change-transform cursor-pointer focus-visible:ring-2 focus-visible:ring-[#22D3EE] rounded-full transition-opacity duration-150"
            >
              <svg
                viewBox="0 0 112 58"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="carBodyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#1D4ED8" />
                    <stop offset="55%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#22D3EE" />
                  </linearGradient>
                  <linearGradient id="windshieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0F172A" />
                    <stop offset="100%" stopColor="#1E293B" />
                  </linearGradient>
                  <linearGradient id="headlightBeam" x1="0%" y1="50%" x2="100%" y2="50%">
                    <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
                  </linearGradient>
                </defs>

                <ellipse cx="56" cy="31" rx="46" ry="21" fill="rgba(15, 23, 42, 0.38)" />
                <polygon points="101,15 132,7 132,23" fill="url(#headlightBeam)" />
                <polygon points="101,43 132,35 132,51" fill="url(#headlightBeam)" />

                <g fill="#0F172A" stroke="#334155" strokeWidth="1.2">
                  <rect x="20" y="3" width="18" height="8" rx="3" />
                  <rect x="74" y="3" width="18" height="8" rx="3" />
                  <rect x="20" y="47" width="18" height="8" rx="3" />
                  <rect x="74" y="47" width="18" height="8" rx="3" />
                </g>

                <g
                  ref={wheelTreadsRef}
                  stroke="#64748B"
                  strokeWidth="1.4"
                  strokeDasharray="3 3"
                >
                  <line x1="22" y1="7" x2="36" y2="7" />
                  <line x1="76" y1="7" x2="90" y2="7" />
                  <line x1="22" y1="51" x2="36" y2="51" />
                  <line x1="76" y1="51" x2="90" y2="51" />
                </g>

                <path
                  d="M14 14 C24 8, 80 8, 95 13 C103 16, 106 22, 106 29 C106 36, 103 42, 95 45 C80 50, 24 50, 14 44 C9 41, 8 35, 8 29 C8 23, 9 17, 14 14 Z"
                  fill="url(#carBodyGrad)"
                  stroke="#60A5FA"
                  strokeWidth="1.2"
                />

                <path
                  d="M72 17 L96 20 M72 41 L96 38"
                  stroke="rgba(248,250,252,0.28)"
                  strokeWidth="1"
                  strokeLinecap="round"
                />

                <rect
                  x="10"
                  y="13"
                  width="5"
                  height="32"
                  rx="2"
                  fill="#1E3A8A"
                  stroke="#60A5FA"
                  strokeWidth="0.8"
                />

                <path
                  d="M30 16 C42 13, 62 13, 74 17 C78 21, 78 37, 74 41 C62 45, 42 45, 30 42 C26 37, 26 21, 30 16 Z"
                  fill="url(#windshieldGrad)"
                  stroke="#38BDF8"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                />

                <rect
                  x="39"
                  y="19"
                  width="20"
                  height="20"
                  rx="6"
                  fill="#1D4ED8"
                  fillOpacity="0.72"
                />

                <ellipse cx="69" cy="10" rx="4" ry="2.2" fill="#3B82F6" />
                <ellipse cx="69" cy="48" rx="4" ry="2.2" fill="#3B82F6" />

                <rect x="98" y="14" width="5" height="6" rx="2" fill="#E0F2FE" />
                <rect x="98" y="38" width="5" height="6" rx="2" fill="#E0F2FE" />

                <rect x="8.5" y="16" width="2.5" height="7" rx="1" fill="#F43F5E" />
                <rect x="8.5" y="35" width="2.5" height="7" rx="1" fill="#F43F5E" />
              </svg>
            </button>

            {phase === 'playing' && (
              <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-slate-500 dark:text-[#64748B]">
                <span>
                  {reducedMotion
                    ? 'Reduced motion active — click or press Enter on the car to catch it.'
                    : isTouchDevice
                      ? touchDodgeCount > 0
                        ? `Dodged ${touchDodgeCount}x — tap directly on the car!`
                        : 'Tap directly on the sports car to catch it!'
                      : 'Tip: Corner the car smoothly or press Tab + Enter with keyboard.'}
                </span>
                <span className="font-mono tabular-nums hidden sm:inline">
                  Max speed:{' '}
                  {Math.round(
                    Math.min(
                      BASE_MAX_SPEED + catches * SPEED_STEP_PER_CATCH,
                      MAX_SPEED_LIMIT
                    ) * 22
                  )}{' '}
                  km/h
                </span>
              </div>
            )}

            {/* Phase 3: Caught Celebration Overlay */}
            <AnimatePresence>
              {phase === 'caught' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 bg-[#E6ECF5]/80 dark:bg-[#0E1525]/80 backdrop-blur-sm flex items-center justify-center p-4"
                >
                  <div className="max-w-md w-full rounded-2xl neu-surface p-6 text-center">
                    <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                      Whoa! You caught me! 🚗
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                      Looks like you&apos;ve got great reflexes! Now explore my
                      portfolio.
                    </p>
                    <p className="mt-2 font-mono text-xs text-[#0891B2] dark:text-[#22D3EE] tabular-nums">
                      Total Catches: {catches} · Next Round: Gear{' '}
                      {Math.min(catches + 1, 6)}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href="#projects"
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-xl neu-btn-primary whitespace-nowrap"
                      >
                        <span>Explore My Projects</span>
                        <ArrowDownRight className="w-4 h-4" />
                      </a>
                      <button
                        type="button"
                        onClick={handlePlayAgain}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-slate-800 dark:text-[#F8FAFC] rounded-xl neu-btn-soft whitespace-nowrap cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4 text-[#0891B2] dark:text-[#22D3EE]" />
                        <span>Play Again</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
