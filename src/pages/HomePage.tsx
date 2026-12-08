import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
import {
  HOME_EDITORIAL_CONTENT,
  VERIFIED_TIMELINE_MILESTONES,
} from '../content/about';
import {
  ACTIVITIES_CATALOG,
  PUNE_ACTIVITY_AREAS_OVERVIEW,
} from '../content/activities';
import { VERIFIED_ANNOUNCEMENTS } from '../content/announcements';
import { VERIFIED_GALLERY_PHOTOS, getPhotoById } from '../content/gallery';
import { GeometricalToolsCanvas } from '../components/GeometricalToolsCanvas';
import { HoverPreviewLedger } from '../components/HoverPreviewLedger';
import {
  MagneticControl,
  SpotlightTiltCard,
  VelocityEditorialRibbon,
} from '../components/InteractivePrimitives';
import { KineticIdentityPanels } from '../components/KineticIdentityPanels';
import { Lightbox } from '../components/Lightbox';
import { ScrollPhotoTimeline } from '../components/ScrollPhotoTimeline';
import { StickyMilestoneDeck } from '../components/StickyMilestoneDeck';
import { useReducedMotion } from '../hooks/useReducedMotion';
import {
  EASE_EDITORIAL,
  MOTION_DURATION,
  useIsDesktopFinePointer,
} from '../motion/config';
import { EditorialReveal, MaskedHeading } from '../motion/primitives';
import { useScrollTheme } from '../theme/scrollTheme';

type ActivityScopeView = 'all' | 'pune' | 'mgam';

const CONTRIBUTION_INDICES = ['०१', '०२', '०३'] as const;

const KINETIC_RIBBON_TERMS = [
  'गणित संबोधी',
  'गणित प्राविण्य',
  'गणित प्रज्ञा',
  'अध्यापक कार्यशाळा',
  'राज्य अधिवेशन',
  'पुणे शहर मंडळ',
] as const;

const PUNE_SPATIAL_LAYOUT = [
  {
    colClass: 'lg:col-span-7',
    offsetClass: '',
    spotlightRgb: '82, 196, 199',
    accentColor: '#52C4C7',
  },
  {
    colClass: 'lg:col-span-5',
    offsetClass: 'lg:mt-16',
    spotlightRgb: '244, 209, 139',
    accentColor: '#F4D18B',
  },
  {
    colClass: 'lg:col-span-8 lg:col-start-3',
    offsetClass: 'lg:-mt-4',
    spotlightRgb: '241, 118, 111',
    accentColor: '#F1766F',
  },
] as const;

const CONTRIBUTION_STAIRCASE = [
  { offsetClass: 'lg:mt-0', spotlightRgb: '82, 196, 199' },
  { offsetClass: 'lg:mt-10', spotlightRgb: '244, 209, 139' },
  { offsetClass: 'lg:mt-20', spotlightRgb: '241, 118, 111' },
] as const;

export default function HomePage() {
  const reducedMotion = useReducedMotion();
  const isDesktop = useIsDesktopFinePointer();
  const { isDarkTheme, setIsDarkTheme } = useScrollTheme();
  const [activityScope, setActivityScope] = useState<ActivityScopeView>('all');
  const [hoveredContribution, setHoveredContribution] = useState<number | null>(
    null,
  );
  const [hoveredNewsId, setHoveredNewsId] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  /* --------------------------------------------------------------------------
     SCROLL-DRIVEN THEME & DYNAMIC LAYOUT MORPH (STRICTLY AT LIGHT <-> DARK SEAMS)
     1. entryMorphRef (Chapter 4 entry): Light -> Obsidian Dark + spatial folios
        smoothly unfold outward from a compact center formation.
     2. exitMorphRef (Chapter 6 exit): Obsidian Dark -> Crisp Light + panoramic
        frieze & contribution folios dynamically expand into balanced alignment.
     -------------------------------------------------------------------------- */
  const pageRef = useRef<HTMLElement | null>(null);
  const heroMorphRef = useRef<HTMLDivElement | null>(null);
  const identityMorphRef = useRef<HTMLElement | null>(null);
  const darkZoneRef = useRef<HTMLDivElement | null>(null);
  const entryMorphRef = useRef<HTMLElement | null>(null);
  const exitMorphRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress: darkZoneProgress } = useScroll({
    target: darkZoneRef,
    offset: ['start 86%', 'end 22%'],
  });

  const smoothDarkProgress = useSpring(darkZoneProgress, {
    stiffness: 110,
    damping: 28,
    mass: 0.45,
  });

  // Canvas smoothly transitions White -> Obsidian Dark -> White strictly across middle chapters
  const pageBackgroundColor = useTransform(
    smoothDarkProgress,
    [0, 0.085, 0.89, 1],
    ['#ffffff', '#1b1c20', '#1b1c20', '#ffffff'],
  );

  useMotionValueEvent(smoothDarkProgress, 'change', (latest) => {
    const dark = latest > 0.045 && latest < 0.935;
    setIsDarkTheme(dark);
  });

  useEffect(() => {
    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 180);
    return () => {
      window.clearTimeout(refreshId);
      setIsDarkTheme(false);
    };
  }, [setIsDarkTheme]);

  // Chapter 1: Hero documentary aperture structural expansion on scroll
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroMorphRef,
    offset: ['start 85%', 'end 20%'],
  });
  const heroSpring = useSpring(heroScroll, {
    stiffness: 110,
    damping: 26,
    mass: 0.45,
  });
  const heroFrameScale = useTransform(heroSpring, [0, 0.55, 1], [0.955, 1.01, 1.035]);
  const heroImgY = useTransform(heroSpring, [0, 1], [-18, 22]);
  const heroCaptionX = useTransform(heroSpring, [0, 1], [0, 44]);

  // Chapter 2: Identity split convergence & triptych structural unfold on scroll
  const { scrollYProgress: identityScroll } = useScroll({
    target: identityMorphRef,
    offset: ['start 92%', 'start 26%'],
  });
  const identitySpring = useSpring(identityScroll, {
    stiffness: 112,
    damping: 26,
    mass: 0.48,
  });
  const identityLeftX = useTransform(identitySpring, [0, 1], [-52, 0]);
  const identityRightX = useTransform(identitySpring, [0, 1], [52, 0]);
  const identityDeckY = useTransform(identitySpring, [0, 1], [48, 0]);
  const identityDeckScale = useTransform(identitySpring, [0, 1], [0.93, 1]);

  // Threshold A: Light -> Dark dynamic scroll layout unfolding (Chapter 4)
  const { scrollYProgress: entryScroll } = useScroll({
    target: entryMorphRef,
    offset: ['start 92%', 'start 24%'],
  });
  const entrySpring = useSpring(entryScroll, {
    stiffness: 115,
    damping: 26,
    mass: 0.5,
  });

  const entryHeaderLeftX = useTransform(entrySpring, [0, 1], [-46, 0]);
  const entryHeaderRightX = useTransform(entrySpring, [0, 1], [46, 0]);
  const unfoldCard0X = useTransform(entrySpring, [0, 1], [76, 0]);
  const unfoldCard0Rotate = useTransform(entrySpring, [0, 1], [-2.4, 0]);
  const unfoldCard1X = useTransform(entrySpring, [0, 1], [-76, 0]);
  const unfoldCard1Y = useTransform(entrySpring, [0, 1], [-26, 0]);
  const unfoldCard1Rotate = useTransform(entrySpring, [0, 1], [2.4, 0]);
  const unfoldCard2Y = useTransform(entrySpring, [0, 1], [54, 0]);
  const unfoldCard2Scale = useTransform(entrySpring, [0, 1], [0.93, 1]);

  // Threshold B: Dark -> Light dynamic scroll layout expansion & convergence (Chapter 6)
  const { scrollYProgress: exitScroll } = useScroll({
    target: exitMorphRef,
    offset: ['start 88%', 'end 38%'],
  });
  const exitSpring = useSpring(exitScroll, {
    stiffness: 110,
    damping: 26,
    mass: 0.5,
  });

  const exitFriezeScale = useTransform(exitSpring, [0, 0.55, 1], [0.92, 1, 1.015]);
  const exitFolio0X = useTransform(exitSpring, [0.15, 0.82], [54, 0]);
  const exitFolio0Y = useTransform(exitSpring, [0.15, 0.82], [32, 0]);
  const exitFolio1Y = useTransform(exitSpring, [0.15, 0.82], [48, 0]);
  const exitFolio2X = useTransform(exitSpring, [0.15, 0.82], [-54, 0]);
  const exitFolio2Y = useTransform(exitSpring, [0.15, 0.82], [64, 0]);

  const enableScrollLayoutMorph = isDesktop && !reducedMotion;

  const heroPhoto = getPhotoById(HOME_EDITORIAL_CONTENT.hero.leadPhotoId);
  const contributionPhoto = getPhotoById('mgam-adhiveshan-2');

  const verifiedTimeline = VERIFIED_TIMELINE_MILESTONES.filter(
    (m) => m.status === 'verified',
  );
  const verifiedMgamActivities = ACTIVITIES_CATALOG.filter(
    (a) => a.status === 'verified' && a.scope === 'mgam',
  );
  const verifiedAnnouncements = VERIFIED_ANNOUNCEMENTS.filter(
    (n) => n.status === 'verified',
  );

  return (
    <motion.main
      ref={pageRef}
      style={{
        backgroundColor: reducedMotion ? '#ffffff' : pageBackgroundColor,
      }}
      className="relative overflow-x-clip text-[var(--color-ink-primary)]"
    >
      {/* Three.js + GSAP 3D Geometrical Tools Layer (25% visibility, zero overlap, non-adjacent) */}
      <GeometricalToolsCanvas scrollTargetRef={pageRef} />

      {/* ====================================================================
          CHAPTER 1 — HERO MASTHEAD (H1 -> H2 -> REGULAR BODY)
          Zero clutter tags, zero external references.
          ==================================================================== */}
      <section className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-44 lg:pb-32">

        <div className="editorial-container relative z-10">
          <MaskedHeading
            as="h1"
            immediate
            delay={0.04}
            className="type-masthead max-w-[18ch] text-[var(--color-ink-primary)] sm:max-w-none"
          >
            {HOME_EDITORIAL_CONTENT.hero.headingMarathi}
          </MaskedHeading>

          <EditorialReveal immediate delay={0.1} className="mt-5 sm:mt-6">
            <h2 className="type-section-h2 max-w-[44ch] text-[var(--color-ink-primary)]/85">
              गणित शिक्षण, अध्यापक सक्षमीकरण आणि तार्किक विचारसंस्कृतीचे व्यासपीठ
            </h2>
          </EditorialReveal>

          <EditorialReveal
            immediate
            delay={0.15}
            className="mt-6 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-end lg:gap-12"
          >
            <p className="type-body max-w-[58ch] text-[var(--color-ink-secondary)] lg:col-span-7">
              {HOME_EDITORIAL_CONTENT.hero.leadMarathi}
            </p>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-4 lg:col-span-5 lg:justify-end">
              <MagneticControl strength={11}>
                <Link
                  to="/about"
                  className="group inline-flex min-h-[48px] shrink-0 items-center gap-2.5 rounded-full bg-[var(--color-ink-primary)] px-7 py-3 text-[0.95rem] whitespace-nowrap text-[var(--color-canvas)] shadow-[0_12px_32px_-10px_rgba(24,24,28,0.42)] transition-colors duration-250 hover:bg-[var(--color-brand-amber)] hover:text-[var(--color-ink-primary)]"
                >
                  <span>आमच्याविषयी वाचा</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.6}
                  />
                </Link>
              </MagneticControl>

              <MagneticControl strength={7}>
                <Link
                  to="/examinations"
                  className="editorial-link min-h-[44px] shrink-0 py-1 text-[0.95rem] whitespace-nowrap text-[var(--color-ink-primary)]"
                >
                  परीक्षा व निकाल माहिती
                </Link>
              </MagneticControl>
            </div>
          </EditorialReveal>

          {/* Scroll-Expanding Wide Editorial Photograph + Sliding Glass Marginalia */}
          {heroPhoto && (
            <div
              ref={heroMorphRef}
              className="relative -mx-5 mt-12 sm:mx-0 sm:mt-16"
            >
              <motion.figure
                style={
                  enableScrollLayoutMorph
                    ? { scale: heroFrameScale }
                    : undefined
                }
                className="relative origin-center will-change-transform"
              >
                <div className="overflow-hidden rounded-none bg-[var(--color-surface-subtle)] shadow-[0_28px_72px_-28px_rgba(24,24,28,0.22)] sm:rounded-[26px]">
                  <motion.img
                    style={
                      enableScrollLayoutMorph ? { y: heroImgY } : undefined
                    }
                    src={heroPhoto.src}
                    alt={heroPhoto.altMarathi}
                    width={heroPhoto.width}
                    height={heroPhoto.height}
                    referrerPolicy="no-referrer"
                    fetchPriority="high"
                    className="aspect-[16/9] w-full scale-[1.06] object-cover will-change-transform"
                  />
                </div>

                <motion.figcaption
                  style={
                    enableScrollLayoutMorph ? { x: heroCaptionX } : undefined
                  }
                  className="glass-nav-light absolute -bottom-7 left-6 hidden max-w-[440px] rounded-[22px] p-5 will-change-transform sm:block lg:left-10 lg:p-6"
                >
                  <p className="text-[0.9rem] leading-[1.7] text-[var(--color-ink-primary)]">
                    {heroPhoto.captionMarathi}
                  </p>
                </motion.figcaption>

                <p className="mt-4 px-5 type-meta text-[var(--color-ink-secondary)] sm:hidden">
                  {heroPhoto.captionMarathi}
                </p>
              </motion.figure>
            </div>
          )}
        </div>
      </section>

      {/* ====================================================================
          CHAPTER 2 — ORGANISATION IDENTITY (H1 -> H2 -> REGULAR BODY)
          Scroll-driven structural convergence + interactive expanding triptych.
          ==================================================================== */}
      <section
        ref={identityMorphRef}
        aria-labelledby="home-identity-heading"
        className="relative py-24 sm:py-32 lg:py-36"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 inset-y-6 rounded-[44px] bg-gradient-to-br from-[#F4D18B]/36 via-[#F4D18B]/18 to-[#52C4C7]/10 blur-2xl sm:inset-x-10"
        />

        <div className="editorial-container relative z-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <motion.div
              style={
                enableScrollLayoutMorph ? { x: identityLeftX } : undefined
              }
              className="lg:col-span-5 will-change-transform"
            >
              <MaskedHeading
                as="h1"
                id="home-identity-heading"
                className="type-section-h1 text-[var(--color-ink-primary)]"
              >
                संस्थेची ओळख
              </MaskedHeading>
              <EditorialReveal delay={0.06}>
                <h2 className="type-section-h2 mt-3 text-[var(--color-ink-primary)]/85">
                  {HOME_EDITORIAL_CONTENT.identity.headingMarathi}
                </h2>
              </EditorialReveal>
            </motion.div>

            <motion.div
              style={
                enableScrollLayoutMorph ? { x: identityRightX } : undefined
              }
              className="lg:col-span-7 will-change-transform"
            >
              <div className="max-w-[62ch] space-y-5 type-body text-[var(--color-ink-secondary)]">
                {HOME_EDITORIAL_CONTENT.identity.paragraphsMarathi.map((para, i) => (
                  <EditorialReveal key={i} delay={i * 0.07}>
                    <p>{para}</p>
                  </EditorialReveal>
                ))}
              </div>

              <EditorialReveal delay={0.14} className="mt-8">
                <MagneticControl strength={7}>
                  <Link
                    to="/about"
                    className="editorial-link group inline-flex items-center gap-2 text-[0.95rem] text-[var(--color-ink-primary)]"
                  >
                    <span>संस्थेविषयी सविस्तर वाचा</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={1.6}
                    />
                  </Link>
                </MagneticControl>
              </EditorialReveal>
            </motion.div>
          </div>

          <motion.div
            style={
              enableScrollLayoutMorph
                ? { y: identityDeckY, scale: identityDeckScale }
                : undefined
            }
            className="origin-center will-change-transform"
          >
            <KineticIdentityPanels
              pillars={HOME_EDITORIAL_CONTENT.identity.pillarsMarathi}
            />
          </motion.div>
        </div>
      </section>

      {/* ====================================================================
          CHAPTER 3 — HISTORY & LEGACY (H1 -> H2 -> REGULAR BODY)
          Sticky editorial narrative paired with overlapping 3D depth stack.
          ==================================================================== */}
      <section
        aria-labelledby="home-timeline-heading"
        className={`relative py-20 transition-colors duration-500 sm:py-28 lg:py-36 ${
          isDarkTheme ? 'text-[#FFFFFF]' : 'text-[var(--color-ink-primary)]'
        }`}
      >
        <div className="editorial-container relative z-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <MaskedHeading
                as="h1"
                id="home-timeline-heading"
                className={`type-section-h1 transition-colors duration-500 ${
                  isDarkTheme
                    ? 'text-[#FFFFFF]'
                    : 'text-[var(--color-ink-primary)]'
                }`}
              >
                इतिहास आणि वारसा
              </MaskedHeading>
              <EditorialReveal delay={0.05}>
                <h2
                  className={`type-section-h2 mt-3 transition-colors duration-500 ${
                    isDarkTheme
                      ? 'text-[#F4D18B]'
                      : 'text-[var(--color-ink-primary)]/85'
                  }`}
                >
                  संस्थात्मक वाटचाल व शैक्षणिक परंपरा
                </h2>
              </EditorialReveal>
              <EditorialReveal delay={0.1}>
                <p
                  className={`type-body mt-4 transition-colors duration-500 ${
                    isDarkTheme
                      ? 'text-[#FFFFFF]/75'
                      : 'text-[var(--color-ink-secondary)]'
                  }`}
                >
                  गणित शिक्षणाचा दर्जा उंचावण्यासाठी, अभ्यासपूर्ण उपक्रम राबविण्यासाठी आणि
                  शिक्षक-विद्यार्थी संवाद जपण्यासाठी घडलेले प्रमुख संस्थात्मक टप्पे.
                </p>
              </EditorialReveal>
            </div>

            <div className="lg:col-span-8">
              <StickyMilestoneDeck
                milestones={verifiedTimeline}
                isDarkTheme={isDarkTheme}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SCROLL-DRIVEN DARK IMMERSION ZONE (MIDDLE 3 SECTIONS)
          Dynamic scroll layout choreography happens ONLY at the two theme
          transitions: Chapter 4 (Light -> Dark) and Chapter 6 (Dark -> Light).
          ==================================================================== */}
      <div
        ref={darkZoneRef}
        data-surface="dark"
        className={`relative transition-colors duration-500 ${
          reducedMotion ? 'bg-[#1B1C20]' : ''
        } text-[#FFFFFF]`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-24 left-1/4 h-[420px] w-[420px] rounded-full bg-[#52C4C7]/[0.055] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-1/5 bottom-48 h-[460px] w-[460px] rounded-full bg-[#F4D18B]/[0.05] blur-3xl"
        />

        {/* ==================================================================
            CHAPTER 4 — ACTIVITIES (LIGHT -> DARK DYNAMIC LAYOUT UNFOLDING)
            H1 -> H2 -> Regular Body · Folios dynamically spread outward on
            scroll right as the theme glides smoothly from Light to Dark.
            ================================================================== */}
        <section
          ref={entryMorphRef}
          aria-labelledby="home-activities-heading"
          className="relative py-24 sm:py-32 lg:py-36"
        >
          <div className="editorial-container relative z-10">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
              <motion.div
                style={
                  enableScrollLayoutMorph ? { x: entryHeaderLeftX } : undefined
                }
                className="lg:col-span-6 will-change-transform"
              >
                <MaskedHeading
                  as="h1"
                  id="home-activities-heading"
                  className="type-section-h1 text-[#FFFFFF]"
                >
                  उपक्रम व कार्यक्रम
                </MaskedHeading>
                <h2 className="type-section-h2 mt-3 text-[#F4D18B]">
                  शिक्षक संवाद, कार्यशाळा आणि राज्यस्तरीय उपक्रम
                </h2>
              </motion.div>

              <motion.div
                style={
                  enableScrollLayoutMorph ? { x: entryHeaderRightX } : undefined
                }
                className="lg:col-span-6 will-change-transform"
              >
                <p className="type-body max-w-[56ch] text-[#FFFFFF]/78">
                  पुणे शहर मंडळाचे स्थानिक कार्यक्षेत्र आणि राज्यस्तरीय शैक्षणिक उपक्रम
                  येथे स्वतंत्रपणे मांडलेले आहेत.
                </p>
              </motion.div>
            </div>

            {/* Apple Liquid Glass Segmented Switcher */}
            <div
              role="group"
              aria-label="उपक्रम विभाग निवडा"
              className="no-scrollbar mt-10 inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full p-1.5 glass-panel-dark"
            >
              {(
                [
                  { id: 'all', label: 'सर्व उपक्रम' },
                  { id: 'pune', label: 'पुणे शहर मंडळ' },
                  { id: 'mgam', label: 'राज्यस्तरीय उपक्रम' },
                ] as { id: ActivityScopeView; label: string }[]
              ).map((tab) => {
                const active = activityScope === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActivityScope(tab.id)}
                    aria-pressed={active}
                    className={`relative min-h-[42px] shrink-0 rounded-full px-5 py-2 text-[0.92rem] whitespace-nowrap transition-colors duration-250 cursor-pointer ${
                      active
                        ? 'text-[#1B1C20]'
                        : 'text-[#FFFFFF]/78 hover:text-[#FFFFFF]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={reducedMotion ? undefined : 'home-scope-glass'}
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 rounded-full bg-[#F4D18B] shadow-[0_6px_18px_-6px_rgba(244,209,139,0.55)]"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activityScope}
                className="mt-14 space-y-20"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{
                  duration: MOTION_DURATION.ui + 0.08,
                  ease: EASE_EDITORIAL,
                }}
              >
                {/* A. Pune Mandal — Scroll-Unfolding Asymmetric 3D Tilt Folios */}
                {(activityScope === 'all' || activityScope === 'pune') && (
                  <div>
                    <h2 className="type-section-h2 pb-8 text-[#FFFFFF]">
                      पुणे शहर मंडळाचे उपक्रम क्षेत्र
                    </h2>

                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
                      {PUNE_ACTIVITY_AREAS_OVERVIEW.map((area, idx) => {
                        const layout =
                          PUNE_SPATIAL_LAYOUT[idx] ?? PUNE_SPATIAL_LAYOUT[0];
                        const dynamicStyle = !enableScrollLayoutMorph
                          ? undefined
                          : idx === 0
                            ? { x: unfoldCard0X, rotate: unfoldCard0Rotate }
                            : idx === 1
                              ? {
                                  x: unfoldCard1X,
                                  y: unfoldCard1Y,
                                  rotate: unfoldCard1Rotate,
                                }
                              : { y: unfoldCard2Y, scale: unfoldCard2Scale };

                        return (
                          <motion.div
                            key={area.id}
                            style={dynamicStyle}
                            className={`${layout.colClass} ${layout.offsetClass} will-change-transform`}
                          >
                            <SpotlightTiltCard
                              spotlightRgb={layout.spotlightRgb}
                              spotlightAlpha={0.22}
                              maxTilt={5.5}
                              className="glass-panel-dark h-full rounded-[28px] p-7 sm:p-9"
                            >
                              <div className="flex items-center gap-3">
                                <span
                                  aria-hidden="true"
                                  style={{ backgroundColor: layout.accentColor }}
                                  className="inline-block h-[2.5px] w-8 rounded-full"
                                />
                                <span className="type-accent text-[#F4D18B] tabular-nums">
                                  {area.indexMarathi}
                                </span>
                              </div>

                              <h3 className="type-subheading mt-5 text-[1.28rem] text-[#FFFFFF] sm:text-[1.42rem]">
                                {area.titleMarathi}
                              </h3>
                              <p className="type-body mt-3 max-w-[52ch] text-[#FFFFFF]/78">
                                {area.summaryMarathi}
                              </p>
                            </SpotlightTiltCard>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* B. State-Level Programmes — Peek-a-Boo Cursor-Tracking Photo Ledger */}
                {(activityScope === 'all' || activityScope === 'mgam') && (
                  <div>
                    <h2 className="type-section-h2 pb-7 text-[#FFFFFF]">
                      राज्यस्तरीय शैक्षणिक उपक्रम
                    </h2>

                    <HoverPreviewLedger activities={verifiedMgamActivities} />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-14 flex flex-wrap items-center gap-x-9 gap-y-4">
              <MagneticControl strength={7}>
                <Link
                  to="/activities"
                  className="editorial-link group inline-flex items-center gap-2 text-[0.95rem] text-[#FFFFFF]"
                >
                  <span>सर्व उपक्रम व कार्यक्रम पहा</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.6}
                  />
                </Link>
              </MagneticControl>
              <MagneticControl strength={7}>
                <Link
                  to="/examinations"
                  className="editorial-link group inline-flex items-center gap-2 text-[0.95rem] text-[#52C4C7] hover:text-[#F4D18B]"
                >
                  <span>चार स्तरीय परीक्षा रचना पहा</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.6}
                  />
                </Link>
              </MagneticControl>
            </div>
          </div>
        </section>

        {/* ==================================================================
            CHAPTER 5 — INTERACTIVE SCROLL-BASED PHOTO TIMELINE (GSAP + LENIS)
            ================================================================== */}
        <ScrollPhotoTimeline onOpenPhoto={setLightboxIndex} />

        {/* ==================================================================
            CHAPTER 6 — EDUCATIONAL CONTRIBUTION (DARK -> LIGHT DYNAMIC MORPH)
            H1 -> H2 -> Regular Body · Panoramic frieze & staggered folios
            dynamically glide into open balance as theme illuminates to Light.
            ================================================================== */}
        <section
          ref={exitMorphRef}
          aria-labelledby="home-contribution-heading"
          className="relative py-24 sm:py-32 lg:py-36"
        >
          <div className="mb-12 sm:mb-16">
            <VelocityEditorialRibbon items={KINETIC_RIBBON_TERMS} tone="dark" />
          </div>

          <div className="editorial-container relative z-10">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
              <div className="lg:col-span-6">
                <MaskedHeading
                  as="h1"
                  id="home-contribution-heading"
                  className="type-section-h1 text-[#FFFFFF]"
                >
                  शैक्षणिक योगदान
                </MaskedHeading>
                <EditorialReveal delay={0.05}>
                  <h2 className="type-section-h2 mt-3 text-[#F4D18B]">
                    {HOME_EDITORIAL_CONTENT.contribution.headingMarathi}
                  </h2>
                </EditorialReveal>
              </div>

              <EditorialReveal delay={0.1} className="lg:col-span-6">
                <p className="type-body max-w-[60ch] text-[#FFFFFF]/80">
                  {HOME_EDITORIAL_CONTENT.contribution.leadMarathi}
                </p>
              </EditorialReveal>
            </div>

            {/* Dynamic Scroll-Expanding Panoramic Frieze */}
            {contributionPhoto && (
              <motion.figure
                style={
                  enableScrollLayoutMorph ? { scale: exitFriezeScale } : undefined
                }
                className="-mx-5 mt-12 origin-center will-change-transform sm:mx-0 sm:mt-14"
              >
                <div className="overflow-hidden rounded-none bg-[#24262B] shadow-[0_28px_72px_-26px_rgba(0,0,0,0.65)] sm:rounded-[26px]">
                  <img
                    src={contributionPhoto.src}
                    alt={contributionPhoto.altMarathi}
                    width={contributionPhoto.width}
                    height={contributionPhoto.height}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover sm:aspect-[21/9]"
                  />
                </div>
                <figcaption className="mt-4 px-5 type-meta text-[#FFFFFF]/80 sm:px-1">
                  {contributionPhoto.captionMarathi}
                </figcaption>
              </motion.figure>
            )}

            {/* Dynamic Scroll-Converging Staggered 3D Folios */}
            <div
              onMouseLeave={() => setHoveredContribution(null)}
              className="mt-14 grid grid-cols-1 gap-6 lg:mt-20 lg:grid-cols-3 lg:items-start lg:gap-8"
            >
              {HOME_EDITORIAL_CONTENT.contribution.verifiedPointsMarathi.map(
                (point, idx) => {
                  const styleSpec =
                    CONTRIBUTION_STAIRCASE[idx] ?? CONTRIBUTION_STAIRCASE[0];
                  const isFocused = hoveredContribution === idx;
                  const dimmed = hoveredContribution !== null && !isFocused;

                  const dynamicStyle = !enableScrollLayoutMorph
                    ? undefined
                    : idx === 0
                      ? { x: exitFolio0X, y: exitFolio0Y }
                      : idx === 1
                        ? { y: exitFolio1Y }
                        : { x: exitFolio2X, y: exitFolio2Y };

                  return (
                    <motion.div
                      key={point.title}
                      style={dynamicStyle}
                      onMouseEnter={() => setHoveredContribution(idx)}
                      animate={{
                        opacity: dimmed ? 0.5 : 1,
                      }}
                      transition={{ duration: 0.34, ease: EASE_EDITORIAL }}
                      className={`${styleSpec.offsetClass} will-change-transform`}
                    >
                      <SpotlightTiltCard
                        spotlightRgb={styleSpec.spotlightRgb}
                        spotlightAlpha={0.24}
                        maxTilt={5.5}
                        className="glass-panel-dark rounded-[26px] p-7 sm:p-8"
                      >
                        <span className="type-accent block text-[1.45rem] text-[#F4D18B] tabular-nums">
                          {CONTRIBUTION_INDICES[idx] ?? `०${idx + 1}`}
                        </span>
                        <h3 className="type-subheading mt-5 text-[#FFFFFF]">
                          {point.title}
                        </h3>
                        <p className="type-body mt-3 text-[#FFFFFF]/76">
                          {point.detail}
                        </p>
                      </SpotlightTiltCard>
                    </motion.div>
                  );
                },
              )}
            </div>
          </div>
        </section>
      </div>

      {/* ====================================================================
          CHAPTER 7 — ANNOUNCEMENTS (H1 -> H2 -> REGULAR BODY, LIGHT)
          Fluid sliding Apple liquid glass highlight across notices.
          ==================================================================== */}
      <section
        aria-labelledby="home-news-heading"
        className={`relative py-24 transition-colors duration-500 sm:py-32 lg:py-36 ${
          isDarkTheme ? 'text-[#FFFFFF]' : 'text-[var(--color-ink-primary)]'
        }`}
      >
        <EditorialReveal className="editorial-container relative z-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <MaskedHeading
                as="h1"
                id="home-news-heading"
                className={`type-section-h1 ${
                  isDarkTheme
                    ? 'text-[#FFFFFF]'
                    : 'text-[var(--color-ink-primary)]'
                }`}
              >
                बातम्या व सूचना
              </MaskedHeading>
              <h2
                className={`type-section-h2 mt-3 ${
                  isDarkTheme
                    ? 'text-[#F4D18B]'
                    : 'text-[var(--color-ink-primary)]/85'
                }`}
              >
                अद्ययावत शैक्षणिक माहिती व परिपत्रके
              </h2>
            </div>

            <MagneticControl strength={7}>
              <Link
                to="/news"
                className={`editorial-link group inline-flex shrink-0 items-center gap-2 text-[0.95rem] whitespace-nowrap ${
                  isDarkTheme
                    ? 'text-[#FFFFFF]'
                    : 'text-[var(--color-ink-primary)]'
                }`}
              >
                <span>सर्व सूचना पहा</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.6}
                />
              </Link>
            </MagneticControl>
          </div>

          <ul
            onMouseLeave={() => setHoveredNewsId(null)}
            className="mt-12 space-y-3"
          >
            {verifiedAnnouncements.map((item) => {
              const isHovered = hoveredNewsId === item.id;
              const someoneHovered = hoveredNewsId !== null && !isHovered;

              return (
                <motion.li
                  key={item.id}
                  onMouseEnter={() => setHoveredNewsId(item.id)}
                  onFocus={() => setHoveredNewsId(item.id)}
                  animate={{ opacity: someoneHovered ? 0.52 : 1 }}
                  transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                  className="relative grid grid-cols-1 gap-4 rounded-[24px] p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
                >
                  {isHovered && (
                    <motion.div
                      layoutId={reducedMotion ? undefined : 'news-hover-glass'}
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 -z-10 rounded-[24px] ${
                        isDarkTheme ? 'glass-panel-dark' : 'glass-panel-light'
                      }`}
                      transition={{
                        type: 'spring',
                        stiffness: 340,
                        damping: 32,
                      }}
                    />
                  )}

                  {!isHovered && (
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 -z-20 rounded-[24px] ${
                        isDarkTheme
                          ? 'bg-white/[0.03]'
                          : 'bg-[#3A3A3A]/[0.024]'
                      }`}
                    />
                  )}

                  <div
                    className={`type-meta lg:col-span-3 ${
                      isDarkTheme
                        ? 'text-[#FFFFFF]/72'
                        : 'text-[var(--color-ink-secondary)]'
                    }`}
                  >
                    <span
                      className={
                        isDarkTheme
                          ? 'text-[#F4D18B]'
                          : 'text-[var(--color-ink-primary)]'
                      }
                    >
                      {item.categoryMarathi}
                    </span>
                    {item.publicationDateMarathi && (
                      <span className="mt-1 block tabular-nums">
                        {item.publicationDateMarathi}
                      </span>
                    )}
                  </div>

                  <motion.div
                    animate={
                      reducedMotion ? undefined : { x: isHovered ? 10 : 0 }
                    }
                    transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                    className="lg:col-span-6"
                  >
                    <h3
                      className={`type-subheading ${
                        isDarkTheme
                          ? 'text-[#FFFFFF]'
                          : 'text-[var(--color-ink-primary)]'
                      }`}
                    >
                      <Link
                        to={`/news?item=${item.id}`}
                        className={`editorial-link ${
                          isDarkTheme
                            ? 'text-[#FFFFFF]'
                            : 'text-[var(--color-ink-primary)]'
                        }`}
                      >
                        {item.titleMarathi}
                      </Link>
                    </h3>
                    <p
                      className={`type-body mt-2.5 max-w-[58ch] ${
                        isDarkTheme
                          ? 'text-[#FFFFFF]/75'
                          : 'text-[var(--color-ink-secondary)]'
                      }`}
                    >
                      {item.shortDescriptionMarathi}
                    </p>
                  </motion.div>

                  <div className="lg:col-span-3 lg:text-right">
                    <Link
                      to={`/news?item=${item.id}`}
                      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.88rem] transition-all duration-250 ${
                        isHovered
                          ? 'bg-[var(--color-ink-primary)] text-[#FFFFFF]'
                          : isDarkTheme
                            ? 'text-[#52C4C7]'
                            : 'text-[var(--color-ink-primary)]'
                      }`}
                    >
                      <span>सविस्तर वाचा</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4"
                        strokeWidth={1.6}
                      />
                    </Link>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </EditorialReveal>
      </section>

      {/* ====================================================================
          CHAPTER 8 — EDITORIAL CONCLUSION (H1 -> H2 -> REGULAR BODY, LIGHT)
          ==================================================================== */}
      <section className="relative py-20 sm:py-28 lg:py-32">
        <div className="editorial-container relative z-10">
          <SpotlightTiltCard
            spotlightRgb="244, 209, 139"
            spotlightAlpha={0.34}
            maxTilt={2.5}
            className="glass-panel-light rounded-[34px] p-8 sm:p-12 lg:p-16"
          >
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <MaskedHeading
                  as="h1"
                  className="type-section-h1 text-[var(--color-ink-primary)]"
                >
                  संवाद व सहभाग
                </MaskedHeading>
                <EditorialReveal delay={0.05}>
                  <h2 className="type-section-h2 mt-3 text-[var(--color-ink-primary)]/85">
                    {HOME_EDITORIAL_CONTENT.closing.headingMarathi}
                  </h2>
                </EditorialReveal>
                <EditorialReveal delay={0.1}>
                  <p className="type-body mt-4 max-w-[58ch] text-[var(--color-ink-secondary)]">
                    {HOME_EDITORIAL_CONTENT.closing.bodyMarathi}
                  </p>
                </EditorialReveal>
              </div>

              <EditorialReveal
                delay={0.14}
                className="flex flex-wrap items-center gap-4 lg:col-span-4 lg:justify-end"
              >
                <MagneticControl strength={11}>
                  <Link
                    to="/contact"
                    className="group inline-flex min-h-[48px] shrink-0 items-center gap-2.5 rounded-full bg-[var(--color-ink-primary)] px-7 py-3 text-[0.95rem] whitespace-nowrap text-[var(--color-canvas)] shadow-[0_12px_32px_-10px_rgba(24,24,28,0.36)] transition-colors duration-250 hover:bg-[var(--color-brand-amber)] hover:text-[var(--color-ink-primary)]"
                  >
                    <span>संपर्क साधा</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={1.6}
                    />
                  </Link>
                </MagneticControl>

                <MagneticControl strength={8}>
                  <Link
                    to="/committee"
                    className="inline-flex min-h-[48px] shrink-0 items-center rounded-full border border-[var(--color-ink-primary)]/25 bg-white/65 px-6 py-3 text-[0.95rem] whitespace-nowrap text-[var(--color-ink-primary)] backdrop-blur-md transition-colors duration-200 hover:bg-[var(--color-ink-primary)] hover:text-[var(--color-canvas)]"
                  >
                    कार्यकारिणी
                  </Link>
                </MagneticControl>
              </EditorialReveal>
            </div>
          </SpotlightTiltCard>
        </div>
      </section>

      <Lightbox
        photos={VERIFIED_GALLERY_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </motion.main>
  );
}
