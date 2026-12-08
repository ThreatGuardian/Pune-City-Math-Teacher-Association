import { useRef, type ReactNode } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import {
  EASE_EDITORIAL,
  EASE_UI,
  MOTION_DURATION,
  VIEWPORT_ONCE,
  useIsCompactViewport,
  useIsDesktopFinePointer,
} from './config';

/* ============================================================================
   1. MARATHI HEADING REVEAL (Zero-Clip Devanagari-Safe Motion)
   ============================================================================ */

interface MaskedHeadingProps {
  as?: 'h1' | 'h2' | 'h3';
  id?: string;
  className?: string;
  children: ReactNode;
  /** Play immediately on mount (used for above-the-fold Hero & PageIntro) */
  immediate?: boolean;
  delay?: number;
}

/**
 * Reveals Marathi display/section typography cleanly with zero overflow-hidden
 * clipping so Devanagari matras, velantis, ukars, and shirorekha strokes are
 * always 100% visible across every viewport and scroll position.
 */
export function MaskedHeading({
  as = 'h1',
  id,
  className = '',
  children,
  immediate = false,
  delay = 0,
}: MaskedHeadingProps) {
  const reducedMotion = useReducedMotion();
  const compact = useIsCompactViewport();

  const Tag = as === 'h1' ? motion.h1 : as === 'h2' ? motion.h2 : motion.h3;

  if (reducedMotion) {
    const StaticTag = as;
    return (
      <StaticTag id={id} className={className}>
        {children}
      </StaticTag>
    );
  }

  return (
    <Tag
      id={id}
      className={className}
      initial={{ y: compact ? 10 : 18, opacity: 0 }}
      {...(immediate
        ? { animate: { y: 0, opacity: 1 } }
        : {
            whileInView: { y: 0, opacity: 1 },
            viewport: { once: true, amount: 0.05 },
          })}
      transition={{
        duration: compact ? MOTION_DURATION.reveal : MOTION_DURATION.heading,
        delay,
        ease: EASE_EDITORIAL,
      }}
    >
      {children}
    </Tag>
  );
}

/* ============================================================================
   2. ARCHITECTURAL HAIRLINE DRAW (ScaleX Left-to-Right)
   ============================================================================ */

interface HairlineDrawProps {
  className?: string;
  immediate?: boolean;
  delay?: number;
}

export function HairlineDraw({
  className = '',
  immediate = false,
  delay = 0,
}: HairlineDrawProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div aria-hidden="true" className={className} />;
  }

  return (
    <motion.div
      aria-hidden="true"
      className={`origin-left ${className}`}
      initial={{ scaleX: 0 }}
      {...(immediate
        ? { animate: { scaleX: 1 } }
        : {
            whileInView: { scaleX: 1 },
            viewport: VIEWPORT_ONCE,
          })}
      transition={{
        duration: MOTION_DURATION.hairline,
        delay,
        ease: EASE_EDITORIAL,
      }}
    />
  );
}

/* ============================================================================
   3. SCROLL-TRIGGERED EDITORIAL SECTION & STAGGER REVEALS
   ============================================================================ */

interface EditorialRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function EditorialReveal({
  children,
  className = '',
  delay = 0,
  immediate = false,
}: EditorialRevealProps) {
  const reducedMotion = useReducedMotion();
  const compact = useIsCompactViewport();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const yOffset = compact ? 10 : 18;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: yOffset }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : {
            whileInView: { opacity: 1, y: 0 },
            viewport: VIEWPORT_ONCE,
          })}
      transition={{
        duration: MOTION_DURATION.reveal,
        delay,
        ease: EASE_EDITORIAL,
      }}
    >
      {children}
    </motion.div>
  );
}

interface EditorialStaggerItemProps {
  children: ReactNode;
  index: number;
  className?: string;
  staggerStep?: number;
  maxDelay?: number;
}

export function EditorialStaggerItem({
  children,
  index,
  className = '',
  staggerStep = 0.06,
  maxDelay = 0.24,
}: EditorialStaggerItemProps) {
  const reducedMotion = useReducedMotion();
  const compact = useIsCompactViewport();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const delay = Math.min(index * staggerStep, maxDelay);

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: compact ? 8 : 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: MOTION_DURATION.reveal,
        delay,
        ease: EASE_EDITORIAL,
      }}
    >
      {children}
    </motion.div>
  );
}

/* ============================================================================
   4. EDITORIAL PHOTOGRAPHIC REVEAL (Clip-Path + Restrained Zoom-Out + Caption)
   ============================================================================ */

interface EditorialImageRevealProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: ReactNode;
  className?: string;
  frameClassName?: string;
  imgClassName?: string;
  /**
   * LCP-safe mode for primary above-the-fold Hero photography:
   * paints visible immediately (opacity 1) while settling scale 1.05 -> 1.0.
   */
  priority?: boolean;
  delay?: number;
}

export function EditorialImageReveal({
  src,
  alt,
  width,
  height,
  caption,
  className = '',
  frameClassName = 'overflow-hidden border border-[var(--color-border-hairline)] bg-[var(--color-surface-subtle)]',
  imgClassName = 'aspect-[16/10] w-full object-cover',
  priority = false,
  delay = 0,
}: EditorialImageRevealProps) {
  const reducedMotion = useReducedMotion();
  const compact = useIsCompactViewport();

  if (reducedMotion) {
    return (
      <figure className={className}>
        <div className={frameClassName}>
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            referrerPolicy="no-referrer"
            fetchPriority={priority ? 'high' : undefined}
            loading={priority ? 'eager' : 'lazy'}
            className={imgClassName}
          />
        </div>
        {caption}
      </figure>
    );
  }

  return (
    <figure className={className}>
      <motion.div
        className={frameClassName}
        initial={
          priority
            ? { clipPath: 'inset(0% 0% 5% 0%)' }
            : compact
              ? { opacity: 0 }
              : { clipPath: 'inset(0% 0% 14% 0%)', opacity: 0.4 }
        }
        {...(priority
          ? { animate: { clipPath: 'inset(0% 0% 0% 0%)' } }
          : {
              whileInView: compact
                ? { opacity: 1 }
                : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 },
              viewport: VIEWPORT_ONCE,
            })}
        transition={{
          duration: MOTION_DURATION.image,
          delay,
          ease: EASE_EDITORIAL,
        }}
      >
        <motion.img
          src={src}
          alt={alt}
          width={width}
          height={height}
          referrerPolicy="no-referrer"
          fetchPriority={priority ? 'high' : undefined}
          loading={priority ? 'eager' : 'lazy'}
          className={imgClassName}
          initial={{ scale: compact ? 1.02 : 1.06 }}
          {...(priority
            ? { animate: { scale: 1 } }
            : {
                whileInView: { scale: 1 },
                viewport: VIEWPORT_ONCE,
              })}
          transition={{
            duration: MOTION_DURATION.image + 0.14,
            delay,
            ease: EASE_EDITORIAL,
          }}
        />
      </motion.div>

      {caption && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          {...(priority
            ? { animate: { opacity: 1, y: 0 } }
            : {
                whileInView: { opacity: 1, y: 0 },
                viewport: VIEWPORT_ONCE,
              })}
          transition={{
            duration: 0.42,
            delay: delay + 0.18,
            ease: EASE_EDITORIAL,
          }}
        >
          {caption}
        </motion.div>
      )}
    </figure>
  );
}

/* ============================================================================
   5. SUBTLE DESKTOP-ONLY BOUNDED IMAGE PARALLAX (±18px Glide)
   ============================================================================ */

interface ParallaxFrameProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: ReactNode;
  className?: string;
  frameClassName?: string;
  imgClassName?: string;
  /** Maximum vertical glide in pixels (strictly bounded, default 16px) */
  distance?: number;
}

export function ParallaxFrame({
  src,
  alt,
  width,
  height,
  caption,
  className = '',
  frameClassName = 'overflow-hidden border border-[var(--color-border-hairline)] bg-[var(--color-surface-subtle)]',
  imgClassName = 'w-full object-cover',
  distance = 16,
}: ParallaxFrameProps) {
  const reducedMotion = useReducedMotion();
  const isDesktopPointer = useIsDesktopFinePointer();
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);
  const enableParallax = isDesktopPointer && !reducedMotion;

  return (
    <figure className={className}>
      <div ref={containerRef} className={frameClassName}>
        {enableParallax ? (
          <motion.img
            src={src}
            alt={alt}
            width={width}
            height={height}
            referrerPolicy="no-referrer"
            loading="lazy"
            style={{ y, scale: 1.07 }}
            className={`${imgClassName} will-change-transform`}
          />
        ) : (
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            referrerPolicy="no-referrer"
            loading="lazy"
            className={imgClassName}
          />
        )}
      </div>
      {caption}
    </figure>
  );
}

/* ============================================================================
   6. STICKY EDITORIAL TIMELINE WITH SCROLL-DRAWN TEAL SVG SPINE
   ============================================================================ */

interface EditorialTimelineProps {
  leftColumn: ReactNode;
  children: ReactNode;
  leftColSpanClass?: string;
  rightColSpanClass?: string;
}

/**
 * Editorial two-column historical narrative container:
 * - On desktop (`lg:`), left introduction pins cleanly (`lg:sticky lg:top-28`).
 * - Right milestone track features a hairline `#EEEEEE` vertical guide overlaid
 *   with a scroll-drawn `#52C4C7` (SAF Teal) SVG spine (`pathLength`).
 * - On mobile/tablet and `prefers-reduced-motion`, collapses to static vertical flow.
 */
export function EditorialTimeline({
  leftColumn,
  children,
  leftColSpanClass = 'lg:col-span-4',
  rightColSpanClass = 'lg:col-span-8',
}: EditorialTimelineProps) {
  const reducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 75%', 'end 60%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
      <div className={`${leftColSpanClass} lg:sticky lg:top-28 lg:self-start`}>
        {leftColumn}
      </div>

      <div ref={trackRef} className={`${rightColSpanClass} relative pl-6 sm:pl-8`}>
        {/* Hairline SVG Timeline Spine (Base #EEEEEE + Scroll-Drawn Teal #52C4C7) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 2 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute top-0 left-0 h-full w-[2px]"
        >
          <line
            x1="1"
            y1="0"
            x2="1"
            y2="100"
            stroke="var(--color-border-strong)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          {!reducedMotion && (
            <motion.line
              x1="1"
              y1="0"
              x2="1"
              y2="100"
              stroke="var(--color-brand-teal)"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              style={{ pathLength: smoothProgress }}
            />
          )}
        </svg>

        {children}
      </div>
    </div>
  );
}

/* ============================================================================
   7. SUBTLE READING PROGRESS LINE (2px SAF Deep Teal Hairline Under Header)
   ============================================================================ */

interface ReadingProgressBarProps {
  visible: boolean;
}

export function ReadingProgressBar({ visible }: ReadingProgressBarProps) {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    restDelta: 0.001,
  });

  if (!visible || reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-[64px] right-0 left-0 z-30 h-[2px] sm:top-[76px]"
    >
      <motion.div
        className="h-full w-full origin-left bg-[var(--color-brand-teal-deep)]"
        style={{ scaleX }}
      />
    </div>
  );
}

/* ============================================================================
   8. ACCESSIBLE EDITORIAL DISCLOSURE (Smooth Accordion / Detail Panel)
   ============================================================================ */

interface EditorialDisclosureProps {
  id: string;
  isOpen: boolean;
  className?: string;
  children: ReactNode;
}

export function EditorialDisclosure({
  id,
  isOpen,
  className = '',
  children,
}: EditorialDisclosureProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    if (!isOpen) return null;
    return (
      <div id={id} className={className}>
        {children}
      </div>
    );
  }

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          id={id}
          key={id}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{
            height: { duration: MOTION_DURATION.disclosure, ease: EASE_EDITORIAL },
            opacity: { duration: 0.22, ease: EASE_UI },
          }}
          className="overflow-hidden"
        >
          <div className={className}>{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ============================================================================
   9. RESTRAINED EDITORIAL ROUTE TRANSITION
   ============================================================================ */

interface PageTransitionProps {
  routeKey: string;
  children: ReactNode;
}

export function PageTransition({ routeKey, children }: PageTransitionProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <>{children}</>;
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={routeKey}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{
          duration: MOTION_DURATION.pageEnter,
          ease: EASE_EDITORIAL,
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
