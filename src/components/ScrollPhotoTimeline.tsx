import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  SCROLL_TIMELINE_ENTRIES,
  VERIFIED_GALLERY_PHOTOS,
  getPhotoById,
  type ScrollTimelineEntry,
} from '../content/gallery';
import { useLenisInstance } from '../hooks/useLenis';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { MaskedHeading } from '../motion/primitives';

gsap.registerPlugin(ScrollTrigger);

interface ScrollPhotoTimelineProps {
  onOpenPhoto: (galleryIndex: number) => void;
}

type StageFormation = 'split-left' | 'split-right' | 'panoramic' | 'centered';

const STAGE_FORMATIONS: readonly StageFormation[] = [
  'split-left',
  'split-right',
  'panoramic',
  'centered',
  'split-left',
  'split-right',
  'panoramic',
  'centered',
];

/**
 * Geometric bounding-box coordinates (% of stage) for the pinned desktop stage.
 * As the user moves through the runway, GSAP continuously morphs the photograph
 * aperture and the Marathi editorial dossier between 4 distinct architectural
 * compositions — transforming the page structure live instead of scrolling past
 * static cards.
 */
function getFormationGeometry(formation: StageFormation) {
  switch (formation) {
    case 'split-left':
      return {
        mediaLeft: 0,
        mediaTop: 6,
        mediaWidth: 56,
        mediaHeight: 74,
        mediaRotateY: 2.2,
        textLeft: 61,
        textTop: 18,
        textWidth: 39,
        ghostLeftOpacity: 0,
        ghostRightOpacity: 0,
      };
    case 'split-right':
      return {
        mediaLeft: 44,
        mediaTop: 6,
        mediaWidth: 56,
        mediaHeight: 74,
        mediaRotateY: -2.2,
        textLeft: 0,
        textTop: 18,
        textWidth: 39,
        ghostLeftOpacity: 0,
        ghostRightOpacity: 0,
      };
    case 'panoramic':
      return {
        mediaLeft: 6,
        mediaTop: 2,
        mediaWidth: 88,
        mediaHeight: 54,
        mediaRotateY: 0,
        textLeft: 6,
        textTop: 61,
        textWidth: 88,
        ghostLeftOpacity: 0,
        ghostRightOpacity: 0,
      };
    case 'centered':
      return {
        mediaLeft: 23,
        mediaTop: 4,
        mediaWidth: 54,
        mediaHeight: 56,
        mediaRotateY: 0,
        textLeft: 18,
        textTop: 64,
        textWidth: 64,
        ghostLeftOpacity: 0.24,
        ghostRightOpacity: 0.24,
      };
  }
}

/**
 * Pinned Structural-Morphing Photo Timeline (GSAP ScrollTrigger + Lenis)
 *
 * Inspired by pinned architectural showcase choreography:
 * - Desktop (`lg+`): Pins a full-viewport stage over a smooth multi-step runway.
 *   As scroll progresses, the entire layout structure continuously transforms across
 *   4 distinct compositions (left split -> right inverted split -> widescreen panoramic ->
 *   centered gallery focus with flanking previews), cross-revealing each milestone's
 *   photograph with directional clip-path wipes and calibrated metric ticks.
 * - Mobile & Reduced Motion: Clean interactive chronological stage with direct
 *   year selection, previous/next stepping, and full-screen Lightbox inspection.
 */
export function ScrollPhotoTimeline({
  onOpenPhoto,
}: ScrollPhotoTimelineProps) {
  const reducedMotion = useReducedMotion();
  const lenisRef = useLenisInstance();

  const runwayRef = useRef<HTMLDivElement | null>(null);
  const mediaFrameRef = useRef<HTMLDivElement | null>(null);
  const textDossierRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const ghostLeftRef = useRef<HTMLDivElement | null>(null);
  const ghostRightRef = useRef<HTMLDivElement | null>(null);
  const photoLayerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const photoImgRefs = useRef<(HTMLImageElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [isDesktopViewport, setIsDesktopViewport] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true,
  );

  const count = SCROLL_TIMELINE_ENTRIES.length;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktopViewport(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const usePinnedDesktopMode = isDesktopViewport && !reducedMotion;

  const activeEntry: ScrollTimelineEntry =
    SCROLL_TIMELINE_ENTRIES[usePinnedDesktopMode ? activeIndex : mobileIndex] ??
    SCROLL_TIMELINE_ENTRIES[0];

  const activeFormation =
    STAGE_FORMATIONS[usePinnedDesktopMode ? activeIndex : mobileIndex] ??
    'split-left';

  const prevPhoto =
    activeIndex > 0
      ? getPhotoById(SCROLL_TIMELINE_ENTRIES[activeIndex - 1].photoId)
      : undefined;
  const nextPhoto =
    activeIndex < count - 1
      ? getPhotoById(SCROLL_TIMELINE_ENTRIES[activeIndex + 1].photoId)
      : undefined;

  const activeGalleryIdx = VERIFIED_GALLERY_PHOTOS.findIndex(
    (p) => p.id === activeEntry.photoId,
  );

  /**
   * Jump directly to a specific milestone position inside the pinned runway
   * using Lenis smooth scroll.
   */
  const jumpToMilestone = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(count - 1, targetIdx));
    if (!usePinnedDesktopMode) {
      setMobileIndex(clamped);
      return;
    }

    const runway = runwayRef.current;
    if (!runway) return;

    const runwayTop = runway.getBoundingClientRect().top + window.scrollY;
    const scrollableDistance = Math.max(
      runway.offsetHeight - window.innerHeight,
      1,
    );
    const targetProgress = clamped / Math.max(count - 1, 1);
    const targetY = runwayTop + targetProgress * scrollableDistance;

    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(targetY, {
        duration: 1.0,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (!usePinnedDesktopMode) return;

    const runway = runwayRef.current;
    const mediaFrame = mediaFrameRef.current;
    const textDossier = textDossierRef.current;
    if (!runway || !mediaFrame || !textDossier) return;

    const ctx = gsap.context(() => {
      const initialGeo = getFormationGeometry(STAGE_FORMATIONS[0]);

      // Set exact starting architectural geometry
      gsap.set(mediaFrame, {
        left: `${initialGeo.mediaLeft}%`,
        top: `${initialGeo.mediaTop}%`,
        width: `${initialGeo.mediaWidth}%`,
        height: `${initialGeo.mediaHeight}%`,
        rotateY: initialGeo.mediaRotateY,
      });

      gsap.set(textDossier, {
        left: `${initialGeo.textLeft}%`,
        top: `${initialGeo.textTop}%`,
        width: `${initialGeo.textWidth}%`,
      });

      if (ghostLeftRef.current) {
        gsap.set(ghostLeftRef.current, {
          opacity: initialGeo.ghostLeftOpacity,
          x: -28,
        });
      }
      if (ghostRightRef.current) {
        gsap.set(ghostRightRef.current, {
          opacity: initialGeo.ghostRightOpacity,
          x: 28,
        });
      }

      // Initialize stacked photo layers: layer 0 fully open, layers 1..N clipped ready to wipe in
      photoLayerRefs.current.forEach((layer, idx) => {
        if (!layer) return;
        gsap.set(layer, {
          clipPath:
            idx === 0
              ? 'inset(0% 0% 0% 0%)'
              : idx % 2 === 1
                ? 'inset(0% 0% 0% 100%)'
                : 'inset(100% 0% 0% 0%)',
          zIndex: idx + 1,
        });
      });

      photoImgRefs.current.forEach((img, idx) => {
        if (!img) return;
        gsap.set(img, { scale: idx === 0 ? 1.0 : 1.12 });
      });

      // Master scrubbed GSAP timeline spanning the entire pinned runway
      const masterTl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: {
          trigger: runway,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.75,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              count - 1,
              Math.max(0, Math.round(self.progress * (count - 1))),
            );
            setActiveIndex((prev) => (prev === idx ? prev : idx));
          },
        },
      });

      // Continuous progress hairline across the full runway
      if (progressBarRef.current) {
        masterTl.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            duration: count - 1,
            transformOrigin: 'left center',
          },
          0,
        );
      }

      // Build each step-to-step structural layout transformation
      for (let step = 1; step < count; step++) {
        const geo = getFormationGeometry(STAGE_FORMATIONS[step]);
        const startPos = step - 1;
        const incomingLayer = photoLayerRefs.current[step];
        const incomingImg = photoImgRefs.current[step];
        const outgoingImg = photoImgRefs.current[step - 1];

        // 1. Morph main photograph frame geometry & 3D perspective angle
        masterTl.to(
          mediaFrame,
          {
            left: `${geo.mediaLeft}%`,
            top: `${geo.mediaTop}%`,
            width: `${geo.mediaWidth}%`,
            height: `${geo.mediaHeight}%`,
            rotateY: geo.mediaRotateY,
            duration: 1,
          },
          startPos,
        );

        // 2. Morph narrative dossier column into complementary architectural slot
        masterTl.to(
          textDossier,
          {
            left: `${geo.textLeft}%`,
            top: `${geo.textTop}%`,
            width: `${geo.textWidth}%`,
            duration: 1,
          },
          startPos,
        );

        // 3. Flanking depth previews glide into view during centered focus formations
        if (ghostLeftRef.current) {
          masterTl.to(
            ghostLeftRef.current,
            {
              opacity: geo.ghostLeftOpacity,
              x: geo.ghostLeftOpacity > 0 ? 0 : -28,
              duration: 1,
            },
            startPos,
          );
        }
        if (ghostRightRef.current) {
          masterTl.to(
            ghostRightRef.current,
            {
              opacity: geo.ghostRightOpacity,
              x: geo.ghostRightOpacity > 0 ? 0 : 28,
              duration: 1,
            },
            startPos,
          );
        }

        // 4. Directional geometric clip-path reveal + optical zoom settle for incoming photo
        if (incomingLayer) {
          masterTl.to(
            incomingLayer,
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 0.78,
              ease: 'power3.inOut',
            },
            startPos + 0.14,
          );
        }

        if (incomingImg) {
          masterTl.to(
            incomingImg,
            {
              scale: 1.0,
              duration: 0.9,
              ease: 'power2.out',
            },
            startPos + 0.1,
          );
        }

        if (outgoingImg) {
          masterTl.to(
            outgoingImg,
            {
              scale: 1.07,
              duration: 0.85,
              ease: 'power2.inOut',
            },
            startPos + 0.1,
          );
        }
      }
    }, runwayRef);

    return () => {
      ctx.revert();
    };
  }, [usePinnedDesktopMode, count]);

  const isHorizontalDossier =
    activeFormation === 'panoramic' || activeFormation === 'centered';

  return (
    <section
      aria-labelledby="home-photo-timeline-heading"
      className="relative py-16 sm:py-24 lg:py-0"
    >
      {/* ====================================================================
          DESKTOP PINNED STRUCTURAL-MORPH STAGE (lg+, motion enabled)
          ==================================================================== */}
      {usePinnedDesktopMode ? (
        <div
          ref={runwayRef}
          className="relative"
          style={{ height: `${count * 78}vh` }}
        >
          <div className="sticky top-0 flex h-screen flex-col justify-between overflow-hidden pt-24 pb-7">
            {/* Compact Top Chapter Header Bar */}
            <div className="editorial-container relative z-20 flex items-end justify-between gap-8">
              <div>
                <MaskedHeading
                  as="h1"
                  id="home-photo-timeline-heading"
                  className="type-section-h1 text-[#FFFFFF]"
                >
                  छायाचित्र कालक्रम
                </MaskedHeading>
                <h2 className="type-section-h2 mt-1.5 text-[#F4D18B]">
                  उपक्रम, कार्यशाळा व संमेलनांचा संवादात्मक प्रवास
                </h2>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-right">
                  <span
                    className="type-accent block text-[1.9rem] leading-none tabular-nums transition-colors duration-300"
                    style={{ color: activeEntry.accentColor }}
                  >
                    {activeEntry.indexMarathi}
                    <span className="text-[1.05rem] text-[#FFFFFF]/40">
                      {' '}
                      / ०८
                    </span>
                  </span>
                  <span className="mt-1 block text-[0.88rem] text-[#FFFFFF]/72 tabular-nums">
                    {activeEntry.monthYearMarathi}
                  </span>
                </div>
              </div>
            </div>

            {/* Central Morphing Stage Canvas */}
            <div
              className="editorial-container relative my-4 flex-1"
              style={{ perspective: '1600px' }}
            >
              <div className="relative h-full w-full">
                {/* Flanking Ghost Preview Left (emerges during centered formation) */}
                <div
                  ref={ghostLeftRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[10%] left-0 h-[44%] w-[19%] overflow-hidden rounded-[18px] border border-white/10 bg-[#22242B]"
                >
                  {prevPhoto && (
                    <img
                      src={prevPhoto.src}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover grayscale-[40%]"
                    />
                  )}
                </div>

                {/* Flanking Ghost Preview Right (emerges during centered formation) */}
                <div
                  ref={ghostRightRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[10%] right-0 h-[44%] w-[19%] overflow-hidden rounded-[18px] border border-white/10 bg-[#22242B]"
                >
                  {nextPhoto && (
                    <img
                      src={nextPhoto.src}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover grayscale-[40%]"
                    />
                  )}
                </div>

                {/* Morphing Documentary Photograph Aperture */}
                <div
                  ref={mediaFrameRef}
                  className="absolute will-change-transform"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (activeGalleryIdx >= 0) onOpenPhoto(activeGalleryIdx);
                    }}
                    aria-label={`${activeEntry.titleMarathi} — छायाचित्र पूर्ण आकारात पहा`}
                    className="group relative block h-full w-full cursor-pointer overflow-hidden rounded-[24px] border border-white/18 bg-[#22242B] text-left shadow-[0_32px_84px_-28px_rgba(0,0,0,0.82)] transition-colors duration-300 hover:border-white/35"
                  >
                    {/* Technical Architectural Corner Brackets */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3.5 left-3.5 z-20 h-4 w-4 border-t-2 border-l-2 transition-colors duration-300"
                      style={{ borderColor: activeEntry.accentColor }}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3.5 bottom-3.5 z-20 h-4 w-4 border-r-2 border-b-2 transition-colors duration-300"
                      style={{ borderColor: activeEntry.accentColor }}
                    />

                    {/* Stacked Scrub-Revealed Photographs */}
                    {SCROLL_TIMELINE_ENTRIES.map((entry, idx) => {
                      const photo = getPhotoById(entry.photoId);
                      if (!photo) return null;
                      return (
                        <div
                          key={entry.id}
                          ref={(el) => {
                            photoLayerRefs.current[idx] = el;
                          }}
                          className="absolute inset-0 overflow-hidden"
                        >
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
                      );
                    })}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#1B1C20]/75 via-transparent to-[#1B1C20]/15"
                    />

                    {/* Active Timestamp + Zoom Affordance */}
                    <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-4 p-5">
                      <span
                        className="inline-flex items-center rounded-full px-4 py-1.5 text-[0.86rem] font-medium text-[#1B1C20] tabular-nums transition-colors duration-300"
                        style={{ backgroundColor: activeEntry.accentColor }}
                      >
                        {activeEntry.monthYearMarathi}
                      </span>

                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#1B1C20]/85 text-[#FFFFFF] transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} />
                      </span>
                    </div>
                  </button>
                </div>

                {/* Morphing Editorial Narrative Dossier */}
                <div
                  ref={textDossierRef}
                  className="absolute z-20 will-change-transform"
                >
                  <div
                    className={`rounded-[24px] border border-white/14 bg-[#20222A]/95 p-6 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)] transition-all duration-300 ${
                      isHorizontalDossier
                        ? 'grid grid-cols-12 items-center gap-6 px-7 py-5'
                        : 'p-7'
                    }`}
                  >
                    <div
                      className={
                        isHorizontalDossier ? 'col-span-4' : 'mb-4'
                      }
                    >
                      <div className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="inline-block h-[2.5px] w-7 rounded-full transition-colors duration-300"
                          style={{ backgroundColor: activeEntry.accentColor }}
                        />
                        <span className="text-[0.84rem] text-[#FFFFFF]/74">
                          {activeEntry.categoryMarathi}
                        </span>
                      </div>

                      <h3 className="type-subheading mt-3 text-[1.28rem] text-[#FFFFFF] xl:text-[1.42rem]">
                        {activeEntry.titleMarathi}
                      </h3>
                    </div>

                    <div
                      className={
                        isHorizontalDossier ? 'col-span-5' : ''
                      }
                    >
                      <p className="type-body text-[0.96rem] leading-[1.75] text-[#FFFFFF]/80">
                        {activeEntry.descriptionMarathi}
                      </p>
                    </div>

                    <div
                      className={
                        isHorizontalDossier
                          ? 'col-span-3 flex flex-col items-end justify-center gap-2'
                          : 'mt-6 flex items-center justify-between gap-4'
                      }
                    >
                      <span className="text-[0.86rem] text-[#F4D18B] tabular-nums">
                        {activeEntry.monthYearMarathi}
                      </span>

                      {activeGalleryIdx >= 0 && (
                        <button
                          type="button"
                          onClick={() => onOpenPhoto(activeGalleryIdx)}
                          className="editorial-link inline-flex cursor-pointer items-center gap-1.5 text-[0.9rem] text-[#52C4C7] hover:text-[#F4D18B]"
                        >
                          <span>छायाचित्र पहा</span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-4 w-4"
                            strokeWidth={1.6}
                          />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Calibrated Chronological Index Ruler (No "Scroll" prompt text) */}
            <div className="editorial-container relative z-20">
              <div className="rounded-[20px] border border-white/12 bg-[#1D1F26]/95 px-5 py-3.5">
                <div className="mb-3 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    ref={progressBarRef}
                    className="h-full w-full origin-left bg-gradient-to-r from-[#52C4C7] via-[#F4D18B] to-[#F1766F]"
                  />
                </div>

                <div className="grid grid-cols-8 gap-2">
                  {SCROLL_TIMELINE_ENTRIES.map((entry, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={entry.id}
                        type="button"
                        onClick={() => jumpToMilestone(idx)}
                        aria-current={isCurrent ? 'step' : undefined}
                        className={`group flex cursor-pointer items-center gap-2 rounded-xl px-2.5 py-1.5 text-left transition-colors duration-200 ${
                          isCurrent
                            ? 'bg-white/[0.1] text-[#FFFFFF]'
                            : 'text-[#FFFFFF]/55 hover:bg-white/[0.05] hover:text-[#FFFFFF]/90'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 shrink-0 rounded-full transition-transform duration-200"
                          style={{
                            backgroundColor: isCurrent
                              ? entry.accentColor
                              : 'rgba(255,255,255,0.28)',
                            transform: isCurrent ? 'scale(1.25)' : 'scale(1)',
                          }}
                        />
                        <span className="truncate text-[0.78rem] tabular-nums">
                          {entry.indexMarathi} · {entry.yearGroupMarathi}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ====================================================================
           MOBILE & REDUCED-MOTION INTERACTIVE CHRONOLOGICAL STAGE
           ==================================================================== */
        <div className="editorial-container relative z-10">
          <div>
            <MaskedHeading
              as="h1"
              id="home-photo-timeline-heading"
              className="type-section-h1 text-[#FFFFFF]"
            >
              छायाचित्र कालक्रम
            </MaskedHeading>
            <h2 className="type-section-h2 mt-3 text-[#F4D18B]">
              उपक्रम, कार्यशाळा व संमेलनांचा संवादात्मक प्रवास
            </h2>
          </div>

          <div className="mt-8 overflow-hidden rounded-[24px] border border-white/14 bg-[#20222A]/95">
            {(() => {
              const photo = getPhotoById(activeEntry.photoId);
              return (
                photo && (
                  <button
                    type="button"
                    onClick={() => {
                      if (activeGalleryIdx >= 0) onOpenPhoto(activeGalleryIdx);
                    }}
                    className="group relative block aspect-[16/10] w-full cursor-pointer overflow-hidden bg-[#24262E] text-left"
                  >
                    <img
                      src={photo.src}
                      alt={photo.altMarathi}
                      width={photo.width}
                      height={photo.height}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B1C20]/75 via-transparent to-transparent"
                    />
                    <span
                      className="absolute bottom-4 left-4 rounded-full px-3.5 py-1 text-[0.82rem] font-medium text-[#1B1C20] tabular-nums"
                      style={{ backgroundColor: activeEntry.accentColor }}
                    >
                      {activeEntry.monthYearMarathi}
                    </span>
                  </button>
                )
              );
            })()}

            <div className="p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[0.84rem] text-[#FFFFFF]/72">
                  {activeEntry.categoryMarathi}
                </span>
                <span
                  className="type-accent text-[1.3rem] tabular-nums"
                  style={{ color: activeEntry.accentColor }}
                >
                  {activeEntry.indexMarathi} / ०८
                </span>
              </div>

              <h3 className="type-subheading mt-3 text-[#FFFFFF]">
                {activeEntry.titleMarathi}
              </h3>
              <p className="type-body mt-2.5 text-[#FFFFFF]/78">
                {activeEntry.descriptionMarathi}
              </p>

              <div className="mt-6 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setMobileIndex((i) => Math.max(0, i - 1))}
                    disabled={mobileIndex === 0}
                    aria-label="मागील टप्पा"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#FFFFFF] disabled:opacity-35"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={1.7} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileIndex((i) => Math.min(count - 1, i + 1))
                    }
                    disabled={mobileIndex === count - 1}
                    aria-label="पुढील टप्पा"
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#FFFFFF] disabled:opacity-35"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={1.7} />
                  </button>
                </div>

                {activeGalleryIdx >= 0 && (
                  <button
                    type="button"
                    onClick={() => onOpenPhoto(activeGalleryIdx)}
                    className="editorial-link inline-flex cursor-pointer items-center gap-1.5 text-[0.9rem] text-[#52C4C7]"
                  >
                    <span>छायाचित्र पहा</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="no-scrollbar mt-4 flex items-center gap-2 overflow-x-auto pb-1">
            {SCROLL_TIMELINE_ENTRIES.map((entry, idx) => {
              const active = idx === mobileIndex;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => setMobileIndex(idx)}
                  className={`min-h-[38px] shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-[0.82rem] tabular-nums transition-colors ${
                    active
                      ? 'text-[#1B1C20]'
                      : 'bg-white/[0.07] text-[#FFFFFF]/75'
                  }`}
                  style={
                    active ? { backgroundColor: entry.accentColor } : undefined
                  }
                >
                  {entry.indexMarathi} · {entry.yearGroupMarathi}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
