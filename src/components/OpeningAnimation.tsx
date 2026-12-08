import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { SITE_IDENTITY } from '../content/navigation';

export const OPENING_SESSION_KEY = 'psgam_opening_completed';

interface OpeningAnimationProps {
  /** Whether the opening animation is currently mounted & playing */
  active: boolean;
  /** True when user has prefers-reduced-motion enabled */
  reducedMotion: boolean;
  /** Called once the opening animation has transitioned into the page */
  onComplete: () => void;
}

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EASE_CURTAIN: [number, number, number, number] = [0.76, 0, 0.24, 1];
const ROTATION_ANGLE_DEG = 22.5;

/**
 * Signature 4-Stage Opening Animation (Pure CSS/SVG + Framer Motion)
 *
 * Stage 1 (0.00s - 0.55s): Single crisp vertical hairline near optical centre on #3A3A3A canvas.
 * Stage 2 (0.55s - 1.25s): Smooth clockwise rotation to 22.5° from vertical (no wobble/overshoot).
 * Stage 3 (1.18s - 2.15s): Vertically stacked Marathi words (पुणे above शहर) emerge leftwards
 *                          directly from behind the exact 22.5° angled line via a rotated mask.
 * Stage 4 (2.60s - 3.30s): Smooth transition directly into the crisp #FFFFFF page, revealing
 *                          header and content without requiring an extra click.
 */
export function OpeningAnimation({
  active,
  reducedMotion,
  onComplete,
}: OpeningAnimationProps) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!active) return;

    if (reducedMotion) {
      const quickTimer = window.setTimeout(() => {
        onComplete();
      }, 160);
      return () => window.clearTimeout(quickTimer);
    }

    setExiting(false);

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, 2550);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 3320);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [active, reducedMotion, onComplete]);

  if (!active) return null;

  if (reducedMotion) {
    return (
      <motion.div
        aria-label={`${SITE_IDENTITY.openingWords.top} ${SITE_IDENTITY.openingWords.bottom}`}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-ink-primary)]"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
      />
    );
  }

  return (
    <motion.div
      role="presentation"
      aria-label={`${SITE_IDENTITY.openingWords.top} ${SITE_IDENTITY.openingWords.bottom}`}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[var(--color-ink-primary)] select-none"
      initial={{ y: '0%' }}
      animate={{ y: exiting ? '-100%' : '0%' }}
      transition={{ duration: 0.72, ease: EASE_CURTAIN }}
    >
      {/* Subtle SAF warm sand trailing hairline during curtain lift */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-[var(--color-surface-sand)] opacity-60"
      />

      {/* Optical stage centred horizontally, with the angled line anchored at x = 60%
          so the leftward-emerging Marathi words land in balanced visual harmony */}
      <div className="relative h-[320px] w-[min(92vw,560px)] sm:h-[380px]">
        {/* Pivot point for both the rotating line and the angled reveal mask */}
        <div
          className="absolute top-1/2 left-[63%] sm:left-[58%]"
          style={{ transform: 'translate(-50%, -50%)' }}
        >
          {/* Rotated Clipping Chamber: right edge sits strictly coincident with x=0
              (the exact rotated 22.5° line), uncovering text cleanly towards the LEFT */}
          <div
            className="pointer-events-none absolute top-1/2 right-0 overflow-hidden"
            style={{
              width: 'min(62vw, 340px)',
              height: '360px',
              transformOrigin: '100% 50%',
              transform: `translateY(-50%) rotate(${ROTATION_ANGLE_DEG}deg)`,
            }}
          >
            {/* Counter-rotated inner plane keeps पुणे and शहर strictly horizontal
                while preserving the exact 22.5° diagonal right clipping boundary */}
            <div
              className="absolute top-1/2 right-0 flex flex-col items-end justify-center"
              style={{
                width: 'min(62vw, 340px)',
                height: '360px',
                transformOrigin: '100% 50%',
                transform: `translateY(-50%) rotate(${-ROTATION_ANGLE_DEG}deg)`,
              }}
            >
              {/* Top Word: पुणे — nestled closely to upper segment of the 22.5° line */}
              <div className="mb-3 pr-[14px] sm:mb-4 sm:pr-[18px]">
                <motion.span
                  className="block py-1 font-display text-[clamp(2.75rem,8vw,4.75rem)] leading-[1.18] text-[var(--color-canvas)]"
                  initial={{ x: '130%', opacity: 0 }}
                  animate={{ x: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.72,
                    delay: 1.18,
                    ease: EASE_EDITORIAL,
                  }}
                >
                  {SITE_IDENTITY.openingWords.top}
                </motion.span>
              </div>

              {/* Bottom Word: शहर — staggered below and subtly shifted left to echo the 22.5° diagonal slope */}
              <div className="pr-[50px] sm:pr-[64px]">
                <motion.span
                  className="block py-1 font-display text-[clamp(2.75rem,8vw,4.75rem)] leading-[1.18] text-[var(--color-canvas)]"
                  initial={{ x: '135%', opacity: 0 }}
                  animate={{ x: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.74,
                    delay: 1.38,
                    ease: EASE_EDITORIAL,
                  }}
                >
                  {SITE_IDENTITY.openingWords.bottom}
                </motion.span>
              </div>
            </div>
          </div>

          {/* Stage 1 & 2: Crisp SVG vertical hairline rotating clockwise to 22.5° */}
          <motion.div
            aria-hidden="true"
            className="relative flex items-center justify-center"
            initial={{ rotate: 0 }}
            animate={{ rotate: ROTATION_ANGLE_DEG }}
            transition={{
              duration: 0.7,
              delay: 0.52,
              ease: EASE_EDITORIAL,
            }}
          >
            <motion.svg
              width="4"
              height="270"
              viewBox="0 0 4 270"
              fill="none"
              className="h-[220px] w-[4px] sm:h-[270px]"
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{
                duration: 0.5,
                delay: 0.05,
                ease: EASE_EDITORIAL,
              }}
              style={{ transformOrigin: '50% 50%' }}
            >
              <line
                x1="2"
                y1="0"
                x2="2"
                y2="270"
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            </motion.svg>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
