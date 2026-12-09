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

function useIsDesktopHeaderVisible(): boolean {
  const [isDesktopHeader, setIsDesktopHeader] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(min-width: 768px)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 768px)');
    setIsDesktopHeader(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setIsDesktopHeader(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isDesktopHeader;
}

/**
 * Full-Screen Editorial Navigation Menu
 *
 * - Smooth full-screen charcoal (#3A3A3A) expansion echoing the opening composition.
 * - Fits cleanly inside the dynamic viewport (`100dvh`) with zero internal scrollbars.
 * - Keeps `मुख्यपृष्ठ` accessible in the menu and hides desktop-header links on
 *   `>= 768px` while keeping all destinations accessible on mobile.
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
  const isDesktopHeaderVisible = useIsDesktopHeaderVisible();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const visibleMenuItems = NAVIGATION_ROUTES.filter((item) => {
    if (isDesktopHeaderVisible && item.inPrimaryHeader) return false;
    return true;
  });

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
          className="menu-viewport-shell fixed inset-x-0 top-0 z-30 flex flex-col overflow-hidden bg-[var(--color-ink-primary)] text-[var(--color-canvas)]"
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
          <div className="editorial-container menu-inner-stage flex min-h-0 flex-1 flex-col">
            <div className="grid min-h-0 flex-1 grid-cols-1 content-between gap-4 sm:gap-6 lg:grid-cols-12 lg:content-center lg:items-center lg:gap-14">
              {/* Primary Marathi Editorial Index */}
              <nav
                aria-label="सर्व पाने"
                className="lg:col-span-8"
              >
                <ul className="divide-y divide-[var(--color-canvas)]/14 border-t border-b border-[var(--color-canvas)]/14">
                  {visibleMenuItems.map((item, idx) => {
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
                          className={`menu-nav-link group flex min-h-[44px] items-baseline justify-between gap-3 py-2 transition-opacity duration-200 sm:min-h-[54px] sm:py-2.5 lg:min-h-[68px] lg:py-4 ${isDimmed ? 'opacity-45' : 'opacity-100'
                            }`}
                        >
                          <span
                            className={`menu-nav-label min-w-0 font-display text-[clamp(1.1rem,3vw,2.35rem)] leading-[1.24] transition-transform duration-200 group-hover:translate-x-2 ${isActive
                              ? 'text-[var(--color-brand-teal)]'
                              : 'text-[var(--color-canvas)] group-hover:text-[var(--color-surface-sand)]'
                              }`}
                          >
                            {item.labelMarathi}
                          </span>

                          <span className="flex shrink-0 items-center gap-3">
                            {isActive && (
                              <span className="hidden text-[0.8rem] text-[var(--color-brand-teal)] sm:inline">
                                सध्याचे पान
                              </span>
                            )}
                            <ArrowRight
                              aria-hidden="true"
                              className={`h-4 w-4 transition-transform duration-200 sm:h-5 sm:w-5 ${isActive
                                ? 'translate-x-0 text-[var(--color-brand-teal)]'
                                : '-translate-x-1 text-[var(--color-brand-coral)] opacity-60 group-hover:translate-x-1 group-hover:opacity-100'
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
                className="flex flex-col justify-center lg:col-span-4 lg:border-l lg:border-[var(--color-canvas)]/12 lg:pl-12"
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0 }}
                transition={{
                  duration: 0.4,
                  delay: reducedMotion ? 0 : 0.24,
                  ease: EASE_EDITORIAL,
                }}
              >
                <div className="menu-aside-stack space-y-2.5 sm:space-y-4 lg:space-y-6">
                  <div>
                    <p className="font-heading text-[0.98rem] leading-[1.42] text-[var(--color-canvas)] sm:text-[1.12rem] lg:text-[1.2rem]">
                      {SITE_IDENTITY.nameMarathi}
                    </p>
                    <p className="mt-0.5 text-[0.76rem] leading-[1.4] text-[var(--color-canvas)]/70 sm:mt-1 sm:text-[0.84rem] lg:text-[0.875rem]">
                      {SITE_IDENTITY.nameEnglish}
                    </p>
                  </div>

                  <div className="menu-aside-affiliation border-t border-[var(--color-canvas)]/12 pt-2.5 sm:pt-4 lg:pt-6">
                    <p className="text-[0.76rem] text-[var(--color-surface-sand)] sm:text-[0.82rem] lg:text-[0.85rem]">
                      संलग्न मूळ संस्था
                    </p>
                    <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 lg:mt-2 lg:block">
                      <p className="text-[0.86rem] leading-[1.5] text-[var(--color-canvas)]/90 sm:text-[0.92rem] lg:text-[0.95rem] lg:leading-[1.7]">
                        {SITE_IDENTITY.parentNameMarathi}
                      </p>
                      <a
                        href={SITE_IDENTITY.parentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[0.82rem] text-[var(--color-brand-teal)] transition-colors duration-200 hover:text-[var(--color-surface-sand)] lg:mt-3 lg:text-[0.875rem]"
                      >
                        <span>mgam.co.in</span>
                        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 lg:h-4 lg:w-4" strokeWidth={1.5} />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.aside>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
