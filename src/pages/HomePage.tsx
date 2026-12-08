import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { HOME_EDITORIAL_CONTENT } from '../content/about';
import { PUNE_ACTIVITY_AREAS_OVERVIEW } from '../content/activities';
import { VERIFIED_ANNOUNCEMENTS } from '../content/announcements';
import { getPhotoById } from '../content/gallery';
import { GeometricalToolsCanvas } from '../components/GeometricalToolsCanvas';
import {
  MagneticControl,
  SpotlightTiltCard,
  VelocityEditorialRibbon,
} from '../components/InteractivePrimitives';
import { KineticIdentityPanels } from '../components/KineticIdentityPanels';
import {
  ScrollTimeline,
  useSectionScrollOrchestrator,
} from '../components/ScrollTimeline';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { EASE_EDITORIAL } from '../motion/config';
import { EditorialReveal, MaskedHeading } from '../motion/primitives';
import { useScrollTheme } from '../theme/scrollTheme';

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
  const { isDarkTheme, setIsDarkTheme } = useScrollTheme();
  const [hoveredContribution, setHoveredContribution] = useState<number | null>(
    null,
  );
  const [hoveredNewsId, setHoveredNewsId] = useState<string | null>(null);

  const pageRef = useRef<HTMLElement | null>(null);

  /* Unified GSAP ScrollTrigger orchestration across Hero, Identity, Light <-> Dark
     theme seams, Left-Arc ScrollTimeline, and Educational Contribution */
  useSectionScrollOrchestrator({
    pageRef,
    reducedMotion,
    onDarkThemeChange: setIsDarkTheme,
  });

  const heroPhoto = getPhotoById(HOME_EDITORIAL_CONTENT.hero.leadPhotoId);
  const contributionPhoto = getPhotoById('mgam-adhiveshan-2');

  const latestAnnouncements = VERIFIED_ANNOUNCEMENTS.filter(
    (n) => n.status === 'verified',
  ).slice(0, 3);

  return (
    <main
      ref={pageRef}
      style={{ backgroundColor: '#ffffff' }}
      className="relative overflow-x-clip text-[var(--color-ink-primary)]"
    >
      {/* Three.js + GSAP 3D Geometrical Tools Layer (25% visibility, zero overlap, non-adjacent) */}
      <GeometricalToolsCanvas scrollTargetRef={pageRef} />

      {/* ====================================================================
          CHAPTER 1 — HERO MASTHEAD
          Reserved monumental Inknut Antiqua ExtraBold title + Kalam lead.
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

          <EditorialReveal
            immediate
            delay={0.12}
            className="mt-7 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-end lg:gap-12"
          >
            <p className="type-lead max-w-[54ch] text-[var(--color-ink-secondary)] lg:col-span-7">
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
              data-st-hero-wrap
              className="relative -mx-5 mt-12 sm:mx-0 sm:mt-16"
            >
              <figure
                data-st-hero-frame
                className="relative origin-center will-change-transform"
              >
                <div className="overflow-hidden rounded-none bg-[var(--color-surface-subtle)] shadow-[0_28px_72px_-28px_rgba(24,24,28,0.22)] sm:rounded-[26px]">
                  <img
                    data-st-hero-img
                    src={heroPhoto.src}
                    alt={heroPhoto.altMarathi}
                    width={heroPhoto.width}
                    height={heroPhoto.height}
                    referrerPolicy="no-referrer"
                    fetchPriority="high"
                    className="aspect-[16/9] w-full scale-[1.06] object-cover will-change-transform"
                  />
                </div>

                <figcaption
                  data-st-hero-caption
                  className="glass-nav-light absolute -bottom-7 left-6 hidden max-w-[440px] rounded-[22px] p-5 will-change-transform sm:block lg:left-10 lg:p-6"
                >
                  <p className="type-kalam text-[0.95rem] leading-[1.7] text-[var(--color-ink-primary)]">
                    {heroPhoto.captionMarathi}
                  </p>
                </figcaption>

                <p className="mt-4 px-5 type-meta text-[var(--color-ink-secondary)] sm:hidden">
                  {heroPhoto.captionMarathi}
                </p>
              </figure>
            </div>
          )}
        </div>
      </section>

      {/* ====================================================================
          CHAPTER 2 — ORGANISATION IDENTITY (CONCISE SUMMARY -> /about)
          Full history & milestones live on the dedicated /about page.
          ==================================================================== */}
      <section
        data-st-identity-section
        aria-labelledby="home-identity-heading"
        className="relative py-24 sm:py-32 lg:py-36"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 inset-y-6 rounded-[44px] bg-gradient-to-br from-[#F4D18B]/36 via-[#F4D18B]/18 to-[#52C4C7]/10 blur-2xl sm:inset-x-10"
        />

        <div className="editorial-container relative z-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div
              data-st-identity-left
              className="lg:col-span-5 will-change-transform"
            >
              <MaskedHeading
                as="h1"
                id="home-identity-heading"
                className="type-section-h1 text-[var(--color-ink-primary)]"
              >
                संस्थेची ओळख
              </MaskedHeading>
            </div>

            <div
              data-st-identity-right
              className="lg:col-span-7 will-change-transform"
            >
              <EditorialReveal>
                <p className="type-body max-w-[60ch] text-[var(--color-ink-secondary)]">
                  {HOME_EDITORIAL_CONTENT.identity.paragraphsMarathi[0]}
                </p>
              </EditorialReveal>

              <EditorialReveal delay={0.08} className="mt-6">
                <MagneticControl strength={7}>
                  <Link
                    to="/about"
                    className="editorial-link group inline-flex items-center gap-2 text-[0.95rem] text-[var(--color-ink-primary)]"
                  >
                    <span>इतिहास व सविस्तर परिचय वाचा</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={1.6}
                    />
                  </Link>
                </MagneticControl>
              </EditorialReveal>
            </div>
          </div>

          <div
            data-st-identity-deck
            className="origin-center will-change-transform"
          >
            <KineticIdentityPanels
              pillars={HOME_EDITORIAL_CONTENT.identity.pillarsMarathi}
            />
          </div>
        </div>
      </section>

      {/* ====================================================================
          SCROLL-DRIVEN DARK IMMERSION ZONE (MIDDLE 3 SECTIONS)
          Dynamic scroll layout choreography occurs at the Light <-> Dark
          transitions and across the rotating left-arc ScrollTimeline.
          ==================================================================== */}
      <div
        data-st-dark-zone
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
            CHAPTER 3 — CORE ACTIVITY AREAS SUMMARY (LIGHT -> DARK UNFOLDING)
            Full catalogues live on /activities and /examinations.
            ================================================================== */}
        <section
          data-st-entry-section
          aria-labelledby="home-activities-heading"
          className="relative py-24 sm:py-32 lg:py-36"
        >
          <div className="editorial-container relative z-10">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
              <div
                data-st-entry-left
                className="lg:col-span-6 will-change-transform"
              >
                <MaskedHeading
                  as="h1"
                  id="home-activities-heading"
                  className="type-section-h1 text-[#FFFFFF]"
                >
                  उपक्रम व कार्यक्षेत्र
                </MaskedHeading>
              </div>

              <div
                data-st-entry-right
                className="lg:col-span-6 will-change-transform"
              >
                <p className="type-body max-w-[54ch] text-[#FFFFFF]/78">
                  पुणे शहर मंडळातर्फे राबविले जाणारे प्रमुख शैक्षणिक उपक्रम,
                  कार्यशाळा आणि परीक्षा मार्गदर्शन.
                </p>
              </div>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
              {PUNE_ACTIVITY_AREAS_OVERVIEW.map((area, idx) => {
                const layout =
                  PUNE_SPATIAL_LAYOUT[idx] ?? PUNE_SPATIAL_LAYOUT[0];

                return (
                  <div
                    key={area.id}
                    data-st-unfold-card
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

                      <h2 className="type-subheading mt-5 text-[1.28rem] text-[#FFFFFF] sm:text-[1.42rem]">
                        {area.titleMarathi}
                      </h2>
                      <p className="type-body mt-3 max-w-[52ch] text-[#FFFFFF]/78">
                        {area.summaryMarathi}
                      </p>
                    </SpotlightTiltCard>
                  </div>
                );
              })}
            </div>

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
            CHAPTER 4 — ROTATING HALF-CIRCLE SCROLLTIMELINE
            ================================================================== */}
        <ScrollTimeline />

        {/* ==================================================================
            CHAPTER 5 — EDUCATIONAL CONTRIBUTION (DARK -> LIGHT DYNAMIC MORPH)
            Unique Homepage section with continuously flowing ribbon.
            ================================================================== */}
        <section
          data-st-exit-section
          aria-labelledby="home-contribution-heading"
          className="relative py-24 sm:py-32 lg:py-36"
        >
          <div className="mb-14 sm:mb-20">
            <VelocityEditorialRibbon items={KINETIC_RIBBON_TERMS} tone="dark" />
          </div>

          <div className="editorial-container relative z-10">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
              <div className="lg:col-span-5">
                <MaskedHeading
                  as="h1"
                  id="home-contribution-heading"
                  className="type-section-h1 text-[#FFFFFF]"
                >
                  शैक्षणिक योगदान
                </MaskedHeading>
              </div>

              <EditorialReveal delay={0.08} className="lg:col-span-7">
                <p className="type-lead max-w-[58ch] text-[#FFFFFF]/82">
                  {HOME_EDITORIAL_CONTENT.contribution.leadMarathi}
                </p>
              </EditorialReveal>
            </div>

            {/* Dynamic Scroll-Expanding Panoramic Frieze */}
            {contributionPhoto && (
              <figure
                data-st-exit-frieze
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
                <figcaption className="mt-4 px-5 type-kalam text-[0.94rem] text-[#FFFFFF]/78 sm:px-1">
                  {contributionPhoto.captionMarathi}
                </figcaption>
              </figure>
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

                  return (
                    <motion.div
                      key={point.title}
                      data-st-exit-folio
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
                        <h2 className="type-subheading mt-5 text-[#FFFFFF]">
                          {point.title}
                        </h2>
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
          CHAPTER 6 — LATEST NOTICES BRIEF (COMPACT STRIP -> /news)
          Full circular descriptions live on the dedicated /news page.
          ==================================================================== */}
      <section
        aria-labelledby="home-news-heading"
        className={`relative py-24 transition-colors duration-500 sm:py-32 lg:py-36 ${
          isDarkTheme ? 'text-[#FFFFFF]' : 'text-[var(--color-ink-primary)]'
        }`}
      >
        <EditorialReveal className="editorial-container relative z-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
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
            className="mt-10 space-y-2.5"
          >
            {latestAnnouncements.map((item) => {
              const isHovered = hoveredNewsId === item.id;
              const someoneHovered = hoveredNewsId !== null && !isHovered;

              return (
                <motion.li
                  key={item.id}
                  onMouseEnter={() => setHoveredNewsId(item.id)}
                  onFocus={() => setHoveredNewsId(item.id)}
                  animate={{ opacity: someoneHovered ? 0.52 : 1 }}
                  transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                  className="relative grid grid-cols-1 gap-3 rounded-[22px] px-6 py-5 sm:px-8 sm:py-6 lg:grid-cols-12 lg:items-center"
                >
                  {isHovered && (
                    <motion.div
                      layoutId={reducedMotion ? undefined : 'news-hover-glass'}
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 -z-10 rounded-[22px] ${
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
                      className={`pointer-events-none absolute inset-0 -z-20 rounded-[22px] ${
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
                      <span className="mt-0.5 block tabular-nums">
                        {item.publicationDateMarathi}
                      </span>
                    )}
                  </div>

                  <motion.div
                    animate={
                      reducedMotion ? undefined : { x: isHovered ? 8 : 0 }
                    }
                    transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                    className="lg:col-span-7"
                  >
                    <h2
                      className={`type-subheading text-[1.12rem] sm:text-[1.22rem] ${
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
                    </h2>
                  </motion.div>

                  <div className="lg:col-span-2 lg:text-right">
                    <Link
                      to={`/news?item=${item.id}`}
                      aria-label={`${item.titleMarathi} — सविस्तर वाचा`}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.86rem] transition-all duration-250 ${
                        isHovered
                          ? 'bg-[var(--color-ink-primary)] text-[#FFFFFF]'
                          : isDarkTheme
                            ? 'text-[#52C4C7]'
                            : 'text-[var(--color-ink-primary)]'
                      }`}
                    >
                      <span>पहा</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5"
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
          CHAPTER 7 — EDITORIAL CONCLUSION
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
                <EditorialReveal delay={0.08}>
                  <p className="type-lead mt-5 max-w-[54ch] text-[var(--color-ink-secondary)]">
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
    </main>
  );
}
