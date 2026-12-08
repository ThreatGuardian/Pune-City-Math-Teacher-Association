import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import type { TimelineMilestone } from '../content/types';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { SpotlightTiltCard } from './InteractivePrimitives';

interface StickyMilestoneDeckProps {
  milestones: readonly TimelineMilestone[];
  isDarkTheme: boolean;
}

const CARD_ACCENTS = ['#F1766F', '#52C4C7', '#F4BE58', '#F1766F', '#52C4C7'] as const;
const CARD_SPOTLIGHTS = [
  '241, 118, 111',
  '82, 196, 199',
  '244, 190, 88',
  '241, 118, 111',
  '82, 196, 199',
] as const;

function StickyMilestoneCard({
  milestone,
  index,
  total,
  isDarkTheme,
}: {
  milestone: TimelineMilestone;
  index: number;
  total: number;
  isDarkTheme: boolean;
}) {
  const reducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start 65%', 'end 20%'],
  });

  // As newer cards scroll over this sticky card, it subtly settles backward in 3D depth
  const targetScale = 1 - (total - 1 - index) * 0.025;
  const scale = useTransform(scrollYProgress, [0, 1], [1, Math.max(0.92, targetScale)]);

  const stickyTopOffset = 104 + index * 18;
  const accent = CARD_ACCENTS[index % CARD_ACCENTS.length];
  const spotlightRgb = CARD_SPOTLIGHTS[index % CARD_SPOTLIGHTS.length];

  return (
    <div
      ref={cardRef}
      style={{ top: `${stickyTopOffset}px` }}
      className="lg:sticky"
    >
      <motion.div
        style={reducedMotion ? undefined : { scale }}
        className="origin-top will-change-transform"
      >
        <SpotlightTiltCard
          spotlightRgb={spotlightRgb}
          spotlightAlpha={isDarkTheme ? 0.18 : 0.16}
          maxTilt={3.5}
          className={`rounded-[26px] p-7 transition-colors duration-500 sm:p-9 ${
            isDarkTheme
              ? 'glass-panel-dark shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]'
              : 'glass-panel-light shadow-[0_22px_54px_-24px_rgba(24,24,28,0.14)]'
          }`}
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-12 sm:items-start sm:gap-8">
            <div className="sm:col-span-4">
              <span
                aria-hidden="true"
                style={{ backgroundColor: accent }}
                className="inline-block h-[3px] w-7 rounded-full"
              />

              <p
                className={`type-accent mt-3 text-[1.4rem] transition-colors duration-500 ${
                  isDarkTheme
                    ? 'text-[#F4D18B]'
                    : 'text-[var(--color-ink-primary)]'
                }`}
              >
                {milestone.yearMarathi}
              </p>
            </div>

            <div className="sm:col-span-8">
              <h3
                className={`type-subheading text-[1.25rem] transition-colors duration-500 ${
                  isDarkTheme
                    ? 'text-[#FFFFFF]'
                    : 'text-[var(--color-ink-primary)]'
                }`}
              >
                {milestone.titleMarathi}
              </h3>
              <p
                className={`type-body mt-3 max-w-[56ch] transition-colors duration-500 ${
                  isDarkTheme
                    ? 'text-[#FFFFFF]/80'
                    : 'text-[var(--color-ink-secondary)]'
                }`}
              >
                {milestone.descriptionMarathi}
              </p>
            </div>
          </div>
        </SpotlightTiltCard>
      </motion.div>
    </div>
  );
}

/**
 * Scroll-Driven Sticky Depth Stack (Replaces flat timeline lists)
 * Each milestone pins softly while subsequent cards glide seamlessly over it
 * with subtle depth compression and cursor-reactive Apple glass reflections.
 */
export function StickyMilestoneDeck({
  milestones,
  isDarkTheme,
}: StickyMilestoneDeckProps) {
  return (
    <div className="space-y-7 sm:space-y-9">
      {milestones.map((milestone, idx) => (
        <StickyMilestoneCard
          key={milestone.id}
          milestone={milestone}
          index={idx}
          total={milestones.length}
          isDarkTheme={isDarkTheme}
        />
      ))}
    </div>
  );
}
