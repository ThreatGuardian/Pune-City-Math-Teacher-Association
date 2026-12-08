import { EditorialReveal, HairlineDraw, MaskedHeading } from '../motion/primitives';

interface PageIntroProps {
  indexMarathi: string;
  subtitleMarathi: string;
  titleMarathi: string;
  leadMarathi: string;
}

/**
 * Reusable Editorial Chapter Header for Inner Pages
 *
 * Uses generous whitespace, Devanagari index alignment, masked display
 * typography, coral hairline draw, and a quiet 1px base rule.
 */
export function PageIntro({
  indexMarathi,
  subtitleMarathi,
  titleMarathi,
  leadMarathi,
}: PageIntroProps) {
  return (
    <section className="border-b border-[var(--color-border-hairline)] bg-[var(--color-canvas)] pt-12 pb-14 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24">
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <EditorialReveal immediate>
              <p className="text-[0.875rem] text-[var(--color-ink-muted)] tabular-nums">
                {indexMarathi} · {subtitleMarathi}
              </p>
            </EditorialReveal>
            <MaskedHeading
              as="h1"
              immediate
              delay={0.04}
              className="type-display mt-4 text-[var(--color-ink-primary)]"
            >
              {titleMarathi}
            </MaskedHeading>
          </div>
          <div className="lg:col-span-4 lg:pb-1">
            <HairlineDraw
              immediate
              delay={0.14}
              className="mb-4 h-[2px] w-12 bg-[var(--color-brand-coral)]"
            />
            <EditorialReveal immediate delay={0.12}>
              <p className="type-body text-[var(--color-ink-secondary)]">
                {leadMarathi}
              </p>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
