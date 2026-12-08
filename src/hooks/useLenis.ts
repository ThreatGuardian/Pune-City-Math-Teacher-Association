import { createContext, useContext, useEffect, useRef, type RefObject } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const LenisContext = createContext<RefObject<Lenis | null>>({
  current: null,
});

export function useLenisInstance() {
  return useContext(LenisContext);
}

/**
 * Smooth scrolling via Lenis synchronized with GSAP ScrollTrigger.
 * - Automatically disabled when `prefers-reduced-motion: reduce` is active.
 * - Pauses cleanly when `locked` is true (during opening animation or full-screen menu).
 */
export function useLenis(locked: boolean, reducedMotion: boolean) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.12,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.45,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    let rafId = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };

    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (locked) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [locked]);

  return lenisRef;
}
