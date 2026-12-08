import { Link, useLocation } from 'react-router-dom';
import { NAVIGATION_ROUTES, SITE_IDENTITY } from '../content/navigation';
import { EditorialReveal } from '../motion/primitives';
import { Monogram } from './Monogram';

/**
 * Grounded Editorial Colophon Footer (Deep Obsidian #1B1C20)
 * Pure whitespace separation with zero external reference clutter.
 */
export function Footer() {
  const { pathname } = useLocation();

  return (
    <footer
      data-surface="dark"
      className="bg-[#1B1C20] text-[var(--color-canvas)]"
    >
      <EditorialReveal className="editorial-container py-20 sm:py-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left Institutional Colophon Identity (5 cols) */}
          <div className="lg:col-span-5">
            <Link
              to="/"
              aria-label={`${SITE_IDENTITY.nameMarathi} — मुख्यपृष्ठ`}
              className="inline-block transition-opacity duration-200 hover:opacity-80"
            >
              <Monogram tone="light" size="md" />
            </Link>

            <h2 className="type-section-h2 mt-6 text-[var(--color-canvas)]">
              {SITE_IDENTITY.nameMarathi}
            </h2>
            <p className="type-body mt-3 max-w-[38ch] text-[var(--color-canvas)]/70">
              पुणे शहरातील गणित शिक्षक, विद्यार्थी आणि शालेय गणित शिक्षणाच्या गुणवत्तेसाठी
              कार्यरत शैक्षणिक व्यासपीठ.
            </p>
          </div>

          {/* Right 8-Chapter Navigation Index (7 cols) */}
          <nav
            aria-label="तळटीप नेव्हिगेशन"
            className="lg:col-span-7 lg:pl-6"
          >
            <ul className="grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
              {NAVIGATION_ROUTES.map((route) => {
                const isActive = pathname === route.path;
                return (
                  <li key={route.id}>
                    <Link
                      to={route.path}
                      aria-current={isActive ? 'page' : undefined}
                      className="group flex min-h-[46px] items-baseline gap-4 rounded-xl px-3 py-2.5 transition-colors duration-200 hover:bg-white/[0.06]"
                    >
                      <span className="type-meta w-6 shrink-0 text-[var(--color-surface-sand)] tabular-nums">
                        {route.indexMarathi}
                      </span>
                      <span
                        className={`editorial-link text-[0.95rem] ${
                          isActive
                            ? 'text-[var(--color-brand-teal)]'
                            : 'text-[var(--color-canvas)] group-hover:text-[var(--color-surface-sand)]'
                        }`}
                      >
                        {route.labelMarathi}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Quiet Bottom Colophon Line */}
        <div className="mt-16 flex flex-col gap-2 type-meta text-[var(--color-canvas)]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>{SITE_IDENTITY.nameMarathi}</p>
          <p>{SITE_IDENTITY.nameEnglish}</p>
        </div>
      </EditorialReveal>
    </footer>
  );
}
