import { ArrowUpRight } from 'lucide-react';
import { PageIntro } from '../components/PageIntro';
import {
  COMMITTEE_INTRO,
  MGAM_PARENT_OFFICE_BEARERS,
  PUNE_COMMITTEE_MEMBERS,
} from '../content/committee';
import { SITE_IDENTITY } from '../content/navigation';
import { EditorialReveal, EditorialStaggerItem } from '../motion/primitives';

export default function CommitteePage() {
  const verifiedPuneMembers = PUNE_COMMITTEE_MEMBERS.filter(
    (m) => m.status === 'verified',
  );
  const verifiedMgamMembers = MGAM_PARENT_OFFICE_BEARERS.filter(
    (m) => m.status === 'verified',
  );

  return (
    <main className="bg-[var(--color-canvas)] text-[var(--color-ink-primary)]">
      <PageIntro
        indexMarathi="०५"
        subtitleMarathi="संघटनात्मक रचना व जबाबदारी"
        titleMarathi="कार्यकारिणी"
        leadMarathi={COMMITTEE_INTRO.leadMarathi}
      />

      {/* Section 1: Pune Shahar Ganit Adhyapak Sangh Committee */}
      <section
        aria-labelledby="pune-committee-heading"
        className="border-b border-[var(--color-border-hairline)] py-16 sm:py-24"
      >
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <EditorialReveal className="lg:col-span-4">
              <p className="text-[0.825rem] text-[var(--color-brand-teal-deep)]">
                पुणे शहर स्तर
              </p>
              <h2
                id="pune-committee-heading"
                className="type-heading mt-3 text-[var(--color-ink-primary)]"
              >
                {SITE_IDENTITY.nameMarathi} कार्यकारिणी
              </h2>
            </EditorialReveal>

            <div className="lg:col-span-8">
              {verifiedPuneMembers.length > 0 ? (
                <ul className="divide-y divide-[var(--color-border-hairline)] border-t border-b border-[var(--color-border-hairline)]">
                  {verifiedPuneMembers.map((member, idx) => (
                    <li key={member.id}>
                      <EditorialStaggerItem
                        index={idx}
                        staggerStep={0.045}
                        maxDelay={0.22}
                        className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                      >
                        <div className="sm:col-span-5">
                          <div className="flex items-baseline gap-3">
                            {member.indexMarathi && (
                              <span className="type-meta shrink-0 text-[var(--color-brand-teal-deep)] tabular-nums">
                                {member.indexMarathi}
                              </span>
                            )}
                            <p className="font-heading text-[1.18rem] text-[var(--color-ink-primary)]">
                              {member.fullNameMarathi}
                            </p>
                          </div>
                          {member.tenureMarathi && (
                            <p className="mt-1 text-[0.825rem] text-[var(--color-ink-muted)]">
                              कार्यकाळ · {member.tenureMarathi}
                            </p>
                          )}
                        </div>
                        <div className="sm:col-span-7">
                          <p className="text-[0.975rem] text-[var(--color-ink-primary)]">
                            {member.designationMarathi}
                          </p>
                          {member.schoolMarathi && (
                            <p className="mt-1 text-[0.9rem] text-[var(--color-ink-secondary)]">
                              {member.schoolMarathi}
                            </p>
                          )}
                          {member.responsibilityMarathi && (
                            <p className="mt-1 text-[0.9rem] text-[var(--color-ink-secondary)]">
                              {member.responsibilityMarathi}
                            </p>
                          )}
                        </div>
                      </EditorialStaggerItem>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="space-y-6 border-t border-[var(--color-border-hairline)] pt-6">
                  <div className="bg-[var(--color-surface-subtle)] border border-[var(--color-border-hairline)] p-6 sm:p-8">
                    <h3 className="font-heading text-[1.2rem] text-[var(--color-ink-primary)]">
                      अधिकृत कार्यकारिणी यादी पडताळणी प्रक्रियेत
                    </h3>
                    <p className="type-body mt-3 text-[var(--color-ink-secondary)]">
                      {COMMITTEE_INTRO.puneStatusNoteMarathi}
                    </p>
                  </div>

                  <div className="border-t border-[var(--color-border-hairline)] pt-6">
                    <h3 className="font-heading text-[1.1rem] text-[var(--color-ink-primary)]">
                      मागील कार्यकारिण्या
                    </h3>
                    <p className="mt-2 text-[0.95rem] leading-[1.8] text-[var(--color-ink-secondary)]">
                      {COMMITTEE_INTRO.previousCommitteesNoteMarathi}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Verified Parent Organisation (MGAM) State-Level Office-Bearers */}
      <section
        aria-labelledby="mgam-committee-heading"
        className="bg-[var(--color-surface-subtle)] py-16 sm:py-24"
      >
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <EditorialReveal className="lg:col-span-4">
              <p className="text-[0.825rem] text-[var(--color-brand-coral)]">
                राज्य स्तर · संलग्न मूळ संस्था (MGAM)
              </p>
              <h2
                id="mgam-committee-heading"
                className="type-heading mt-3 text-[var(--color-ink-primary)]"
              >
                {SITE_IDENTITY.parentNameMarathi} — प्रमुख पदाधिकारी संदर्भ
              </h2>
              <p className="type-body mt-4 text-[var(--color-ink-secondary)]">
                मूळ संस्थेच्या अधिकृत संकेतस्थळावरून (mgam.co.in) घेतलेला राज्यस्तरीय
                पदाधिकारी संदर्भ. हे पदाधिकारी राज्य महामंडळ स्तरावरील आहेत.
              </p>
              <a
                href="https://mgam.co.in/managementcomitte.php"
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-5 inline-flex items-center gap-1.5 text-[0.9rem] text-[var(--color-ink-primary)] hover:text-[var(--color-brand-coral)]"
              >
                <span>संपूर्ण राज्य कार्यकारिणी (mgam.co.in)</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.6}
                />
              </a>
            </EditorialReveal>

            <div className="lg:col-span-8">
              <ul className="divide-y divide-[var(--color-border-strong)] border-t border-b border-[var(--color-border-strong)]">
                {verifiedMgamMembers.map((member, idx) => (
                  <li key={member.id}>
                    <EditorialStaggerItem
                      index={idx}
                      staggerStep={0.045}
                      maxDelay={0.22}
                      className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                    >
                      <div className="sm:col-span-5">
                        <p className="font-heading text-[1.18rem] text-[var(--color-ink-primary)]">
                          {member.fullNameMarathi}
                        </p>
                        {member.divisionMarathi && (
                          <p className="mt-1 text-[0.825rem] text-[var(--color-ink-muted)]">
                            {member.divisionMarathi}
                          </p>
                        )}
                      </div>
                      <div className="sm:col-span-7">
                        <p className="text-[0.975rem] text-[var(--color-ink-primary)]">
                          {member.designationMarathi}
                        </p>
                        {member.responsibilityMarathi && (
                          <p className="mt-1 text-[0.9rem] text-[var(--color-ink-secondary)]">
                            {member.responsibilityMarathi}
                          </p>
                        )}
                      </div>
                    </EditorialStaggerItem>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
