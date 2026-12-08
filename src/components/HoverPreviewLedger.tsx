import { useRef, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ActivityEntry } from '../content/types';
import { getPhotoById } from '../content/gallery';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { EASE_EDITORIAL, useIsDesktopFinePointer } from '../motion/config';

interface HoverPreviewLedgerProps {
  activities: readonly ActivityEntry[];
}

/**
 * Codrops / Awwwards "Peek-a-Boo" Interactive Hover Preview Ledger
 *
 * - Hovering any programme title dims non-hovered siblings for editorial focus,
 *   glides the active title horizontally with an animated directional arrow,
 *   and floats a framed Unsplash photograph smoothly tracking cursor coordinates
 *   with damped spring inertia.
 * - On touch/mobile viewports, tapping smoothly expands the editorial preview.
 */
export function HoverPreviewLedger({ activities }: HoverPreviewLedgerProps) {
  const reducedMotion = useReducedMotion();
  const finePointer = useIsDesktopFinePointer();
  const stageRef = useRef<HTMLDivElement | null>(null);

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [expandedMobileId, setExpandedMobileId] = useState<string | null>(
    activities[0]?.id ?? null,
  );

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawTilt = useMotionValue(0);
  const lastClientX = useRef(0);

  const previewX = useSpring(rawX, { stiffness: 210, damping: 26, mass: 0.55 });
  const previewY = useSpring(rawY, { stiffness: 210, damping: 26, mass: 0.55 });
  const previewTilt = useSpring(rawTilt, { stiffness: 180, damping: 22 });

  const enableFloatingPreview = finePointer && !reducedMotion;

  const handleStageMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!enableFloatingPreview || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const dx = e.clientX - lastClientX.current;
    lastClientX.current = e.clientX;

    // Position the floating framed preview elegantly offset from cursor
    rawX.set(Math.min(rect.width - 280, Math.max(24, x + 28)));
    rawY.set(Math.max(0, y - 105));
    rawTilt.set(Math.max(-5, Math.min(5, dx * 0.25)));
  };

  const activeActivity =
    hoveredIndex !== null ? activities[hoveredIndex] : null;
  const activePhoto = activeActivity?.photoId
    ? getPhotoById(activeActivity.photoId)
    : undefined;

  return (
    <div
      ref={stageRef}
      onMouseMove={handleStageMouseMove}
      onMouseLeave={() => {
        setHoveredIndex(null);
        rawTilt.set(0);
      }}
      className="relative"
    >
      {/* Floating Cursor-Tracking Documentary Photo Plaque (Desktop Fine Pointer) */}
      {enableFloatingPreview && (
        <AnimatePresence>
          {activePhoto && hoveredIndex !== null && (
            <motion.div
              key="peek-floating-stage"
              aria-hidden="true"
              style={{
                x: previewX,
                y: previewY,
                rotate: previewTilt,
              }}
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              className="pointer-events-none absolute top-0 left-0 z-30 hidden w-[268px] overflow-hidden rounded-[20px] p-2 glass-nav-dark lg:block"
            >
              <div className="overflow-hidden rounded-[13px]">
                <motion.img
                  key={activePhoto.id}
                  src={activePhoto.src}
                  alt=""
                  referrerPolicy="no-referrer"
                  initial={{ scale: 1.08, opacity: 0.5 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.36, ease: EASE_EDITORIAL }}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div className="mt-2 flex items-center justify-between px-1.5 pb-0.5 text-[0.74rem]">
                <span className="truncate text-[#FFFFFF]/88">
                  {activeActivity?.categoryMarathi}
                </span>
                {activePhoto.yearMarathi && (
                  <span className="shrink-0 text-[#F4D18B] tabular-nums">
                    {activePhoto.yearMarathi}
                  </span>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {/* Kinetic Focus-Dimming Typographic Rows */}
      <div className="space-y-3">
        {activities.map((activity, idx) => {
          const isHovered = hoveredIndex === idx;
          const someoneElseHovered = hoveredIndex !== null && !isHovered;
          const isMobileExpanded = expandedMobileId === activity.id;
          const photo = activity.photoId ? getPhotoById(activity.photoId) : undefined;

          return (
            <motion.div
              key={activity.id}
              onMouseEnter={() => setHoveredIndex(idx)}
              onFocus={() => setHoveredIndex(idx)}
              onClick={() =>
                setExpandedMobileId((prev) =>
                  prev === activity.id ? null : activity.id,
                )
              }
              animate={{
                opacity: someoneElseHovered ? 0.42 : 1,
              }}
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              className="group relative rounded-[22px] p-6 transition-colors duration-300 cursor-pointer sm:p-7"
            >
              {/* Sliding Liquid Glass Hover Highlight */}
              {isHovered && (
                <motion.div
                  layoutId={reducedMotion ? undefined : 'mgam-ledger-glass'}
                  aria-hidden="true"
                  className="glass-panel-dark pointer-events-none absolute inset-0 -z-10 rounded-[22px]"
                  transition={{
                    type: 'spring',
                    stiffness: 340,
                    damping: 32,
                  }}
                />
              )}

              {/* Subtle Rest Surface on Mobile / Unhovered */}
              {!isHovered && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-20 rounded-[22px] bg-white/[0.035]"
                />
              )}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-center sm:gap-8">
                <div className="sm:col-span-5">
                  <div className="flex items-center gap-3">
                    <span className="type-accent text-[0.95rem] text-[#F4D18B] tabular-nums">
                      ०{idx + 1}
                    </span>
                    <span className="type-meta text-[#52C4C7]">
                      {activity.categoryMarathi}
                      {activity.locationMarathi
                        ? ` · ${activity.locationMarathi}`
                        : ''}
                    </span>
                  </div>

                  <motion.h4
                    animate={
                      reducedMotion
                        ? undefined
                        : { x: isHovered ? 10 : 0 }
                    }
                    transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
                    className="type-subheading mt-2 text-[1.2rem] text-[#FFFFFF] sm:text-[1.35rem]"
                  >
                    {activity.titleMarathi}
                  </motion.h4>
                </div>

                <p className="type-body text-[#FFFFFF]/78 sm:col-span-6">
                  {activity.descriptionMarathi}
                </p>

                <div className="hidden justify-end sm:col-span-1 sm:flex">
                  <Link
                    to="/activities"
                    aria-label={`${activity.titleMarathi} — सविस्तर पहा`}
                    onClick={(e) => e.stopPropagation()}
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 ${
                      isHovered
                        ? 'border-[#F4D18B] bg-[#F4D18B] text-[#1B1C20] scale-105'
                        : 'border-white/16 text-white/70'
                    }`}
                  >
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                  </Link>
                </div>
              </div>

              {/* Touch / Mobile Inline Expandable Photo Peek */}
              {photo && (
                <AnimatePresence initial={false}>
                  {isMobileExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
                      className="overflow-hidden lg:hidden"
                    >
                      <div className="mt-4 overflow-hidden rounded-[14px]">
                        <img
                          src={photo.src}
                          alt={photo.altMarathi}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="aspect-[16/9] w-full object-cover"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
