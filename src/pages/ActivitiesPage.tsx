import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageIntro } from '../components/PageIntro';
import {
  ACTIVITIES_CATALOG,
  PUNE_ACTIVITY_AREAS_OVERVIEW,
} from '../content/activities';
import { getPhotoById } from '../content/gallery';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { EASE_EDITORIAL, MOTION_DURATION } from '../motion/config';
import {
  EditorialImageReveal,
  EditorialReveal,
  EditorialStaggerItem,
  MaskedHeading,
} from '../motion/primitives';

type ScopeFilter = 'all' | 'pune' | 'mgam';

export default function ActivitiesPage() {
  const reducedMotion = useReducedMotion();
  const [scopeFilter, setScopeFilter] = useState<ScopeFilter>('all');

  const verifiedPuneActivities = ACTIVITIES_CATALOG.filter(
    (a) => a.scope === 'pune' && a.status === 'verified',
  );
  const verifiedMgamActivities = ACTIVITIES_CATALOG.filter(
    (a) => a.scope === 'mgam' && a.status === 'verified',
  );

  const featuredMgam = verifiedMgamActivities[0];
  const featuredPhoto = featuredMgam?.photoId
    ? getPhotoById(featuredMgam.photoId)
    : undefined;
  const remainingMgam = verifiedMgamActivities.slice(1);

  return (
    <main className="bg-[var(--color-canvas)] text-[var(--color-ink-primary)]">
      <PageIntro
        indexMarathi="०३"
        subtitleMarathi="अध्यापक विकास, कार्यशाळा व शैक्षणिक उपक्रम"
        titleMarathi="उपक्रम व कार्यक्रम"
        leadMarathi="पुणे शहर मंडळाचे स्थानिक शैक्षणिक उपक्रम आणि महाराष्ट्र गणित अध्यापक महामंडळाचे राज्यस्तरीय उपक्रम येथे स्पष्टपणे स्वतंत्र विभागले आहेत."
      />

      {/* Interactive Scope Filter Bar */}
      <section className="border-b border-[var(--color-border-hairline)] bg-[var(--color-surface-subtle)] py-6">
        <div className="editorial-container flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.875rem] text-[var(--color-ink-secondary)]">
            आयोजक स्तराप्रमाणे उपक्रम पहा
          </p>
          <div role="group" aria-label="उपक्रम स्तर गाळणी" className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: 'दोन्ही स्तर' },
                { id: 'pune', label: 'अ. पुणे शहर मंडळ' },
                { id: 'mgam', label: 'ब. महाराष्ट्र महामंडळ (MGAM)' },
              ] as { id: ScopeFilter; label: string }[]
            ).map((tab) => {
              const active = scopeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setScopeFilter(tab.id)}
                  aria-pressed={active}
                  className={`min-h-[42px] px-4 py-2 text-[0.875rem] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[var(--color-ink-primary)] text-[var(--color-canvas)]'
                      : 'bg-[var(--color-canvas)] text-[var(--color-ink-secondary)] border border-[var(--color-border-hairline)] hover:text-[var(--color-ink-primary)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={scopeFilter}
          initial={reducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: MOTION_DURATION.ui + 0.06, ease: EASE_EDITORIAL }}
        >
          {/* SECTION A — पुणे शहर मंडळाचे उपक्रम */}
          {(scopeFilter === 'all' || scopeFilter === 'pune') && (
            <section
              aria-labelledby="pune-activities-heading"
              className="border-b border-[var(--color-border-hairline)] py-16 sm:py-24"
            >
              <div className="editorial-container">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <EditorialReveal className="lg:col-span-4">
                    <p className="text-[0.825rem] text-[var(--color-brand-teal-deep)]">
                      विभाग अ · पुणे शहर स्तर
                    </p>
                    <h2
                      id="pune-activities-heading"
                      className="type-heading mt-3 text-[var(--color-ink-primary)]"
                    >
                      पुणे शहर मंडळाचे उपक्रम
                    </h2>
                    <p className="type-body mt-4 text-[var(--color-ink-secondary)]">
                      पुणे शहरातील गणित अध्यापक व शाळांसाठी कार्यक्षेत्रातील प्रमुख शैक्षणिक घटक.
                    </p>
                  </EditorialReveal>

                  <div className="lg:col-span-8">
                    <div className="divide-y divide-[var(--color-border-hairline)] border-t border-b border-[var(--color-border-hairline)]">
                      {PUNE_ACTIVITY_AREAS_OVERVIEW.map((area, idx) => (
                        <EditorialStaggerItem
                          key={area.id}
                          index={idx}
                          staggerStep={0.05}
                          className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:gap-6"
                        >
                          <span className="font-mono text-[0.85rem] text-[var(--color-ink-muted)] tabular-nums sm:col-span-2">
                            {area.indexMarathi}
                          </span>
                          <div className="sm:col-span-10">
                            <h3 className="font-heading text-[1.25rem] text-[var(--color-ink-primary)]">
                              {area.titleMarathi}
                            </h3>
                            <p className="type-body mt-2 text-[var(--color-ink-secondary)]">
                              {area.summaryMarathi}
                            </p>
                          </div>
                        </EditorialStaggerItem>
                      ))}
                    </div>

                    {verifiedPuneActivities.length === 0 && (
                      <EditorialReveal
                        delay={0.1}
                        className="mt-8 bg-[var(--color-surface-subtle)] border border-[var(--color-border-hairline)] p-6 sm:p-7"
                      >
                        <p className="text-[0.95rem] leading-[1.8] text-[var(--color-ink-secondary)]">
                          पुणे शहर मंडळाच्या विशिष्ट दिनांक, स्थळ आणि छायाचित्रांसह उपक्रम नोंदी
                          अधिकृत पडताळणीनंतर येथे प्रकाशित केल्या जातील. राज्यस्तरीय महामंडळ
                          कार्यक्रम स्वतंत्रपणे विभाग ब मध्ये दर्शविले आहेत.
                        </p>
                      </EditorialReveal>
                    )}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* SECTION B — महाराष्ट्र गणित अध्यापक महामंडळाचे उपक्रम */}
          {(scopeFilter === 'all' || scopeFilter === 'mgam') && (
            <section
              aria-labelledby="mgam-activities-heading"
              className="py-16 sm:py-24"
            >
              <div className="editorial-container">
                <div className="max-w-[740px]">
                  <EditorialReveal>
                    <p className="text-[0.825rem] text-[var(--color-brand-coral)]">
                      विभाग ब · महाराष्ट्र स्तर · मूळ संस्था (MGAM)
                    </p>
                  </EditorialReveal>
                  <MaskedHeading
                    as="h2"
                    id="mgam-activities-heading"
                    className="type-heading mt-3 text-[var(--color-ink-primary)]"
                  >
                    महाराष्ट्र गणित अध्यापक महामंडळाचे उपक्रम
                  </MaskedHeading>
                  <EditorialReveal delay={0.08}>
                    <p className="type-body mt-4 text-[var(--color-ink-secondary)]">
                      महाराष्ट्र गणित अध्यापक महामंडळाच्या (mgam.co.in) अधिकृत अभिलेखांनुसार
                      राज्यभरात राबविले जाणारे प्रमुख शैक्षणिक कार्यक्रम व उपक्रम.
                    </p>
                  </EditorialReveal>
                </div>

                {/* Featured MGAM Programme Spread */}
                {featuredMgam && (
                  <article className="mt-12 grid grid-cols-1 gap-10 border-t border-b border-[var(--color-border-hairline)] py-12 lg:grid-cols-12 lg:items-center">
                    {featuredPhoto && (
                      <EditorialImageReveal
                        src={featuredPhoto.src}
                        alt={featuredPhoto.altMarathi}
                        width={featuredPhoto.width}
                        height={featuredPhoto.height}
                        className="lg:col-span-6"
                        imgClassName="aspect-[16/11] w-full object-cover"
                        caption={
                          <figcaption className="mt-2.5 text-[0.8rem] text-[var(--color-ink-muted)]">
                            {featuredPhoto.captionMarathi}
                          </figcaption>
                        }
                      />
                    )}

                    <EditorialReveal delay={0.08} className="lg:col-span-6 lg:pl-4">
                      <p className="text-[0.825rem] text-[var(--color-ink-muted)]">
                        {featuredMgam.categoryMarathi}
                        {featuredMgam.dateMarathi ? ` · ${featuredMgam.dateMarathi}` : ''}
                        {featuredMgam.locationMarathi ? ` · ${featuredMgam.locationMarathi}` : ''}
                      </p>
                      <h3 className="type-heading mt-3 text-[var(--color-ink-primary)]">
                        {featuredMgam.titleMarathi}
                      </h3>
                      <p className="type-body mt-4 text-[var(--color-ink-secondary)]">
                        {featuredMgam.descriptionMarathi}
                      </p>
                      <p className="mt-4 text-[0.85rem] text-[var(--color-ink-muted)]">
                        आयोजक · {featuredMgam.organisingBodyMarathi}
                      </p>
                      {featuredMgam.externalUrl && (
                        <a
                          href={featuredMgam.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group mt-5 inline-flex items-center gap-1.5 text-[0.9rem] text-[var(--color-ink-primary)] transition-colors duration-200 hover:text-[var(--color-brand-coral)]"
                        >
                          <span>{featuredMgam.externalLabelMarathi ?? 'अधिकृत संदर्भ पहा'}</span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            strokeWidth={1.6}
                          />
                        </a>
                      )}
                    </EditorialReveal>
                  </article>
                )}

                {/* Editorial Activity List */}
                <div className="divide-y divide-[var(--color-border-hairline)] border-b border-[var(--color-border-hairline)]">
                  {remainingMgam.map((activity, idx) => {
                    const photo = activity.photoId ? getPhotoById(activity.photoId) : undefined;
                    return (
                      <EditorialStaggerItem key={activity.id} index={idx} staggerStep={0.06}>
                        <article className="grid grid-cols-1 gap-8 py-10 lg:grid-cols-12 lg:items-start">
                          <div className="lg:col-span-4">
                            <p className="text-[0.8rem] text-[var(--color-ink-muted)]">
                              {activity.categoryMarathi}
                              {activity.locationMarathi ? ` · ${activity.locationMarathi}` : ''}
                            </p>
                            <h3 className="mt-2 font-heading text-[1.3rem] text-[var(--color-ink-primary)]">
                              {activity.titleMarathi}
                            </h3>
                            <p className="mt-3 text-[0.825rem] text-[var(--color-ink-muted)]">
                              आयोजक · {activity.organisingBodyMarathi}
                            </p>
                            {activity.externalUrl && (
                              <a
                                href={activity.externalUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group mt-4 inline-flex items-center gap-1.5 text-[0.875rem] text-[var(--color-ink-primary)] transition-colors duration-200 hover:text-[var(--color-brand-coral)]"
                              >
                                <span>{activity.externalLabelMarathi ?? 'अधिकृत दुवा'}</span>
                                <ArrowUpRight
                                  aria-hidden="true"
                                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                  strokeWidth={1.5}
                                />
                              </a>
                            )}
                          </div>

                          <div className={photo ? 'lg:col-span-5' : 'lg:col-span-8'}>
                            <p className="type-body text-[var(--color-ink-secondary)]">
                              {activity.descriptionMarathi}
                            </p>
                          </div>

                          {photo && (
                            <EditorialImageReveal
                              src={photo.src}
                              alt={photo.altMarathi}
                              width={photo.width}
                              height={photo.height}
                              className="lg:col-span-3"
                              caption={
                                <figcaption className="mt-2 text-[0.775rem] leading-[1.5] text-[var(--color-ink-muted)]">
                                  {photo.eventTitleMarathi}
                                </figcaption>
                              }
                            />
                          )}
                        </article>
                      </EditorialStaggerItem>
                    );
                  })}
                </div>
              </div>
            </section>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Closing Cross-Navigation */}
      <section className="border-t border-[var(--color-border-hairline)] bg-[var(--color-surface-subtle)] py-14">
        <div className="editorial-container flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-heading text-[1.2rem] text-[var(--color-ink-primary)]">
            गणित परीक्षा रचना किंवा छायाचित्र संग्रह पहा
          </p>
          <div className="flex flex-wrap gap-6">
            <Link
              to="/examinations"
              className="editorial-link group inline-flex items-center gap-2 text-[0.95rem] text-[var(--color-ink-primary)] hover:text-[var(--color-brand-coral)]"
            >
              <span>परीक्षा व निकाल</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.6}
              />
            </Link>
            <Link
              to="/gallery"
              className="editorial-link group inline-flex items-center gap-2 text-[0.95rem] text-[var(--color-ink-primary)] hover:text-[var(--color-brand-coral)]"
            >
              <span>छायाचित्र गॅलरी</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.6}
              />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
