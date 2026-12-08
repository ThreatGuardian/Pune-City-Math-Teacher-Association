import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto } from '../content/types';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { EASE_EDITORIAL, MOTION_DURATION } from '../motion/config';

interface LightboxProps {
  photos: readonly GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

/**
 * Accessible Editorial Full-Screen Photographic Lightbox
 *
 * - Keyboard ArrowLeft / ArrowRight navigation and Escape-to-close.
 * - Choreographed open/close settle and directional sibling slide-crossfade.
 * - Body scroll lock while open and clean focus return.
 * - Preserves honest Marathi caption, event name, and MGAM/Pune attribution.
 */
export function Lightbox({
  photos,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxProps) {
  const reducedMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);

  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;
  const activePhoto = isOpen ? photos[activeIndex] : null;

  const goNext = () => {
    if (activeIndex === null) return;
    setDirection(1);
    onNavigate((activeIndex + 1) % photos.length);
  };

  const goPrev = () => {
    if (activeIndex === null) return;
    setDirection(-1);
    onNavigate((activeIndex - 1 + photos.length) % photos.length);
  };

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowRight' && activeIndex !== null) {
        event.preventDefault();
        setDirection(1);
        onNavigate((activeIndex + 1) % photos.length);
      } else if (event.key === 'ArrowLeft' && activeIndex !== null) {
        event.preventDefault();
        setDirection(-1);
        onNavigate((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen, activeIndex, photos.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && activePhoto && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.eventTitleMarathi}
          data-surface="dark"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#141518]/88 text-[var(--color-canvas)] backdrop-blur-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.05 : 0.28, ease: EASE_EDITORIAL }}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          {/* Top Floating Glass Bar */}
          <div className="editorial-container flex h-[76px] items-center justify-between gap-4">
            <div className="glass-panel-dark inline-flex items-center gap-3 rounded-full px-5 py-2 text-[0.875rem] text-[var(--color-surface-sand)] tabular-nums">
              <span>
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(photos.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span className="truncate text-[var(--color-canvas)]/88">
                {activePhoto.eventTitleMarathi}
              </span>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="छायाचित्र बंद करा"
              className="glass-panel-dark inline-flex h-[44px] w-[44px] items-center justify-center rounded-full text-[var(--color-canvas)] transition-colors duration-200 hover:bg-white/15 hover:text-[var(--color-surface-sand)] cursor-pointer"
            >
              <X aria-hidden="true" className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>

          {/* Central Framed Photograph with Directional Crossfade */}
          <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-6 sm:px-14">
            {photos.length > 1 && (
              <button
                type="button"
                onClick={goPrev}
                aria-label="मागील छायाचित्र"
                className="glass-panel-dark group absolute left-3 z-10 inline-flex h-[46px] w-[46px] items-center justify-center rounded-full text-[var(--color-canvas)] transition-colors duration-200 hover:bg-white/15 hover:text-[var(--color-surface-sand)] sm:left-6 cursor-pointer"
              >
                <ChevronLeft
                  aria-hidden="true"
                  className="h-6 w-6 transition-transform duration-200 group-hover:-translate-x-0.5"
                  strokeWidth={1.5}
                />
              </button>
            )}

            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={activePhoto.id}
                className="flex max-h-[68vh] max-w-[1040px] flex-col items-center"
                initial={
                  reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * 24, scale: 0.98 }
                }
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={
                  reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * -18, scale: 0.985 }
                }
                transition={{
                  duration: reducedMotion ? 0.05 : MOTION_DURATION.disclosure,
                  ease: EASE_EDITORIAL,
                }}
              >
                <img
                  src={activePhoto.src}
                  alt={activePhoto.altMarathi}
                  width={activePhoto.width}
                  height={activePhoto.height}
                  referrerPolicy="no-referrer"
                  className="max-h-[62vh] w-auto max-w-full rounded-[14px] object-contain shadow-[0_24px_70px_-20px_rgba(0,0,0,0.75)]"
                />
              </motion.figure>
            </AnimatePresence>

            {photos.length > 1 && (
              <button
                type="button"
                onClick={goNext}
                aria-label="पुढील छायाचित्र"
                className="glass-panel-dark group absolute right-3 z-10 inline-flex h-[46px] w-[46px] items-center justify-center rounded-full text-[var(--color-canvas)] transition-colors duration-200 hover:bg-white/15 hover:text-[var(--color-surface-sand)] sm:right-6 cursor-pointer"
              >
                <ChevronRight
                  aria-hidden="true"
                  className="h-6 w-6 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                />
              </button>
            )}
          </div>

          {/* Bottom Caption & Attribution */}
          <div className="pb-6 pt-3">
            <div className="editorial-container flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`caption-${activePhoto.id}`}
                  className="max-w-[76ch]"
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reducedMotion ? 0.05 : 0.24, ease: EASE_EDITORIAL }}
                >
                  <p className="text-[0.975rem] leading-[1.7] text-[var(--color-canvas)]">
                    {activePhoto.captionMarathi}
                  </p>
                  {activePhoto.yearMarathi && (
                    <p className="mt-1 text-[0.825rem] text-[#F4D18B] tabular-nums">
                      {activePhoto.yearMarathi}
                    </p>
                  )}
                </motion.div>
              </AnimatePresence>
              <p className="shrink-0 text-[0.8rem] text-[var(--color-canvas)]/55">
                ← / → · Esc
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
