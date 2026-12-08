import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'motion/react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useIsDesktopFinePointer } from '../motion/config';

/* ============================================================================
   1. MAGNETIC INTERACTIVE CONTROL (Cursor-Attracting Spring Wrapper)
   ============================================================================ */

interface MagneticControlProps {
  children: ReactNode;
  className?: string;
  /** Maximum magnetic pull in pixels (kept subtle & tactile: 8-14px) */
  strength?: number;
}

export function MagneticControl({
  children,
  className = 'inline-block',
  strength = 10,
}: MagneticControlProps) {
  const reducedMotion = useReducedMotion();
  const finePointer = useIsDesktopFinePointer();
  const ref = useRef<HTMLDivElement | null>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const x = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.5 });

  const active = finePointer && !reducedMotion;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!active || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    rawX.set(relX * strength);
    rawY.set(relY * strength);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={active ? { x, y } : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ============================================================================
   2. 3D PERSPECTIVE TILT & LIQUID GLASS SPOTLIGHT SURFACE
   ============================================================================ */

interface SpotlightTiltCardProps {
  children: ReactNode;
  className?: string;
  /** Spotlight tint color in rgb triplet e.g. '82, 196, 199' */
  spotlightRgb?: string;
  spotlightAlpha?: number;
  maxTilt?: number;
}

export function SpotlightTiltCard({
  children,
  className = '',
  spotlightRgb = '82, 196, 199',
  spotlightAlpha = 0.22,
  maxTilt = 5.5,
}: SpotlightTiltCardProps) {
  const reducedMotion = useReducedMotion();
  const finePointer = useIsDesktopFinePointer();
  const ref = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);

  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24, mass: 0.6 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24, mass: 0.6 });

  const spotlightBg = useMotionTemplate`radial-gradient(340px circle at ${spotX}% ${spotY}%, rgba(${spotlightRgb}, ${spotlightAlpha}), transparent 68%)`;

  const active = finePointer && !reducedMotion;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!active || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    spotX.set(px * 100);
    spotY.set(py * 100);
    rawRotateY.set((px - 0.5) * (maxTilt * 2));
    rawRotateX.set(-(py - 0.5) * (maxTilt * 2));
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <div style={{ perspective: '1100px' }} className="h-full">
      <motion.div
        ref={ref}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          active
            ? {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
            : undefined
        }
        className={`relative overflow-hidden will-change-transform ${className}`}
      >
        {active && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlightBg }}
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="pointer-events-none absolute inset-0 z-0"
          />
        )}
        <div className="relative z-10 h-full">{children}</div>
      </motion.div>
    </div>
  );
}

/* ============================================================================
   3. CONTINUOUS EDITORIAL MARQUEE RIBBON
   Always glides smoothly in an unbroken horizontal loop (pauses on hover &
   respects prefers-reduced-motion automatically).
   ============================================================================ */

interface VelocityEditorialRibbonProps {
  items: readonly string[];
  tone?: 'dark' | 'light';
}

export function VelocityEditorialRibbon({
  items,
  tone = 'dark',
}: VelocityEditorialRibbonProps) {
  const reducedMotion = useReducedMotion();

  const renderSegment = (segmentKey: string) => (
    <div
      key={segmentKey}
      className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14"
    >
      {items.map((label, idx) => (
        <div
          key={`${segmentKey}-${label}-${idx}`}
          className="flex items-center gap-10 sm:gap-14"
        >
          <span
            className={`font-[var(--font-creative)] text-[1.55rem] tracking-normal whitespace-nowrap sm:text-[2.15rem] ${
              tone === 'dark'
                ? idx % 2 === 0
                  ? 'text-[#FFFFFF]/28'
                  : 'text-[#F4D18B]/38'
                : idx % 2 === 0
                  ? 'text-[#3A3A3A]/20'
                  : 'text-[#52C4C7]/40'
            }`}
          >
            {label}
          </span>
          <span
            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
              tone === 'dark' ? 'bg-[#52C4C7]/45' : 'bg-[#F1766F]/45'
            }`}
          />
        </div>
      ))}
    </div>
  );

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden py-5 select-none [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]"
    >
      <div
        className={`flex w-max items-center will-change-transform ${
          reducedMotion ? '' : 'animate-editorial-marquee'
        }`}
      >
        {renderSegment('a')}
        {renderSegment('b')}
      </div>
    </div>
  );
}
