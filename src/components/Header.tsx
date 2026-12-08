import { useEffect, useState, type RefObject } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { PRIMARY_HEADER_LINKS, SITE_IDENTITY } from '../content/navigation';
import { EASE_EDITORIAL } from '../motion/config';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useScrollTheme } from '../theme/scrollTheme';
import { Monogram } from './Monogram';

interface HeaderProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
  menuTriggerRef: RefObject<HTMLButtonElement | null>;
}

/**
 * Floating Apple-Grade Liquid Glass Navigation Bar
 *
 * - Detached floating translucent capsule that subtly contracts and increases
 *   depth on scroll with smooth editorial spring physics.
 * - Seamlessly cross-fades between Light Liquid Glass and Smoked Dark Glass
 *   as the user scrolls through the middle dark theme chapters.
 * - Sliding glass hover/active indicator across primary Marathi links.
 * - Zero bottom static line and zero blue progress continuation bar.
 */
export function Header({ menuOpen, onToggleMenu, menuTriggerRef }: HeaderProps) {
  const { pathname } = useLocation();
  const reducedMotion = useReducedMotion();
  const { isDarkTheme } = useScrollTheme();
  const [scrolled, setScrolled] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const darkAppearance = menuOpen || isDarkTheme;

  return (
    <header
      data-surface={darkAppearance ? 'dark' : 'light'}
      className="pointer-events-none fixed inset-x-0 top-3.5 z-40 flex justify-center px-3 sm:top-5 sm:px-6"
    >
      <motion.div
        layout={!reducedMotion}
        initial={reducedMotion ? false : { opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
        className={`pointer-events-auto flex w-full items-center justify-between gap-4 rounded-full transition-[max-width,padding,background-color,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          menuOpen
            ? 'max-w-[1260px] border border-transparent bg-transparent px-4 py-2 sm:px-6'
            : scrolled
              ? `max-w-[920px] px-4 py-1.5 sm:px-6 sm:py-2 ${
                  darkAppearance ? 'glass-nav-dark' : 'glass-nav-light'
                }`
              : `max-w-[1220px] px-5 py-2 sm:px-7 sm:py-2.5 ${
                  darkAppearance ? 'glass-nav-dark' : 'glass-nav-light'
                }`
        }`}
      >
        {/* ZONE 1: Single-element Marathi Monogram (पु.श.) */}
        <Link
          to="/"
          onClick={() => {
            if (menuOpen) onToggleMenu();
          }}
          aria-label={`${SITE_IDENTITY.nameMarathi} — मुख्यपृष्ठ`}
          className="relative z-50 inline-flex min-h-[42px] shrink-0 items-center whitespace-nowrap py-0.5 transition-opacity duration-200 hover:opacity-75"
        >
          <Monogram tone={darkAppearance ? 'light' : 'dark'} size="md" />
        </Link>

        {/* ZONE 2: Primary Marathi Navigation Links with Fluid Sliding Glass Pill */}
        {!menuOpen && (
          <nav
            aria-label="प्राथमिक नेव्हिगेशन"
            onMouseLeave={() => setHoveredId(null)}
            className="hidden md:flex items-center gap-1"
          >
            {PRIMARY_HEADER_LINKS.map((link) => {
              const isActive = pathname === link.path;
              const isHighlighted = hoveredId === link.id || (hoveredId === null && isActive);

              return (
                <Link
                  key={link.id}
                  to={link.path}
                  aria-current={isActive ? 'page' : undefined}
                  onMouseEnter={() => setHoveredId(link.id)}
                  onFocus={() => setHoveredId(link.id)}
                  onBlur={() => setHoveredId(null)}
                  className={`relative inline-flex min-h-[40px] shrink-0 items-center whitespace-nowrap rounded-full px-4 py-1.5 text-[0.935rem] font-normal transition-colors duration-300 ${
                    darkAppearance
                      ? isActive
                        ? 'text-[#FFFFFF]'
                        : 'text-[#FFFFFF]/82 hover:text-[#FFFFFF]'
                      : isActive
                        ? 'text-[var(--color-ink-primary)]'
                        : 'text-[var(--color-ink-nav)]/80 hover:text-[var(--color-ink-primary)]'
                  }`}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId={reducedMotion ? undefined : 'floating-nav-pill'}
                      aria-hidden="true"
                      className={`absolute inset-0 -z-10 rounded-full transition-colors duration-300 ${
                        darkAppearance
                          ? 'bg-white/14 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]'
                          : 'bg-[#3A3A3A]/[0.075] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]'
                      }`}
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                        mass: 0.7,
                      }}
                    />
                  )}
                  <span className="relative z-10">
                    {link.shortHeaderLabel ?? link.labelMarathi}
                  </span>
                </Link>
              );
            })}
          </nav>
        )}

        {/* ZONE 3: Morphing Hamburger -> Close Menu Action */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            ref={menuTriggerRef}
            type="button"
            onClick={onToggleMenu}
            aria-expanded={menuOpen}
            aria-controls="fullscreen-editorial-menu"
            aria-label={menuOpen ? 'मेनू बंद करा' : 'मुख्य मेनू उघडा'}
            className={`relative z-50 inline-flex h-[42px] w-[42px] items-center justify-center rounded-full transition-colors duration-250 cursor-pointer ${
              darkAppearance
                ? 'text-[#FFFFFF] hover:bg-white/12'
                : 'text-[var(--color-ink-primary)] hover:bg-[#3A3A3A]/[0.07]'
            }`}
          >
            <span className="relative flex h-[13px] w-[22px] flex-col items-end justify-between">
              <motion.span
                aria-hidden="true"
                className="block h-[1.5px] w-[22px] origin-center rounded-full bg-current"
                animate={
                  menuOpen
                    ? { y: 5.75, rotate: 45 }
                    : { y: 0, rotate: 0 }
                }
                transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              />
              <motion.span
                aria-hidden="true"
                className="block h-[1.5px] origin-center rounded-full bg-current"
                animate={
                  menuOpen
                    ? { y: -5.75, rotate: -45, width: 22 }
                    : { y: 0, rotate: 0, width: 15 }
                }
                transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              />
            </span>
          </button>
        </div>
      </motion.div>
    </header>
  );
}
