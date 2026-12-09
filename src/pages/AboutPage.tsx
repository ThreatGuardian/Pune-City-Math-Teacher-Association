import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageIntro } from '../components/PageIntro';
import {
  ABOUT_PAGE_CONTENT,
  VERIFIED_MGAM_AIMS,
  VERIFIED_TIMELINE_MILESTONES,
} from '../content/about';
import { getPhotoById } from '../content/gallery';
import { SITE_IDENTITY } from '../content/navigation';
import {
  EditorialImageReveal,
  EditorialReveal,
  EditorialStaggerItem,
  EditorialTimeline,
  MaskedHeading,
  ParallaxFrame,
} from '../motion/primitives';

export default function AboutPage() {
  const leadPhoto = getPhotoById('mgam-sabha-4');
  const adhiveshanPhoto = getPhotoById('mgam-adhiveshan-1');
  const discussionPhoto = getPhotoById('mgam-sabha-6');

  const verifiedAims = VERIFIED_MGAM_AIMS.filter((a) => a.status === 'verified');
  const verifiedTimeline = VERIFIED_TIMELINE_MILESTONES.filter(
    (m) => m.status === 'verified',
  );

  return (
    <main className="bg-[var(--color-canvas)] text-[var(--color-ink-primary)]">
      <PageIntro
        indexMarathi="०२"
        subtitleMarathi="संस्थेची ओळख व शैक्षणिक भूमिका"
        titleMarathi="आमच्याविषयी"
        leadMarathi={ABOUT_PAGE_CONTENT.introLeadMarathi}
      />

      {/* 1. Asymmetric Organisation Introduction + Desktop Parallax Lead Photo */}
      <section className="editorial-container py-16 sm:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <MaskedHeading
              as="h2"
              className="type-heading text-[var(--color-ink-primary)]"
            >
              {SITE_IDENTITY.nameMarathi}
            </MaskedHeading>
            <div className="mt-6 space-y-5 type-body text-[var(--color-ink-secondary)]">
              {ABOUT_PAGE_CONTENT.puneMandateParagraphs.map((para, idx) => (
                <EditorialStaggerItem key={idx} index={idx} staggerStep={0.07}>
                  <p>{para}</p>
                </EditorialStaggerItem>
              ))}
            </div>
          </div>

          {leadPhoto && (
            <ParallaxFrame
              src={leadPhoto.src}
              alt={leadPhoto.altMarathi}
              width={leadPhoto.width}
              height={leadPhoto.height}
              distance={16}
              className="lg:col-span-7"
              frameClassName="overflow-hidden border border-[var(--color-border-hairline)] bg-[var(--color-surface-subtle)]"
              imgClassName="aspect-[16/10] w-full object-cover"
              caption={
                <figcaption className="mt-3 text-[0.825rem] leading-[1.6] text-[var(--color-ink-muted)]">
                  {leadPhoto.captionMarathi} · {leadPhoto.attributionMarathi}
                </figcaption>
              }
            />
          )}
        </div>
      </section>

      {/* 2. Verified MGAM Objectives (Warm Sand Band #F4D18B) */}
      <section
        aria-labelledby="about-objectives-heading"
        className="bg-[var(--color-surface-sand)] py-16 sm:py-24 text-[var(--color-ink-primary)]"
      >
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <EditorialReveal className="lg:col-span-4">
              <p className="text-[0.825rem] text-[var(--color-ink-primary)]/75">
                अधिकृत उद्दिष्टे · महामंडळ संदर्भ
              </p>
              <h2
                id="about-objectives-heading"
                className="type-heading mt-3 text-[var(--color-ink-primary)]"
              >
                शैक्षणिक उद्दिष्टे व दृष्टी
              </h2>
              <p className="mt-4 text-[0.95rem] leading-[1.8] text-[var(--color-ink-primary)]/85">
                खालील उद्दिष्टे मूळ संस्था असलेल्या महाराष्ट्र गणित अध्यापक महामंडळाच्या
                अधिकृत दस्तऐवजातून (mgam.co.in) जशीच्या तशी पडताळून घेतली आहेत.
              </p>
            </EditorialReveal>

            <div className="lg:col-span-8">
              <ol className="divide-y divide-[var(--color-ink-primary)]/18 border-t border-b border-[var(--color-ink-primary)]/18">
                {verifiedAims.map((aim, idx) => (
                  <li key={aim.id}>
                    <EditorialStaggerItem
                      index={idx}
                      staggerStep={0.05}
                      className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6"
                    >
                      <span className="font-mono text-[0.85rem] text-[var(--color-ink-primary)]/70 tabular-nums sm:col-span-2">
                        ०{idx + 1}
                      </span>
                      <p className="text-[1.02rem] leading-[1.82] text-[var(--color-ink-primary)] sm:col-span-10">
                        {aim.textMarathi}
                      </p>
                    </EditorialStaggerItem>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Relationship with MGAM & Sticky Scroll-Drawn Chronological Timeline */}
      <section
        aria-labelledby="about-mgam-heading"
        className="border-b border-[var(--color-border-hairline)] py-16 sm:py-24"
      >
        <div className="editorial-container">
          <EditorialTimeline
            leftColSpanClass="lg:col-span-5"
            rightColSpanClass="lg:col-span-7"
            leftColumn={
              <>
                <MaskedHeading
                  as="h2"
                  id="about-mgam-heading"
                  className="type-heading text-[var(--color-ink-primary)]"
                >
                  महाराष्ट्र गणित अध्यापक महामंडळाशी संलग्नता
                </MaskedHeading>
                <div className="mt-6 space-y-5 type-body text-[var(--color-ink-secondary)]">
                  {ABOUT_PAGE_CONTENT.mgamRelationshipParagraphs.map((para, idx) => (
                    <EditorialStaggerItem key={idx} index={idx} staggerStep={0.07}>
                      <p>{para}</p>
                    </EditorialStaggerItem>
                  ))}
                </div>
                <EditorialReveal delay={0.12}>
                  <a
                    href={SITE_IDENTITY.parentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-6 inline-flex items-center gap-1.5 text-[0.925rem] text-[var(--color-ink-primary)] transition-colors duration-200 hover:text-[var(--color-brand-coral)]"
                  >
                    <span>महामंडळाचे अधिकृत संकेतस्थळ पहा (mgam.co.in)</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.6}
                    />
                  </a>
                </EditorialReveal>
              </>
            }
          >
            <p className="text-[0.825rem] text-[var(--color-ink-muted)]">
              पडताळलेली ऐतिहासिक वाटचाल (महामंडळ अभिलेख)
            </p>
            <ol className="mt-4 divide-y divide-[var(--color-border-hairline)] border-t border-b border-[var(--color-border-hairline)]">
              {verifiedTimeline.map((item, idx) => (
                <li key={item.id}>
                  <EditorialStaggerItem index={idx} staggerStep={0.07} className="py-7">
                    <p className="font-heading text-[1.15rem] text-[var(--color-brand-coral)]">
                      {item.yearMarathi}
                    </p>
                    <h3 className="mt-1.5 font-heading text-[1.25rem] text-[var(--color-ink-primary)]">
                      {item.titleMarathi}
                    </h3>
                    <p className="type-body mt-2.5 text-[var(--color-ink-secondary)]">
                      {item.descriptionMarathi}
                    </p>
                  </EditorialStaggerItem>
                </li>
              ))}
            </ol>
          </EditorialTimeline>
        </div>
      </section>

      {/* 4. Role in Supporting Mathematics Teachers, Students & Schools */}
      <section className="border-b border-[var(--color-border-hairline)] bg-[var(--color-surface-subtle)] py-16 sm:py-24">
        <div className="editorial-container">
          <div className="max-w-[680px]">
            <MaskedHeading
              as="h2"
              className="type-heading text-[var(--color-ink-primary)]"
            >
              शिक्षक, विद्यार्थी आणि शाळांसाठी भूमिका
            </MaskedHeading>
          </div>

          <div className="mt-10 divide-y divide-[var(--color-border-strong)] border-t border-b border-[var(--color-border-strong)]">
            {ABOUT_PAGE_CONTENT.teacherStudentRoles.map((role, idx) => (
              <EditorialStaggerItem
                key={role.index}
                index={idx}
                staggerStep={0.06}
                className="grid grid-cols-1 gap-4 py-7 sm:grid-cols-12 sm:gap-8"
              >
                <span className="font-mono text-[0.85rem] text-[var(--color-brand-teal-deep)] tabular-nums sm:col-span-2">
                  {role.index}
                </span>
                <h3 className="font-heading text-[1.25rem] text-[var(--color-ink-primary)] sm:col-span-3">
                  {role.audience}
                </h3>
                <p className="type-body text-[var(--color-ink-secondary)] sm:col-span-7">
                  {role.detail}
                </p>
              </EditorialStaggerItem>
            ))}
          </div>

          {/* Relevant Verified Photographs */}
          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-12">
            {adhiveshanPhoto && (
              <EditorialImageReveal
                src={adhiveshanPhoto.src}
                alt={adhiveshanPhoto.altMarathi}
                width={adhiveshanPhoto.width}
                height={adhiveshanPhoto.height}
                className="md:col-span-7"
                caption={
                  <figcaption className="mt-2.5 text-[0.825rem] leading-[1.6] text-[var(--color-ink-muted)]">
                    {adhiveshanPhoto.captionMarathi} ({adhiveshanPhoto.eventTitleMarathi})
                  </figcaption>
                }
              />
            )}

            {discussionPhoto && (
              <EditorialImageReveal
                src={discussionPhoto.src}
                alt={discussionPhoto.altMarathi}
                width={discussionPhoto.width}
                height={discussionPhoto.height}
                delay={0.08}
                className="md:col-span-5"
                caption={
                  <figcaption className="mt-2.5 text-[0.825rem] leading-[1.6] text-[var(--color-ink-muted)]">
                    {discussionPhoto.captionMarathi} ({discussionPhoto.eventTitleMarathi})
                  </figcaption>
                }
              />
            )}
          </div>
        </div>
      </section>

      {/* 5. Closing Navigation to Activities & Examinations */}
      <EditorialReveal className="editorial-container py-16 sm:py-20">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[0.85rem] text-[var(--color-ink-muted)]">पुढील वाचन</p>
            <h2 className="type-heading mt-2 text-[var(--color-ink-primary)]">
              उपक्रम आणि गणित परीक्षा रचना पहा
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/activities"
              className="group inline-flex min-h-[46px] items-center gap-2 bg-[var(--color-ink-primary)] px-6 py-3 text-[0.95rem] text-[var(--color-canvas)] transition-colors duration-200 hover:bg-[var(--color-brand-coral)] whitespace-nowrap shrink-0"
            >
              <span>उपक्रम व कार्यक्रम</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.6}
              />
            </Link>
            <Link
              to="/examinations"
              className="group inline-flex min-h-[46px] items-center gap-2 border border-[var(--color-ink-primary)] px-6 py-3 text-[0.95rem] text-[var(--color-ink-primary)] transition-colors duration-200 hover:border-[var(--color-brand-teal)] whitespace-nowrap shrink-0"
            >
              <span>परीक्षा व निकाल</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.6}
              />
            </Link>
          </div>
        </div>
      </EditorialReveal>
    </main>
  );
}
