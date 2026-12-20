/* Apple Design foundation batch 1, written by Doubao (employee), integrated and audited by Muse. */
import type { ReactNode } from 'react';

export interface LoadingProps {
  /** When false, renders children instead of the indicator. */
  loading?: boolean;
  /** Content rendered when loading is false. */
  children?: ReactNode;
  /** Visible label beside or below the spinner. */
  label?: ReactNode;
  /** Spinner and label size. */
  size?: 'sm' | 'md' | 'lg';
  /** Semantic tone applied to the spinner. */
  tone?: 'neutral' | 'up' | 'down' | 'warning' | 'danger';
  /** Inline row layout or stacked column layout. */
  layout?: 'inline' | 'stacked';
  /** Accessible label used when no visible label is provided. */
  ariaLabel?: string;
  /** Extra class names appended to the root. */
  className?: string;
}

export function Loading({
  loading = true,
  children,
  label,
  size = 'md',
  tone = 'neutral',
  layout = 'inline',
  ariaLabel,
  className,
}: LoadingProps) {
  if (!loading) return <>{children}</>;

  const hasLabel = label !== undefined && label !== null;
  const classes = [
    'ad-loading',
    `ad-loading--${layout}`,
    `ad-loading--${size}`,
    className,
  ].filter(Boolean).join(' ');

  return (
    <div
      className={classes}
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label={hasLabel ? ariaLabel : (ariaLabel ?? 'Loading')}
      data-tone={tone}
    >
      <svg className={`ad-activity ad-activity--${size}`} viewBox="0 0 24 24" aria-hidden="true">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, index) => (
          <line
            key={angle}
            x1="12"
            y1="3"
            x2="12"
            y2="7"
            opacity={0.18 + index * 0.11}
            transform={`rotate(${angle} 12 12)`}
          />
        ))}
      </svg>
      {hasLabel ? <span className="ad-loading__label">{label}</span> : null}
    </div>
  );
}

export default Loading;