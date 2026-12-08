import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getPhotoById } from '../content/gallery';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { EASE_EDITORIAL } from '../motion/config';

export interface IdentityPillarItem {
  readonly index: string;
  readonly title: string;
  readonly description: string;
}

interface KineticIdentityPanelsProps {
  pillars: readonly IdentityPillarItem[];
}

const PILLAR_VISUALS = [
  {
    photoId: 'book-math-board',
    accentColor: '#52C4C7',
    route: '/about',
    actionLabel: 'उद्दिष्टे व भूमिका पहा',
  },
  {
    photoId: 'mgam-sabha-4',
    accentColor: '#F1766F',
    route: '/activities',
    actionLabel: 'उपक्रम व कार्यशाळा पहा',
  },
  {
    photoId: 'book-exam-prep',
    accentColor: '#F4BE58',
    route: '/examinations',
    actionLabel: 'परीक्षा प्रणाली पहा',
  },
] as const;

/**
 * Kinetic Expanding Editorial Accordion (Codrops / Awwwards Morphing Columns)
 *
 * Replaces static 3-column grid cards with fluid spring-expanding architectural
 * panels: hovering, focusing, or tapping any pillar gracefully expands it to
 * dominate the horizontal canvas while compressing sibling panels and revealing
 * full Marathi editorial prose + a veiled documentary photographic backdrop.
 */
export function KineticIdentityPanels({ pillars }: KineticIdentityPanelsProps) {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <div
      className="mt-14 flex flex-col gap-4 lg:mt-20 lg:h-[430px] lg:flex-row lg:gap-5"
      role="region"
      aria-label="मंडळाचे प्रमुख स्तंभ"
    >
      {pillars.map((pillar, idx) => {
        const isActive = activeIndex === idx;
        const visual = PILLAR_VISUALS[idx] ?? PILLAR_VISUALS[0];
        const photo = getPhotoById(visual.photoId);

        return (
          <motion.article
            key={pillar.index}
            layout={!reducedMotion}
            onMouseEnter={() => setActiveIndex(idx)}
            onFocus={() => setActiveIndex(idx)}
            onClick={() => setActiveIndex(idx)}
            animate={
              reducedMotion
                ? undefined
                : {
                    flexGrow: isActive ? 2.45 : 0.9,
                  }
            }
            transition={{
              duration: 0.56,
              ease: EASE_EDITORIAL,
            }}
            style={{ flexBasis: 0 }}
            className={`group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-[28px] p-7 transition-shadow duration-500 cursor-pointer sm:p-8 lg:min-h-0 ${
              isActive
                ? 'glass-panel-sand shadow-[0_26px_64px_-24px_rgba(58,44,16,0.28)]'
                : 'glass-panel-light hover:shadow-[0_18px_42px_-20px_rgba(24,24,28,0.16)]'
            }`}
          >
            {/* Veiled Documentary Photography Peek (Reveals softly on active panel) */}
            {photo && (
              <motion.div
                aria-hidden="true"
                animate={{
                  opacity: isActive ? 0.16 : 0.03,
                  scale: isActive ? 1.03 : 1.12,
                }}
                transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
                className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
              >
                <img
                  src={photo.src}
                  alt=""
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#FCF7EA]/92 via-[#FCF7EA]/55 to-[#FCF7EA]/75" />
              </motion.div>
            )}

            {/* Top Index + Interactive Accent Bar */}
            <div className="relative z-10 flex items-center gap-3">
              <motion.span
                aria-hidden="true"
                animate={{
                  width: isActive ? 36 : 14,
                  backgroundColor: visual.accentColor,
                }}
                transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
                className="block h-[3px] rounded-full"
              />
              <span className="type-accent text-[var(--color-ink-primary)] tabular-nums">
                {pillar.index}
              </span>
            </div>

            {/* Bottom Dynamic Content Area */}
            <div className="relative z-10 mt-8">
              <motion.h3
                layout={!reducedMotion ? 'position' : false}
                className={`font-[var(--font-heading)] leading-[1.42] text-[var(--color-ink-primary)] transition-all duration-400 ${
                  isActive
                    ? 'text-[1.45rem] sm:text-[1.7rem]'
                    : 'text-[1.18rem] sm:text-[1.28rem]'
                }`}
              >
                {pillar.title}
              </motion.h3>

              {/* Smoothly revealed full Marathi elaboration */}
              <motion.div
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0.72,
                  height: isActive ? 'auto' : 'auto',
                }}
                transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
                className="mt-3 overflow-hidden"
              >
                <p
                  className={`type-body max-w-[46ch] text-[var(--color-ink-primary)]/90 transition-all duration-300 ${
                    isActive ? 'line-clamp-none' : 'line-clamp-3 lg:line-clamp-2'
                  }`}
                >
                  {pillar.description}
                </p>

                <motion.div
                  initial={false}
                  animate={{
                    opacity: isActive ? 1 : 0,
                    y: isActive ? 0 : 10,
                    pointerEvents: isActive ? 'auto' : 'none',
                  }}
                  transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                  className={`mt-5 ${isActive ? 'block' : 'hidden lg:block'}`}
                >
                  <Link
                    to={visual.route}
                    tabIndex={isActive ? 0 : -1}
                    onClick={(e) => e.stopPropagation()}
                    className="editorial-link group/link inline-flex items-center gap-1.5 text-[0.9rem] font-medium text-[var(--color-ink-primary)]"
                  >
                    <span>{visual.actionLabel}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      strokeWidth={1.7}
                    />
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
