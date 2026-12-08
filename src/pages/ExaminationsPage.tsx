import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { PageIntro } from '../components/PageIntro';
import {
  EXAMINATIONS_INTRO,
  EXAM_DOCUMENTS,
  VERIFIED_EXAM_FAQS,
  VERIFIED_MGAM_EXAMS,
} from '../content/examinations';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { EASE_EDITORIAL, MOTION_DURATION } from '../motion/config';
import {
  EditorialDisclosure,
  EditorialReveal,
  EditorialStaggerItem,
  MaskedHeading,
} from '../motion/primitives';

export default function ExaminationsPage() {
  const reducedMotion = useReducedMotion();
  const verifiedExams = VERIFIED_MGAM_EXAMS.filter((e) => e.status === 'verified');
  const verifiedFaqs = VERIFIED_EXAM_FAQS.filter((f) => f.status === 'verified');
  const verifiedDocuments = EXAM_DOCUMENTS.filter((d) => d.status === 'verified');

  const [selectedExamId, setSelectedExamId] = useState<string>(
    verifiedExams[0]?.id ?? 'ganit-sambodh',
  );
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    verifiedFaqs[0]?.id ?? null,
  );

  const selectedExam =
    verifiedExams.find((e) => e.id === selectedExamId) ?? verifiedExams[0];

  return (
    <main className="bg-[var(--color-canvas)] text-[var(--color-ink-primary)]">
      <PageIntro
        indexMarathi="०४"
        subtitleMarathi="गणित परीक्षा प्रणाली व अधिकृत संदर्भ"
        titleMarathi="परीक्षा व निकाल"
        leadMarathi={EXAMINATIONS_INTRO.leadMarathi}
      />

      {/* Verified Policy Callout on Warm Sand (#F4D18B) */}
      <section className="bg-[var(--color-surface-sand)] py-8 text-[var(--color-ink-primary)]">
        <EditorialReveal
          immediate
          delay={0.1}
          className="editorial-container flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
        >
          <p className="max-w-[76ch] text-[0.95rem] leading-[1.8]">
            {EXAMINATIONS_INTRO.officialPolicyNoteMarathi}
          </p>
          <a
            href={EXAMINATIONS_INTRO.mgamResultsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[44px] items-center gap-2 bg-[var(--color-ink-primary)] px-5 py-2.5 text-[0.9rem] text-[var(--color-canvas)] transition-colors duration-200 hover:bg-[var(--color-brand-coral)] whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <span>अधिकृत महामंडळ निकाल (mgam.co.in)</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.6}
            />
          </a>
        </EditorialReveal>
      </section>

      {/* Four-Level MGAM Examination Explorer */}
      <section
        aria-labelledby="exam-categories-heading"
        className="border-b border-[var(--color-border-hairline)] py-16 sm:py-24"
      >
        <div className="editorial-container">
          <div className="max-w-[700px]">
            <EditorialReveal>
              <p className="text-[0.825rem] text-[var(--color-ink-muted)]">
                महाराष्ट्र गणित अध्यापक महामंडळ (MGAM) परीक्षा प्रणाली
              </p>
            </EditorialReveal>
            <MaskedHeading
              as="h2"
              id="exam-categories-heading"
              className="type-heading mt-3 text-[var(--color-ink-primary)]"
            >
              चार स्तरीय गणित परीक्षा रचना
            </MaskedHeading>
          </div>

          {/* Interactive Examination Selector Tabs with Shared Coral Indicator */}
          <div
            role="tablist"
            aria-label="गणित परीक्षा निवडा"
            className="mt-10 grid grid-cols-1 gap-2 border-b border-[var(--color-border-hairline)] pb-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {verifiedExams.map((exam) => {
              const isSelected = exam.id === selectedExam?.id;
              return (
                <button
                  key={exam.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`exam-panel-${exam.id}`}
                  onClick={() => setSelectedExamId(exam.id)}
                  className={`relative flex flex-col items-start border p-5 text-left transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-[var(--color-ink-primary)] bg-[var(--color-ink-primary)] text-[var(--color-canvas)]'
                      : 'border-[var(--color-border-hairline)] bg-[var(--color-canvas)] text-[var(--color-ink-primary)] hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface-subtle)]'
                  }`}
                >
                  <span
                    className={`font-mono text-[0.8rem] tabular-nums ${
                      isSelected
                        ? 'text-[var(--color-surface-sand)]'
                        : 'text-[var(--color-ink-muted)]'
                    }`}
                  >
                    {exam.indexMarathi}
                  </span>
                  <span className="mt-2 font-heading text-[1.15rem] leading-[1.4]">
                    {exam.nameMarathi}
                  </span>
                  <span
                    className={`mt-1 text-[0.8rem] ${
                      isSelected
                        ? 'text-[var(--color-canvas)]/75'
                        : 'text-[var(--color-ink-muted)]'
                    }`}
                  >
                    {exam.targetClassesMarathi}
                  </span>

                  {isSelected && (
                    <motion.span
                      layoutId={reducedMotion ? undefined : 'exam-active-indicator'}
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-[3px] bg-[var(--color-brand-coral)]"
                      transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Selected Examination Editorial Specification with Calm Crossfade */}
          <AnimatePresence mode="wait" initial={false}>
            {selectedExam && (
              <motion.div
                key={selectedExam.id}
                id={`exam-panel-${selectedExam.id}`}
                role="tabpanel"
                className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: MOTION_DURATION.ui + 0.08, ease: EASE_EDITORIAL }}
              >
                <div className="lg:col-span-5">
                  <p className="text-[0.85rem] text-[var(--color-brand-coral)]">
                    {selectedExam.levelLabelMarathi}
                  </p>
                  <h3 className="type-heading mt-2 text-[var(--color-ink-primary)]">
                    {selectedExam.nameMarathi}
                  </h3>
                  <p className="type-body mt-5 text-[var(--color-ink-secondary)]">
                    {selectedExam.descriptionMarathi}
                  </p>
                  <a
                    href={selectedExam.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-6 inline-flex items-center gap-1.5 text-[0.9rem] text-[var(--color-ink-primary)] transition-colors duration-200 hover:text-[var(--color-brand-coral)]"
                  >
                    <span>महामंडळ मूळ परीक्षा माहिती पहा</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.6}
                    />
                  </a>
                </div>

                <div className="lg:col-span-7">
                  <dl className="divide-y divide-[var(--color-border-hairline)] border-t border-b border-[var(--color-border-hairline)]">
                    <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                      <dt className="text-[0.875rem] text-[var(--color-ink-muted)] sm:col-span-4">
                        पात्रता / इयत्ता
                      </dt>
                      <dd className="text-[0.975rem] text-[var(--color-ink-primary)] sm:col-span-8">
                        {selectedExam.targetClassesMarathi}
                      </dd>
                    </div>

                    <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                      <dt className="text-[0.875rem] text-[var(--color-ink-muted)] sm:col-span-4">
                        वार्षिक आयोजन कालावधी
                      </dt>
                      <dd className="text-[0.975rem] text-[var(--color-ink-primary)] sm:col-span-8">
                        {selectedExam.schedulePatternMarathi}
                      </dd>
                    </div>

                    <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                      <dt className="text-[0.875rem] text-[var(--color-ink-muted)] sm:col-span-4">
                        परीक्षा स्वरूप व गुण
                      </dt>
                      <dd className="text-[0.975rem] leading-[1.75] text-[var(--color-ink-primary)] sm:col-span-8">
                        {selectedExam.formatMarathi}
                      </dd>
                    </div>

                    {selectedExam.mediumsMarathi && (
                      <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                        <dt className="text-[0.875rem] text-[var(--color-ink-muted)] sm:col-span-4">
                          माध्यम व अभ्यासक्रम
                        </dt>
                        <dd className="text-[0.975rem] text-[var(--color-ink-primary)] sm:col-span-8">
                          {selectedExam.mediumsMarathi}
                        </dd>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                      <dt className="text-[0.875rem] text-[var(--color-ink-muted)] sm:col-span-4">
                        नियोजन व व्यवस्थापन
                      </dt>
                      <dd className="text-[0.975rem] leading-[1.75] text-[var(--color-ink-secondary)] sm:col-span-8">
                        {selectedExam.organisingNoteMarathi}
                      </dd>
                    </div>

                    {selectedExam.publicationsMarathi && (
                      <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                        <dt className="text-[0.875rem] text-[var(--color-ink-muted)] sm:col-span-4">
                          अधिकृत संदर्भ प्रकाशने
                        </dt>
                        <dd className="space-y-1.5 text-[0.95rem] text-[var(--color-ink-primary)] sm:col-span-8">
                          {selectedExam.publicationsMarathi.map((pub) => (
                            <div key={pub}>{pub}</div>
                          ))}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Registration, Important Dates, Previous Papers & Results Readiness */}
      <section
        aria-labelledby="exam-logistics-heading"
        className="border-b border-[var(--color-border-hairline)] bg-[var(--color-surface-subtle)] py-16 sm:py-24"
      >
        <div className="editorial-container">
          <MaskedHeading
            as="h2"
            id="exam-logistics-heading"
            className="type-heading text-[var(--color-ink-primary)]"
          >
            नोंदणी, महत्त्वाच्या तारखा, प्रश्नपत्रिका व निकाल
          </MaskedHeading>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
            <EditorialStaggerItem
              index={0}
              className="border-t border-[var(--color-border-strong)] pt-6"
            >
              <p className="text-[0.8rem] text-[var(--color-ink-muted)]">०१ · नोंदणी व शुल्क</p>
              <h3 className="mt-2 font-heading text-[1.2rem] text-[var(--color-ink-primary)]">
                अर्ज प्रक्रिया व परीक्षा शुल्क
              </h3>
              <p className="mt-3 text-[0.95rem] leading-[1.8] text-[var(--color-ink-secondary)]">
                चालू शैक्षणिक वर्षाचे अर्ज दिनांक, परीक्षा शुल्क व पुणे शहर केंद्रांची यादी
                महामंडळाचे अधिकृत जून परिपत्रक प्राप्त झाल्यावर येथे प्रकाशित केली जाईल.
              </p>
            </EditorialStaggerItem>

            <EditorialStaggerItem
              index={1}
              className="border-t border-[var(--color-border-strong)] pt-6"
            >
              <p className="text-[0.8rem] text-[var(--color-ink-muted)]">०२ · निकाल व पुनर्तपासणी</p>
              <h3 className="mt-2 font-heading text-[1.2rem] text-[var(--color-ink-primary)]">
                अधिकृत महामंडळ निकाल विभाग
              </h3>
              <p className="mt-3 text-[0.95rem] leading-[1.8] text-[var(--color-ink-secondary)]">
                राज्यस्तरीय गणित प्रज्ञा स्पर्धा निकाल व पुनर्तपासणी अद्यतने थेट महामंडळाच्या
                अधिकृत पोर्टलवर उपलब्ध आहेत.
              </p>
              <a
                href={EXAMINATIONS_INTRO.mgamResultsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-4 inline-flex items-center gap-1.5 text-[0.9rem] text-[var(--color-ink-primary)] hover:text-[var(--color-brand-coral)]"
              >
                <span>mgam.co.in निकाल विभाग</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.6}
                />
              </a>
            </EditorialStaggerItem>

            <EditorialStaggerItem
              index={2}
              className="border-t border-[var(--color-border-strong)] pt-6"
            >
              <p className="text-[0.8rem] text-[var(--color-ink-muted)]">०३ · दस्तऐवज व प्रश्नपत्रिका</p>
              <h3 className="mt-2 font-heading text-[1.2rem] text-[var(--color-ink-primary)]">
                मागील प्रश्नपत्रिका व परिपत्रके
              </h3>
              {verifiedDocuments.length > 0 ? (
                <ul className="mt-3 space-y-2 text-[0.925rem]">
                  {verifiedDocuments.map((doc) => (
                    <li key={doc.id}>
                      <a
                        href={doc.fileUrl}
                        className="editorial-link text-[var(--color-ink-primary)]"
                      >
                        {doc.titleMarathi} ({doc.academicYearMarathi})
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-[0.95rem] leading-[1.8] text-[var(--color-ink-secondary)]">
                  अधिकृत परवानगीप्राप्त पीडीएफ परिपत्रके व मागील प्रश्नपत्रिका संच उपलब्ध
                  झाल्यानंतर या दस्तऐवज विभागात थेट डाउनलोडसाठी जोडले जातील.
                </p>
              )}
            </EditorialStaggerItem>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions (Animated EditorialDisclosure Accordion) */}
      <section aria-labelledby="exam-faq-heading" className="py-16 sm:py-24">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <EditorialReveal className="lg:col-span-4">
              <p className="text-[0.825rem] text-[var(--color-ink-muted)]">सामान्य प्रश्न</p>
              <h2
                id="exam-faq-heading"
                className="type-heading mt-3 text-[var(--color-ink-primary)]"
              >
                परीक्षांविषयी महत्त्वाचे प्रश्न
              </h2>
              <p className="type-body mt-4 text-[var(--color-ink-secondary)]">
                महाराष्ट्र गणित अध्यापक महामंडळाच्या अधिकृत माहितीवर आधारित उत्तरे.
              </p>
            </EditorialReveal>

            <div className="lg:col-span-8">
              <div className="divide-y divide-[var(--color-border-hairline)] border-t border-b border-[var(--color-border-hairline)]">
                {verifiedFaqs.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${faq.id}`}
                        className="flex min-h-[58px] w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                      >
                        <span className="font-heading text-[1.15rem] leading-[1.5] text-[var(--color-ink-primary)]">
                          {faq.questionMarathi}
                        </span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-5 w-5 shrink-0 text-[var(--color-ink-muted)] transition-transform duration-300 ${
                            isOpen ? 'rotate-180 text-[var(--color-brand-coral)]' : ''
                          }`}
                          strokeWidth={1.6}
                        />
                      </button>

                      <EditorialDisclosure
                        id={`faq-answer-${faq.id}`}
                        isOpen={isOpen}
                        className="pb-6 pr-8 type-body text-[var(--color-ink-secondary)]"
                      >
                        <p>{faq.answerMarathi}</p>
                      </EditorialDisclosure>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
