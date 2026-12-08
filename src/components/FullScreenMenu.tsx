import { useEffect, useRef, useState, type RefObject } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { NAVIGATION_ROUTES, SITE_IDENTITY } from '../content/navigation';
import {
  EASE_EDITORIAL,
  EASE_SURFACE,
  MOTION_DURATION,
  useIsDesktopFinePointer,
} from '../motion/config';

interface FullScreenMenuProps {
  open: boolean;
  onClose: () => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
  reducedMotion: boolean;
}

/**
 * Full-Screen Editorial Navigation Menu
 *
 * - Smooth full-screen charcoal (#3A3A3A) expansion echoing the opening composition.
 * - Staggered reveal for all 8 Marathi destinations.
 * - Pointer-fine hover arrow & horizontal shift interactions (guarded for touch).
 * - Keyboard focus trap, Escape-to-close, body scroll lock, and clean focus return.
 */
export function FullScreenMenu({
  open,
  onClose,
  triggerRef,
  reducedMotion,
}: FullScreenMenuProps) {
  const { pathname } = useLocation();
  const isDesktopPointer = useIsDesktopFinePointer();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Close menu automatically when route changes
  useEffect(() => {
    if (open) onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Body scroll lock, Escape handling, and keyboard focus trap
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      firstLinkRef.current?.focus();
    }, 80);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !containerRef.current) return;

      const focusable = containerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const triggerEl = triggerRef.current;

      if (event.shiftKey) {
        if (document.activeElement === first) {
          event.preventDefault();
          (triggerEl ?? last).focus();
        } else if (document.activeElement === triggerEl) {
          event.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          event.preventDefault();
          (triggerEl ?? first).focus();
        } else if (document.activeElement === triggerEl) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus();
    };
  }, [open, onClose, triggerRef]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="fullscreen-editorial-menu"
          ref={containerRef}
          role="dialog"
          aria-modal="true"
          aria-label="मुख्य संपादकीय नेव्हिगेशन मेनू"
          data-surface="dark"
          className="fixed inset-0 z-30 flex flex-col overflow-y-auto bg-[var(--color-ink-primary)] text-[var(--color-canvas)]"
          initial={
            reducedMotion
              ? { opacity: 0 }
              : { clipPath: 'inset(0% 0% 100% 0%)', opacity: 1 }
          }
          animate={
            reducedMotion
              ? { opacity: 1 }
              : { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
          }
          exit={
            reducedMotion
              ? { opacity: 0 }
              : { clipPath: 'inset(0% 0% 100% 0%)', opacity: 1 }
          }
          transition={{
            duration: reducedMotion ? 0.15 : MOTION_DURATION.curtain,
            ease: EASE_SURFACE,
          }}
        >
          {/* Main Editorial Menu Grid */}
          <div className="editorial-container flex flex-1 flex-col justify-between pt-[88px] pb-10 sm:pt-[116px] sm:pb-14">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              {/* Primary 8-Page Marathi Editorial Index */}
              <nav
                aria-label="सर्व पाने"
                className="lg:col-span-8"
              >
                <ul className="divide-y divide-[var(--color-canvas)]/14 border-t border-b border-[var(--color-canvas)]/14">
                  {NAVIGATION_ROUTES.map((item, idx) => {
                    const isActive = pathname === item.path;
                    const isDimmed =
                      isDesktopPointer && hoveredId !== null && hoveredId !== item.id;

                    return (
                      <motion.li
                        key={item.id}
                        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reducedMotion ? undefined : { opacity: 0, y: 8 }}
                        transition={{
                          duration: 0.36,
                          delay: reducedMotion ? 0 : 0.1 + idx * 0.04,
                          ease: EASE_EDITORIAL,
                        }}
                      >
                        <Link
                          ref={idx === 0 ? firstLinkRef : undefined}
                          to={item.path}
                          aria-current={isActive ? 'page' : undefined}
                          onMouseEnter={() => {
                            if (isDesktopPointer) setHoveredId(item.id);
                          }}
                          onMouseLeave={() => setHoveredId(null)}
                          onFocus={() => {
                            if (isDesktopPointer) setHoveredId(item.id);
                          }}
                          onBlur={() => setHoveredId(null)}
                          className={`group flex min-h-[56px] items-baseline justify-between gap-4 py-3.5 transition-opacity duration-200 sm:min-h-[68px] sm:py-4 ${
                            isDimmed ? 'opacity-45' : 'opacity-100'
                          }`}
                        >
                          <span className="flex items-baseline gap-4 sm:gap-7">
                            <span className="type-accent w-8 shrink-0 text-[var(--color-surface-sand)] tabular-nums">
                              {item.indexMarathi}
                            </span>
                            <span
                              className={`font-display text-[clamp(1.45rem,3.1vw,2.5rem)] leading-[1.26] transition-transform duration-200 group-hover:translate-x-2 ${
                                isActive
                                  ? 'text-[var(--color-brand-teal)]'
                                  : 'text-[var(--color-canvas)] group-hover:text-[var(--color-surface-sand)]'
                              }`}
                            >
                              {item.labelMarathi}
                            </span>
                          </span>

                          <span className="flex items-center gap-3 shrink-0">
                            {isActive && (
                              <span className="hidden text-[0.8rem] text-[var(--color-brand-teal)] sm:inline">
                                सध्याचे पान
                              </span>
                            )}
                            <ArrowRight
                              aria-hidden="true"
                              className={`h-5 w-5 transition-transform duration-200 ${
                                isActive
                                  ? 'text-[var(--color-brand-teal)] translate-x-0'
                                  : 'text-[var(--color-brand-coral)] -translate-x-1 opacity-60 group-hover:translate-x-1 group-hover:opacity-100'
                              }`}
                              strokeWidth={1.5}
                            />
                          </span>
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              {/* Editorial Institutional Context Margin (Verified Facts Only) */}
              <motion.aside
                aria-label="संस्था संदर्भ"
                className="flex flex-col justify-between gap-8 lg:col-span-4 lg:border-l lg:border-[var(--color-canvas)]/12 lg:pl-12"
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0 }}
                transition={{
                  duration: 0.4,
                  delay: reducedMotion ? 0 : 0.24,
                  ease: EASE_EDITORIAL,
                }}
              >
                <div className="space-y-6">
                  <div>
                    <p className="font-heading text-[1.2rem] leading-[1.5] text-[var(--color-canvas)]">
                      {SITE_IDENTITY.nameMarathi}
                    </p>
                    <p className="mt-1.5 text-[0.875rem] text-[var(--color-canvas)]/70">
                      {SITE_IDENTITY.nameEnglish}
                    </p>
                  </div>

                  <div className="border-t border-[var(--color-canvas)]/12 pt-6">
                    <p className="text-[0.85rem] text-[var(--color-surface-sand)]">
                      संलग्न मूळ संस्था
                    </p>
                    <p className="mt-2 text-[0.95rem] leading-[1.7] text-[var(--color-canvas)]/90">
                      {SITE_IDENTITY.parentNameMarathi}
                    </p>
                    <a
                      href={SITE_IDENTITY.parentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-[0.875rem] text-[var(--color-brand-teal)] transition-colors duration-200 hover:text-[var(--color-surface-sand)]"
                    >
                      <span>mgam.co.in</span>
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.5} />
                    </a>
                  </div>
                </div>

                <div className="border-t border-[var(--color-canvas)]/12 pt-5 text-[0.825rem] text-[var(--color-canvas)]/60">
                  <span>कीबोर्ड शॉर्टकट · Esc दाबून मेनू बंद करा</span>
                </div>
              </motion.aside>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
