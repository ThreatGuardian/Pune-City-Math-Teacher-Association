import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { PageIntro } from '../components/PageIntro';
import { VERIFIED_ANNOUNCEMENTS } from '../content/announcements';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { EASE_EDITORIAL, MOTION_DURATION } from '../motion/config';
import { EditorialDisclosure } from '../motion/primitives';

type NewsScopeFilter = 'all' | 'pune' | 'mgam';

export default function NewsPage() {
  const reducedMotion = useReducedMotion();
  const [searchParams, setSearchParams] = useSearchParams();
  const [scopeFilter, setScopeFilter] = useState<NewsScopeFilter>('all');

  const verifiedItems = VERIFIED_ANNOUNCEMENTS.filter(
    (item) => item.status === 'verified',
  );

  const initialQueryId = searchParams.get('item');
  const [expandedId, setExpandedId] = useState<string | null>(
    initialQueryId && verifiedItems.some((i) => i.id === initialQueryId)
      ? initialQueryId
      : verifiedItems[0]?.id ?? null,
  );

  useEffect(() => {
    const paramId = searchParams.get('item');
    if (paramId && verifiedItems.some((i) => i.id === paramId)) {
      setExpandedId(paramId);
    }
  }, [searchParams, verifiedItems]);

  const visibleItems =
    scopeFilter === 'all'
      ? verifiedItems
      : verifiedItems.filter((item) => item.scope === scopeFilter);

  const toggleItem = (id: string) => {
    const next = expandedId === id ? null : id;
    setExpandedId(next);
    if (next) {
      setSearchParams({ item: next }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  return (
    <main className="bg-[var(--color-canvas)] text-[var(--color-ink-primary)]">
      <PageIntro
        indexMarathi="०७"
        subtitleMarathi="अधिकृत सूचना व परिपत्रके"
        titleMarathi="बातम्या व सूचना"
        leadMarathi="पुणे शहर गणित अध्यापक संघ व महाराष्ट्र गणित अध्यापक महामंडळ यांच्या अधिकृत सूचना, निकाल संदर्भ व परिपत्रकांची पडताळलेली सूची."
      />

      {/* Scope Filter Bar */}
      <section className="border-b border-[var(--color-border-hairline)] bg-[var(--color-surface-subtle)] py-6">
        <div className="editorial-container flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.875rem] text-[var(--color-ink-secondary)]">
            केवळ अधिकृत व पडताळलेल्या सूचनाच येथे प्रकाशित केल्या जातात
          </p>

          <div role="group" aria-label="सूचना स्तर निवडा" className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: 'सर्व सूचना' },
                { id: 'pune', label: 'पुणे शहर संघ' },
                { id: 'mgam', label: 'महाराष्ट्र महामंडळ (MGAM)' },
              ] as { id: NewsScopeFilter; label: string }[]
            ).map((tab) => {
              const active = scopeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setScopeFilter(tab.id)}
                  aria-pressed={active}
                  className={`min-h-[42px] px-4 py-2 text-[0.85rem] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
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

      {/* Typographic Hairline-Divided Announcement Index */}
      <section aria-label="सूचना यादी" className="editorial-container py-16 sm:py-24">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={scopeFilter}
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: MOTION_DURATION.ui + 0.06, ease: EASE_EDITORIAL }}
          >
            {visibleItems.length > 0 ? (
              <ul className="divide-y divide-[var(--color-border-hairline)] border-t border-b border-[var(--color-border-hairline)]">
                {visibleItems.map((item) => {
                  const isExpanded = expandedId === item.id;

                  return (
                    <li key={item.id} className="py-8">
                      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start">
                        <div className="text-[0.825rem] text-[var(--color-ink-muted)] lg:col-span-3">
                          <p className="text-[var(--color-brand-coral)]">
                            {item.categoryMarathi}
                          </p>
                          {item.publicationDateMarathi && (
                            <p className="mt-1">{item.publicationDateMarathi}</p>
                          )}
                          <p className="mt-1.5 text-[0.8rem] text-[var(--color-ink-secondary)]">
                            {item.organisingBodyMarathi}
                          </p>
                        </div>

                        <div className="lg:col-span-9">
                          <button
                            type="button"
                            onClick={() => toggleItem(item.id)}
                            aria-expanded={isExpanded}
                            aria-controls={`announcement-body-${item.id}`}
                            className="group flex w-full items-start justify-between gap-4 text-left cursor-pointer"
                          >
                            <div>
                              <h2 className="font-heading text-[1.35rem] leading-[1.45] text-[var(--color-ink-primary)] transition-colors duration-200 group-hover:text-[var(--color-brand-coral)]">
                                {item.titleMarathi}
                              </h2>
                              <p className="mt-2.5 max-w-[68ch] text-[0.975rem] leading-[1.8] text-[var(--color-ink-secondary)]">
                                {item.shortDescriptionMarathi}
                              </p>
                            </div>

                            <ChevronDown
                              aria-hidden="true"
                              className={`mt-1.5 h-5 w-5 shrink-0 text-[var(--color-ink-muted)] transition-transform duration-300 ${
                                isExpanded
                                  ? 'rotate-180 text-[var(--color-brand-coral)]'
                                  : ''
                              }`}
                              strokeWidth={1.6}
                            />
                          </button>

                          <EditorialDisclosure
                            id={`announcement-body-${item.id}`}
                            isOpen={isExpanded}
                            className="mt-6 border-t border-[var(--color-border-hairline)] pt-6"
                          >
                            <div className="max-w-[66ch] space-y-4 type-body text-[var(--color-ink-primary)]">
                              {item.fullBodyMarathi.map((para, idx) => (
                                <p key={idx}>{para}</p>
                              ))}
                            </div>

                            {(item.externalUrl || item.attachmentUrl) && (
                              <div className="mt-6 flex flex-wrap items-center gap-6">
                                {item.externalUrl && (
                                  <a
                                    href={item.externalUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex min-h-[44px] items-center gap-2 bg-[var(--color-ink-primary)] px-5 py-2.5 text-[0.9rem] text-[var(--color-canvas)] transition-colors duration-200 hover:bg-[var(--color-brand-coral)]"
                                  >
                                    <span>
                                      {item.externalLabelMarathi ?? 'अधिकृत संदर्भ पहा'}
                                    </span>
                                    <ArrowUpRight
                                      aria-hidden="true"
                                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                      strokeWidth={1.6}
                                    />
                                  </a>
                                )}

                                {item.attachmentUrl && (
                                  <a
                                    href={item.attachmentUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="editorial-link text-[0.925rem] text-[var(--color-ink-primary)]"
                                  >
                                    {item.attachmentLabelMarathi ?? 'जोडलेला दस्तऐवज'}
                                  </a>
                                )}
                              </div>
                            )}
                          </EditorialDisclosure>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="max-w-[680px] border-t border-b border-[var(--color-border-hairline)] py-12">
                <h2 className="font-heading text-[1.3rem] text-[var(--color-ink-primary)]">
                  पुणे शहर संघाची नवीन अधिकृत सूचना सध्या प्रकाशित नाही
                </h2>
                <p className="type-body mt-3 text-[var(--color-ink-secondary)]">
                  पुणे शहर गणित अध्यापक संघामार्फत अधिकृत परिपत्रक किंवा स्थानिक सूचना जारी
                  केल्यानंतर त्या येथे तारीख व संदर्भ दस्तऐवजासह प्रकाशित केल्या जातील. राज्यस्तरीय
                  अद्यतनांसाठी ‘महाराष्ट्र महामंडळ (MGAM)’ विभाग निवडा.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </section>
    </main>
  );
}
