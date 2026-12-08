import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PageIntro } from '../components/PageIntro';
import { Lightbox } from '../components/Lightbox';
import { VERIFIED_GALLERY_PHOTOS } from '../content/gallery';
import type { GalleryPhoto } from '../content/types';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { EASE_EDITORIAL, MOTION_DURATION } from '../motion/config';
import { EditorialStaggerItem } from '../motion/primitives';

type GalleryCategoryFilter = 'all' | GalleryPhoto['category'];

const GALLERY_FILTERS: { id: GalleryCategoryFilter; label: string }[] = [
  { id: 'all', label: 'सर्व छायाचित्रे (१७)' },
  { id: 'sabha', label: 'कार्यशाळा व अध्यापन' },
  { id: 'adhiveshan', label: 'अधिवेशन व परीक्षा' },
];

export default function GalleryPage() {
  const reducedMotion = useReducedMotion();
  const [categoryFilter, setCategoryFilter] =
    useState<GalleryCategoryFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const verifiedPhotos = VERIFIED_GALLERY_PHOTOS.filter(
    (p) => p.status === 'verified',
  );
  const visiblePhotos =
    categoryFilter === 'all'
      ? verifiedPhotos
      : verifiedPhotos.filter((p) => p.category === categoryFilter);

  return (
    <main className="bg-[var(--color-canvas)] text-[var(--color-ink-primary)]">
      <PageIntro
        indexMarathi="०६"
        subtitleMarathi="उपक्रम, चर्चासत्रे व समुदाय छायाचित्रे"
        titleMarathi="गॅलरी"
        leadMarathi="गणित अध्यापकांचे सामूहिक संमेलन, राज्य अधिवेशन, वार्षिक सर्वसाधारण सभा व विद्यार्थी गुणगौरव समारंभाचा पडताळलेला छायाचित्र संग्रह."
      />

      {/* Category Filter & Attribution Governance Strip */}
      <section className="border-b border-[var(--color-border-hairline)] bg-[var(--color-surface-subtle)] py-6">
        <div className="editorial-container flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-[54ch] text-[0.875rem] leading-[1.7] text-[var(--color-ink-secondary)]">
            गणित अध्यापन, कार्यशाळा, संमेलने व विद्यार्थी उपक्रमांचे निवडक छायाचित्र संग्रह.
          </p>

          <div
            role="group"
            aria-label="गॅलरी विभाग निवडा"
            className="flex flex-wrap gap-2"
          >
            {GALLERY_FILTERS.map((filter) => {
              const active = categoryFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => {
                    setCategoryFilter(filter.id);
                    setLightboxIndex(null);
                  }}
                  aria-pressed={active}
                  className={`min-h-[42px] px-3.5 py-2 text-[0.85rem] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[var(--color-ink-primary)] text-[var(--color-canvas)]'
                      : 'bg-[var(--color-canvas)] text-[var(--color-ink-secondary)] border border-[var(--color-border-hairline)] hover:text-[var(--color-ink-primary)]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Photographic Archive with Staggered Entrance & Category Crossfade */}
      <section aria-label="छायाचित्र संग्रह" className="editorial-container py-16 sm:py-24">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={categoryFilter}
            className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-12"
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: MOTION_DURATION.ui + 0.06, ease: EASE_EDITORIAL }}
          >
            {visiblePhotos.map((photo, idx) => {
              // Editorial rhythm: alternate 7/5 and 5/7 pairings instead of uniform cards
              const rowIndex = Math.floor(idx / 2);
              const isLeft = idx % 2 === 0;
              const spanClass =
                visiblePhotos.length === 1
                  ? 'md:col-span-12'
                  : rowIndex % 2 === 0
                    ? isLeft
                      ? 'md:col-span-7'
                      : 'md:col-span-5'
                    : isLeft
                      ? 'md:col-span-5'
                      : 'md:col-span-7';

              return (
                <EditorialStaggerItem
                  key={photo.id}
                  index={idx}
                  staggerStep={0.055}
                  maxDelay={0.22}
                  className={spanClass}
                >
                  <figure>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`${photo.eventTitleMarathi} — छायाचित्र मोठ्या आकारात पहा`}
                      className="group block w-full overflow-hidden border border-[var(--color-border-hairline)] bg-[var(--color-surface-subtle)] text-left cursor-pointer"
                    >
                      <img
                        src={photo.src}
                        alt={photo.altMarathi}
                        width={photo.width}
                        height={photo.height}
                        referrerPolicy="no-referrer"
                        loading={idx < 2 ? 'eager' : 'lazy'}
                        className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                      />
                    </button>
                    <figcaption className="mt-3.5 pb-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 text-[0.8rem] text-[var(--color-ink-muted)]">
                        <span>{photo.eventTitleMarathi}</span>
                        {photo.yearMarathi && (
                          <span className="tabular-nums">{photo.yearMarathi}</span>
                        )}
                      </div>
                      <p className="mt-1.5 text-[0.925rem] leading-[1.7] text-[var(--color-ink-primary)]">
                        {photo.captionMarathi}
                      </p>
                    </figcaption>
                  </figure>
                </EditorialStaggerItem>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </section>

      <Lightbox
        photos={visiblePhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </main>
  );
}
