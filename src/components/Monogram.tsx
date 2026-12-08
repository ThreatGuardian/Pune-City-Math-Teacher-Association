import { SITE_IDENTITY } from '../content/navigation';

interface MonogramProps {
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<MonogramProps['size']>, string> = {
  sm: 'text-[1.35rem] leading-none',
  md: 'text-[1.6rem] sm:text-[1.75rem] leading-none',
  lg: 'text-[2.25rem] sm:text-[2.75rem] leading-none',
};

/**
 * Modular Typographic Identity Component
 *
 * Uses strictly the approved Marathi monogram (पु.श.) without invented symbols.
 * Structured as a standalone module so an official emblem can replace it later
 * without changing header, menu, or footer templates.
 */
export function Monogram({
  tone = 'dark',
  size = 'md',
  className = '',
}: MonogramProps) {
  const colorClass =
    tone === 'light'
      ? 'text-[var(--color-canvas)]'
      : 'text-[var(--color-ink-primary)]';

  return (
    <span
      className={`inline-block font-display tracking-tight whitespace-nowrap select-none ${SIZE_CLASSES[size]} ${colorClass} ${className}`}
    >
      {SITE_IDENTITY.monogram}
    </span>
  );
}
