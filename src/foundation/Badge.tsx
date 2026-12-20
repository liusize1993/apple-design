/* Apple Design foundation batch 1, written by Doubao (employee), integrated and audited by Muse. */
import type { ReactNode } from 'react';

export interface BadgeProps {
  /** Anchor content; omit for a standalone badge. */
  children?: ReactNode;
  /** Optional numeric value rendered with a sign by default. */
  value?: number;
  /** Custom formatter for value; the default adds + or - to signed numbers. */
  formatValue?: (value: number) => string;
  /** Semantic tone of the badge. */
  tone?: 'neutral' | 'up' | 'down' | 'warning' | 'danger';
  /** Badge size. */
  size?: 'sm' | 'md' | 'lg';
  /** Extra class names appended to the root or standalone badge. */
  className?: string;
}

function formatSigned(value: number): string {
  const sign = value > 0 ? '+' : value < 0 ? '-' : '';
  return `${sign}${Math.abs(value)}`;
}

export function Badge({
  children,
  value,
  formatValue,
  tone = 'neutral',
  size = 'md',
  className,
}: BadgeProps) {
  const hasChildren = children !== undefined && children !== null;

  if (value === undefined) {
    if (!hasChildren) return null;
    return (
      <span className={['ad-badge', className].filter(Boolean).join(' ')}>
        {children}
      </span>
    );
  }

  const formatter = formatValue ?? formatSigned;
  const text = formatter(value);

  if (!hasChildren) {
    return (
      <span
        className={[
          'ad-badge__count',
          `ad-badge__count--${size}`,
          'ad-badge--standalone',
          className,
        ].filter(Boolean).join(' ')}
        data-tone={tone}
      >
        {text}
      </span>
    );
  }

  return (
    <span className={['ad-badge', className].filter(Boolean).join(' ')}>
      {children}
      <span
        className={['ad-badge__count', `ad-badge__count--${size}`].join(' ')}
        data-tone={tone}
      >
        {text}
      </span>
    </span>
  );
}

export default Badge;