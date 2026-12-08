import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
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
   3. SCROLL-VELOCITY REACTIVE KINETIC EDITORIAL RIBBON
   Shifts smoothly horizontally & tilts delicately in proportion to scroll speed.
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
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    stiffness: 180,
    damping: 32,
  });

  const x = useTransform(scrollYProgress, [0, 1], ['4%', '-14%']);
  const skewX = useTransform(smoothVelocity, [-1800, 0, 1800], [5, 0, -5]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="overflow-hidden py-5 select-none"
    >
      <motion.div
        style={reducedMotion ? undefined : { x, skewX }}
        className="flex w-max items-center gap-8 will-change-transform sm:gap-12"
      >
        {[...items, ...items].map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-8 sm:gap-12">
            <span
              className={`font-[var(--font-display)] text-[1.45rem] tracking-tight whitespace-nowrap sm:text-[2.1rem] ${
                tone === 'dark'
                  ? idx % 2 === 0
                    ? 'text-[#FFFFFF]/24'
                    : 'text-[#F4D18B]/32'
                  : idx % 2 === 0
                    ? 'text-[#3A3A3A]/18'
                    : 'text-[#52C4C7]/35'
              }`}
            >
              {label}
            </span>
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                tone === 'dark' ? 'bg-[#52C4C7]/45' : 'bg-[#F1766F]/45'
              }`}
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
