import { useEffect, useRef, useState, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  SCROLL_TIMELINE_ENTRIES,
  getPhotoById,
  type ScrollTimelineEntry,
} from '../content/gallery';
import { useLenisInstance } from '../hooks/useLenis';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { MaskedHeading } from '../motion/primitives';

gsap.registerPlugin(ScrollTrigger);

/**
 * Generous angular separation (degrees) between consecutive nodes around the
 * left-centered half-circle dial so nodes never feel crowded.
 */
const STEP_ANGLE_DEG = 34;

/**
 * Cross-Section GSAP ScrollTrigger Orchestrator
 *
 * Coordinates dynamic structural layout shifts and Light <-> Dark canvas
 * transitions across the Homepage in lockstep with the ScrollTimeline runway.
 */
export function useSectionScrollOrchestrator(options: {
  pageRef: RefObject<HTMLElement | null>;
  reducedMotion: boolean;
  onDarkThemeChange: (isDark: boolean) => void;
  refreshDeps?: readonly unknown[];
}) {
  const { pageRef, reducedMotion, onDarkThemeChange, refreshDeps = [] } =
    options;
  const darkCallbackRef = useRef(onDarkThemeChange);
  darkCallbackRef.current = onDarkThemeChange;

  useEffect(() => {
    const root = pageRef.current;
    if (!root || typeof window === 'undefined') return;

    if (reducedMotion) {
      root.style.backgroundColor = '#ffffff';
      darkCallbackRef.current(false);
      return;
    }

    const mm = gsap.matchMedia();

    // 1. Light -> Dark -> Light canvas transition across middle chapters
    const themeCtx = gsap.context(() => {
      const darkZone = root.querySelector<HTMLElement>('[data-st-dark-zone]');
      if (!darkZone) return;

      const themeTl = gsap.timeline({
        scrollTrigger: {
          trigger: darkZone,
          start: 'top 84%',
          end: 'bottom 24%',
          scrub: 0.35,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            darkCallbackRef.current(
              self.progress > 0.045 && self.progress < 0.94,
            );
          },
          onLeave: () => darkCallbackRef.current(false),
          onLeaveBack: () => darkCallbackRef.current(false),
        },
      });

      themeTl
        .fromTo(
          root,
          { backgroundColor: '#ffffff' },
          { backgroundColor: '#1b1c20', duration: 0.08, ease: 'none' },
          0,
        )
        .to(
          root,
          { backgroundColor: '#1b1c20', duration: 0.84, ease: 'none' },
          0.08,
        )
        .to(
          root,
          { backgroundColor: '#ffffff', duration: 0.08, ease: 'none' },
          0.92,
        );
    }, root);

    // 2. Desktop structural layout shifts across Hero, Identity, Activities & Contribution
    mm.add('(min-width: 1024px)', () => {
      const heroWrap = root.querySelector<HTMLElement>('[data-st-hero-wrap]');
      const heroFrame = root.querySelector<HTMLElement>('[data-st-hero-frame]');
      const heroImg = root.querySelector<HTMLElement>('[data-st-hero-img]');
      const heroCaption = root.querySelector<HTMLElement>(
        '[data-st-hero-caption]',
      );

      if (heroWrap && heroFrame) {
        const heroTl = gsap.timeline({
          scrollTrigger: {
            trigger: heroWrap,
            start: 'top 86%',
            end: 'bottom 18%',
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        });
        heroTl.fromTo(
          heroFrame,
          { scale: 0.955 },
          { scale: 1.032, ease: 'none' },
          0,
        );
        if (heroImg) {
          heroTl.fromTo(heroImg, { y: -18 }, { y: 22, ease: 'none' }, 0);
        }
        if (heroCaption) {
          heroTl.fromTo(heroCaption, { x: 0 }, { x: 46, ease: 'none' }, 0);
        }
      }

      const identitySec = root.querySelector<HTMLElement>(
        '[data-st-identity-section]',
      );
      const idLeft = root.querySelector<HTMLElement>('[data-st-identity-left]');
      const idRight = root.querySelector<HTMLElement>(
        '[data-st-identity-right]',
      );
      const idDeck = root.querySelector<HTMLElement>('[data-st-identity-deck]');

      if (identitySec) {
        const idTl = gsap.timeline({
          scrollTrigger: {
            trigger: identitySec,
            start: 'top 90%',
            end: 'top 26%',
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });
        if (idLeft) {
          idTl.fromTo(idLeft, { x: -54 }, { x: 0, ease: 'power2.out' }, 0);
        }
        if (idRight) {
          idTl.fromTo(idRight, { x: 54 }, { x: 0, ease: 'power2.out' }, 0);
        }
        if (idDeck) {
          idTl.fromTo(
            idDeck,
            { y: 48, scale: 0.93 },
            { y: 0, scale: 1, ease: 'power2.out' },
            0.05,
          );
        }
      }

      const entrySec = root.querySelector<HTMLElement>(
        '[data-st-entry-section]',
      );
      const entryLeft = root.querySelector<HTMLElement>('[data-st-entry-left]');
      const entryRight = root.querySelector<HTMLElement>(
        '[data-st-entry-right]',
      );
      const unfoldCards = root.querySelectorAll<HTMLElement>(
        '[data-st-unfold-card]',
      );

      if (entrySec) {
        const entryTl = gsap.timeline({
          scrollTrigger: {
            trigger: entrySec,
            start: 'top 90%',
            end: 'top 22%',
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        });
        if (entryLeft) {
          entryTl.fromTo(
            entryLeft,
            { x: -48 },
            { x: 0, ease: 'power2.out' },
            0,
          );
        }
        if (entryRight) {
          entryTl.fromTo(
            entryRight,
            { x: 48 },
            { x: 0, ease: 'power2.out' },
            0,
          );
        }
        if (unfoldCards[0]) {
          entryTl.fromTo(
            unfoldCards[0],
            { x: 74, rotate: -2.2 },
            { x: 0, rotate: 0, ease: 'power2.out' },
            0,
          );
        }
        if (unfoldCards[1]) {
          entryTl.fromTo(
            unfoldCards[1],
            { x: -74, y: -24, rotate: 2.2 },
            { x: 0, y: 0, rotate: 0, ease: 'power2.out' },
            0,
          );
        }
        if (unfoldCards[2]) {
          entryTl.fromTo(
            unfoldCards[2],
            { y: 52, scale: 0.93 },
            { y: 0, scale: 1, ease: 'power2.out' },
            0,
          );
        }
      }

      const exitSec = root.querySelector<HTMLElement>('[data-st-exit-section]');
      const exitFrieze = root.querySelector<HTMLElement>(
        '[data-st-exit-frieze]',
      );
      const exitFolios = root.querySelectorAll<HTMLElement>(
        '[data-st-exit-folio]',
      );

      if (exitSec) {
        const exitTl = gsap.timeline({
          scrollTrigger: {
            trigger: exitSec,
            start: 'top 86%',
            end: 'bottom 42%',
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        });
        if (exitFrieze) {
          exitTl.fromTo(
            exitFrieze,
            { scale: 0.92 },
            { scale: 1.015, ease: 'none' },
            0,
          );
        }
        if (exitFolios[0]) {
          exitTl.fromTo(
            exitFolios[0],
            { x: 52, y: 32 },
            { x: 0, y: 0, ease: 'power2.out' },
            0.12,
          );
        }
        if (exitFolios[1]) {
          exitTl.fromTo(
            exitFolios[1],
            { y: 48 },
            { y: 0, ease: 'power2.out' },
            0.12,
          );
        }
        if (exitFolios[2]) {
          exitTl.fromTo(
            exitFolios[2],
            { x: -52, y: 62 },
            { x: 0, y: 0, ease: 'power2.out' },
            0.12,
          );
        }
      }
    });

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 140);

    return () => {
      window.clearTimeout(refreshTimer);
      mm.revert();
      themeCtx.revert();
      darkCallbackRef.current(false);
    };
  }, [pageRef, reducedMotion]);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 240);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...refreshDeps, reducedMotion]);
}

/**
 * ScrollTimeline — Centered Left Half-Circle Dial + Orbital Photo Showcase
 *
 * - Dedicated section heading sits cleanly ABOVE the sticky stage with generous
 *   whitespace so heading text never overlaps the circle or photographs.
 * - Large, vertically centered half-circle anchored on the left edge (~30% screen
 *   width) with wide 34° node spacing and clean minimal index jewels (no clutter
 *   inside the circle).
 * - Right side displays compact, well-spaced documentary photographs with only a
 *   concise 1–2 word Marathi node heading + subtle date above each frame (zero
 *   description boxes, zero view-photo buttons, zero corner counter stamps).
 * - Scrolling down or up smoothly rotates the dial while each photograph rotates
 *   along the matching arc, gradually scaling down as it recedes and scaling smoothly
 *   into view as the next node arrives.
 */
export function ScrollTimeline() {
  const reducedMotion = useReducedMotion();
  const lenisRef = useLenisInstance();

  const runwayRef = useRef<HTMLDivElement | null>(null);
  const wheelRef = useRef<HTMLDivElement | null>(null);
  const tickRingRef = useRef<HTMLDivElement | null>(null);
  const stampRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const photoImgRefs = useRef<(HTMLImageElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);

  const count = SCROLL_TIMELINE_ENTRIES.length;
  const lastIndex = count - 1;
  const activeEntry: ScrollTimelineEntry =
    SCROLL_TIMELINE_ENTRIES[activeIndex] ?? SCROLL_TIMELINE_ENTRIES[0];

  const jumpToStamp = (targetIdx: number) => {
    const runway = runwayRef.current;
    if (!runway) return;
    const clamped = Math.max(0, Math.min(lastIndex, targetIdx));
    const runwayTop = runway.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(runway.offsetHeight - window.innerHeight, 1);
    const targetY = runwayTop + (clamped / Math.max(lastIndex, 1)) * scrollable;

    const lenis = lenisRef.current;
    if (lenis && !reducedMotion) {
      lenis.scrollTo(targetY, {
        duration: 1.0,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      window.scrollTo({
        top: targetY,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    const runway = runwayRef.current;
    if (!runway) return;

    const state = { current: 0, target: 0 };
    let lastReportedIndex = -1;

    const renderDialAndSlides = (f: number) => {
      // 1. Rotate the large left-centered half-circle wheel smoothly with scroll
      const wheelAngle = -f * STEP_ANGLE_DEG;
      if (wheelRef.current) {
        wheelRef.current.style.transform = `translate3d(0, -50%, 0) rotate(${wheelAngle.toFixed(3)}deg)`;
      }
      if (tickRingRef.current) {
        tickRingRef.current.style.transform = `translate3d(0, -50%, 0) rotate(${(wheelAngle * 0.45).toFixed(3)}deg)`;
      }

      for (let i = 0; i < count; i++) {
        // 2. Smooth angular prominence for each rim node on the half-circle
        const stampEl = stampRefs.current[i];
        if (stampEl) {
          const d = i - f;
          const absD = Math.abs(d);
          const stampOpacity = Math.max(0.14, 1 - absD * 0.34);
          stampEl.style.opacity = stampOpacity.toFixed(3);
        }

        // 3. Orbital rotation + smooth scale-down with balanced gap between prev & next photos
        const slideEl = slideRefs.current[i];
        if (!slideEl) continue;

        const d = i - f;
        const absD = Math.abs(d);

        if (absD > 1.45) {
          slideEl.style.visibility = 'hidden';
          slideEl.style.opacity = '0';
          slideEl.style.pointerEvents = 'none';
          continue;
        }

        const clampedAbs = Math.min(absD, 1.35);
        // Balanced vertical arc spacing (46svh) so adjacent compact photos maintain ideal breathing room
        const translateYVh = d * 46;
        // Gentle orbital curve tracing the left half-circle geometry
        const translateXVw = -Math.pow(clampedAbs, 1.35) * 4.8;
        // Rotate gently in the exact rotation direction of the left wheel
        const rotateDeg = d * 10;
        // Smoothly scale down receding photo (1.0 -> 0.72) and scale up incoming photo
        const cardScale = Math.max(0.7, 1 - clampedAbs * 0.26);
        const opacity = Math.max(0, 1 - Math.pow(clampedAbs, 1.2) * 0.82);
        const soft = Math.max(0, clampedAbs - 0.25) / 0.75;
        const blurPx = soft * 5;

        slideEl.style.visibility = 'visible';
        slideEl.style.opacity = opacity.toFixed(3);
        slideEl.style.zIndex = String(Math.round(30 - clampedAbs * 20));
        slideEl.style.pointerEvents = absD < 0.4 ? 'auto' : 'none';
        slideEl.style.transform = `translate3d(${translateXVw.toFixed(2)}vw, calc(-50% + ${translateYVh.toFixed(2)}svh), 0) rotate(${rotateDeg.toFixed(2)}deg) scale(${cardScale.toFixed(4)})`;
        slideEl.style.filter =
          blurPx > 0.15 ? `blur(${blurPx.toFixed(2)}px)` : 'none';

        const imgEl = photoImgRefs.current[i];
        if (imgEl) {
          const innerScale = 1 + clampedAbs * 0.07;
          imgEl.style.transform = `scale(${innerScale.toFixed(4)})`;
        }
      }

      const nearest = Math.max(0, Math.min(lastIndex, Math.round(f)));
      if (nearest !== lastReportedIndex) {
        lastReportedIndex = nearest;
        setActiveIndex(nearest);
      }
    };

    const st = ScrollTrigger.create({
      trigger: runway,
      start: 'top top',
      end: 'bottom bottom',
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        state.target = self.progress * lastIndex;
      },
      onRefresh: (self) => {
        state.target = self.progress * lastIndex;
        state.current = state.target;
        renderDialAndSlides(state.current);
      },
    });

    state.target = st.progress * lastIndex;
    state.current = state.target;
    renderDialAndSlides(state.current);

    const onTick = (_time: number, deltaTime: number) => {
      const dt = Math.min(deltaTime / 1000, 0.05);
      const lerpAlpha = 1 - Math.exp(-11 * dt);
      const diff = state.target - state.current;
      if (Math.abs(diff) > 0.00025) {
        state.current += diff * lerpAlpha;
        renderDialAndSlides(state.current);
      } else if (state.current !== state.target) {
        state.current = state.target;
        renderDialAndSlides(state.current);
      }
    };

    gsap.ticker.add(onTick);

    return () => {
      gsap.ticker.remove(onTick);
      st.kill();
    };
  }, [reducedMotion, count, lastIndex]);

  // Accessible static list strictly for prefers-reduced-motion users
  if (reducedMotion) {
    return (
      <section
        aria-labelledby="home-photo-timeline-heading"
        className="relative py-20 sm:py-28"
      >
        <div className="editorial-container relative z-10">
          <MaskedHeading
            as="h1"
            id="home-photo-timeline-heading"
            className="type-section-h1 text-[#FFFFFF]"
          >
            छायाचित्र कालक्रम
          </MaskedHeading>

          <ol className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {SCROLL_TIMELINE_ENTRIES.map((entry) => {
              const photo = getPhotoById(entry.photoId);
              return (
                <li key={entry.id} className="space-y-3">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="type-subheading text-[#FFFFFF]">
                      {entry.shortTitleMarathi}
                    </h3>
                    <span
                      className="type-kalam text-[0.86rem] tabular-nums"
                      style={{ color: entry.accentColor }}
                    >
                      {entry.monthYearMarathi}
                    </span>
                  </div>
                  {photo && (
                    <div className="aspect-[16/10] overflow-hidden rounded-[20px] border border-white/12 bg-[#22242C]">
                      <img
                        src={photo.src}
                        alt={photo.altMarathi}
                        width={photo.width}
                        height={photo.height}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="home-photo-timeline-heading"
      className="relative pt-24 pb-8 sm:pt-32 sm:pb-12"
    >
      {/* Dedicated Section Heading Block ABOVE the Animation Stage (Zero Overlap) */}
      <div className="editorial-container relative z-20 mb-10 sm:mb-14">
        <MaskedHeading
          as="h1"
          id="home-photo-timeline-heading"
          className="type-section-h1 text-[#FFFFFF]"
        >
          छायाचित्र कालक्रम
        </MaskedHeading>
      </div>

      {/* Tall Scroll Runway Hosting the Centered Full-Viewport Orbital Stage */}
      <div
        ref={runwayRef}
        className="relative"
        style={{ height: `${count * 66}vh` }}
      >
        <div
          className="sticky top-0 h-[100svh] w-full overflow-hidden"
          style={
            {
              // Larger half-circle spanning ~30% of screen width, centered dead-middle on the left edge
              '--dial-r': 'clamp(165px, min(29vw, 43svh), 395px)',
            } as React.CSSProperties
          }
        >
          {/* ================================================================
              LEFT ~30% — LARGE CENTERED HALF-CIRCLE DIAL (CLEAN MINIMAL NODES)
              ================================================================ */}
          <div
            aria-label="कालक्रम वर्तुळाकार मापक"
            className="pointer-events-none absolute inset-y-0 left-0 z-20"
            style={{ width: 'calc(var(--dial-r) + 48px)' }}
          >
            {/* Outer Semicircle Arc Rim */}
            <div
              aria-hidden="true"
              className="absolute top-1/2 left-0 rounded-full border border-white/18 bg-gradient-to-r from-[#232630]/50 via-[#1F2129]/22 to-transparent"
              style={{
                width: 'calc(var(--dial-r) * 2)',
                height: 'calc(var(--dial-r) * 2)',
                transform: 'translate(-50%, -50%)',
              }}
            />

            {/* Subtle Concentric Inner Calibration Circle */}
            <div
              aria-hidden="true"
              className="absolute top-1/2 left-0 rounded-full border border-dashed border-white/10"
              style={{
                width: 'calc(var(--dial-r) * 1.46)',
                height: 'calc(var(--dial-r) * 1.46)',
                transform: 'translate(-50%, -50%)',
              }}
            />

            {/* Delicate Rotating Calibration Ticks along Rim */}
            <div
              ref={tickRingRef}
              aria-hidden="true"
              className="absolute top-1/2 left-0 will-change-transform"
              style={{
                width: 0,
                height: 0,
                transform: 'translate3d(0, -50%, 0)',
              }}
            >
              {Array.from({ length: 36 }).map((_, tickIdx) => (
                <span
                  key={tickIdx}
                  className="absolute top-0 left-0 block h-[1px] origin-left bg-white/15"
                  style={{
                    width: tickIdx % 3 === 0 ? '11px' : '5px',
                    transform: `rotate(${tickIdx * 10 - 180}deg) translateX(calc(var(--dial-r) - 13px))`,
                  }}
                />
              ))}
            </div>

            {/* Active Horizontal Pointer Connecting Half-Circle -> Active Node Heading & Photo */}
            <div
              aria-hidden="true"
              className="absolute top-1/2 left-0 flex items-center"
              style={{
                transform: 'translate(var(--dial-r), -50%)',
              }}
            >
              <span
                className="block h-[2px] w-7 rounded-full transition-colors duration-300 sm:w-12 lg:w-16"
                style={{ backgroundColor: activeEntry.accentColor }}
              />
              <span
                className="block h-1.5 w-1.5 rounded-full transition-colors duration-300"
                style={{ backgroundColor: activeEntry.accentColor }}
              />
            </div>

            {/* Rotating Wheel Housing All 8 Wide-Spaced Stamps (Minimal Numeral + Jewel Only) */}
            <div
              ref={wheelRef}
              className="absolute top-1/2 left-0 will-change-transform"
              style={{
                width: 0,
                height: 0,
                transform: 'translate3d(0, -50%, 0)',
              }}
            >
              {SCROLL_TIMELINE_ENTRIES.map((entry, idx) => {
                const isActive = idx === activeIndex;
                const spokeAngle = idx * STEP_ANGLE_DEG;

                return (
                  <button
                    key={entry.id}
                    ref={(el) => {
                      stampRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => jumpToStamp(idx)}
                    aria-current={isActive ? 'step' : undefined}
                    aria-label={`${entry.shortTitleMarathi} — ${entry.monthYearMarathi}`}
                    className="pointer-events-auto absolute top-0 left-0 flex origin-left cursor-pointer items-center justify-end text-right will-change-transform focus:outline-none"
                    style={{
                      width: 'var(--dial-r)',
                      transform: `translateY(-50%) rotate(${spokeAngle}deg)`,
                    }}
                  >
                    {/* Minimal Index & Year Inside Rim — Uncluttered & Airy */}
                    <span className="mr-4 flex items-baseline gap-2 sm:mr-6">
                      <span
                        className="type-kalam text-[0.95rem] leading-none tabular-nums transition-colors duration-250 sm:text-[1.15rem]"
                        style={{
                          color: isActive
                            ? entry.accentColor
                            : 'rgba(255,255,255,0.62)',
                        }}
                      >
                        {entry.indexMarathi}
                      </span>
                      <span
                        className={`hidden text-[0.78rem] tabular-nums transition-colors duration-250 md:inline ${
                          isActive ? 'text-[#FFFFFF]/88' : 'text-[#FFFFFF]/38'
                        }`}
                      >
                        {entry.yearGroupMarathi}
                      </span>
                    </span>

                    {/* Node Jewel Precisely Centered on the Half-Circle Perimeter */}
                    <span
                      aria-hidden="true"
                      className="relative flex h-4 w-4 shrink-0 items-center justify-center rounded-full border bg-[#1B1C20] transition-transform duration-300 sm:h-5 sm:w-5"
                      style={{
                        borderColor: isActive
                          ? entry.accentColor
                          : 'rgba(255,255,255,0.32)',
                        transform: isActive
                          ? 'translateX(50%) scale(1.24)'
                          : 'translateX(50%) scale(0.92)',
                      }}
                    >
                      <span
                        className="h-2 w-2 rounded-full transition-colors duration-300"
                        style={{
                          backgroundColor: isActive
                            ? entry.accentColor
                            : 'rgba(255,255,255,0.42)',
                        }}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ================================================================
              RIGHT STAGE — COMPACT ROTATING & SCALING PHOTOGRAPHS
              Only the short 1-2 word Marathi node heading + subtle Month Year
              above each photograph (no description box, no view button, no
              right-edge stamps, ideal spacing between prev & next frames).
              ================================================================ */}
          <div
            className="absolute inset-y-0 right-0 z-10"
            style={{
              left: 'calc(var(--dial-r) + clamp(38px, 6.5vw, 108px))',
              paddingRight: 'clamp(20px, 5vw, 80px)',
            }}
          >
            <div className="relative h-full w-full">
              {SCROLL_TIMELINE_ENTRIES.map((entry, idx) => {
                const photo = getPhotoById(entry.photoId);

                return (
                  <div
                    key={entry.id}
                    ref={(el) => {
                      slideRefs.current[idx] = el;
                    }}
                    className="absolute top-1/2 left-0 w-full max-w-[440px] origin-left will-change-transform sm:max-w-[480px] lg:max-w-[530px]"
                  >
                    {/* Ultra-Clean 1–2 Word Node Heading + Month/Year Above Photo */}
                    <div className="mb-2.5 flex items-baseline justify-between gap-4 px-1 sm:mb-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="inline-block h-[2.5px] w-5 rounded-full"
                          style={{ backgroundColor: entry.accentColor }}
                        />
                        <h3 className="type-subheading text-[1.12rem] text-[#FFFFFF] sm:text-[1.32rem]">
                          {entry.shortTitleMarathi}
                        </h3>
                      </div>

                      <span
                        className="type-kalam shrink-0 text-[0.86rem] tabular-nums sm:text-[0.95rem]"
                        style={{ color: entry.accentColor }}
                      >
                        {entry.monthYearMarathi}
                      </span>
                    </div>

                    {/* Compact Documentary Photograph — Pure, Uncluttered, No Overlay Buttons */}
                    {photo && (
                      <div className="relative aspect-[16/10] max-h-[34svh] w-full overflow-hidden rounded-[20px] border border-white/14 bg-[#22242C] shadow-[0_26px_70px_-26px_rgba(0,0,0,0.78)] sm:rounded-[22px]">
                        <img
                          ref={(el) => {
                            photoImgRefs.current[idx] = el;
                          }}
                          src={photo.src}
                          alt={photo.altMarathi}
                          width={photo.width}
                          height={photo.height}
                          referrerPolicy="no-referrer"
                          loading={idx < 2 ? 'eager' : 'lazy'}
                          className="h-full w-full object-cover will-change-transform"
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
