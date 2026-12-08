import { useEffect, useState } from 'react';

/**
 * Motion Design System — Centralized Timing & Easing Tokens
 *
 * Calibrated for an editorial Marathi institutional publication:
 * - Zero bounce, zero spring overshoot, zero distracting micro-jitter.
 * - All scroll & hover enhancements downgrade gracefully on touch viewports
 *   and under `prefers-reduced-motion: reduce`.
 */

export const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_SURFACE: [number, number, number, number] = [0.76, 0, 0.24, 1];
export const EASE_UI: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const MOTION_DURATION = {
  ui: 0.22,
  disclosure: 0.32,
  pageExit: 0.18,
  pageEnter: 0.34,
  reveal: 0.56,
  heading: 0.62,
  curtain: 0.54,
  image: 0.72,
  hairline: 0.65,
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.14 as const,
};

/**
 * True only on desktop-class viewports with a fine pointer (mouse/trackpad).
 * Used to guard desktop-only parallax glide and hover-dimming choreography.
 */
export function useIsDesktopFinePointer(): boolean {
  const [matches, setMatches] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
    const onChange = (event: MediaQueryListEvent) => setMatches(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return matches;
}

/**
 * True on compact/mobile viewports (< 768px) to tighten vertical reveal travel
 * and simplify scroll choreography for touch reading.
 */
export function useIsCompactViewport(): boolean {
  const [compact, setCompact] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(max-width: 767px)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (event: MediaQueryListEvent) => setCompact(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return compact;
}
