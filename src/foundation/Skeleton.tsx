/* Apple Design foundation batch 1, written by Doubao (employee), integrated and audited by Muse. */
import type { CSSProperties, ReactNode } from 'react';

export interface SkeletonProps {
  /** When false, renders children instead of placeholders. */
  loading?: boolean;
  /** Content rendered when loading is false. */
  children?: ReactNode;
  /** Placeholder geometry. */
  shape?: 'text' | 'rect' | 'circle';
  /** Number of text lines; ignored for rect and circle shapes. */
  lines?: number;
  /** Placeholder size. */
  size?: 'sm' | 'md' | 'lg';
  /** Explicit inline width override. */
  width?: CSSProperties['width'];
  /** Explicit inline height override. */
  height?: CSSProperties['height'];
  /** Explicit radius token override. */
  radius?: 'sm' | 'md' | 'lg';
  /** Accessible status label for the loading region. */
  ariaLabel?: string;
  /** Extra class names appended to the root. */
  className?: string;
}

export function Skeleton({
  loading = true,
  children,
  shape = 'text',
  lines = 1,
  size = 'md',
  width,
  height,
  radius,
  ariaLabel = 'Loading',
  className,
}: SkeletonProps) {
  if (!loading) return <>{children}</>;

  const safeLines = Number.isFinite(lines) ? Math.max(1, Math.floor(lines)) : 1;
  const count = shape === 'text' ? safeLines : 1;
  const classes = ['ad-skeleton', className].filter(Boolean).join(' ');

  return (
    <div
      className={classes}
      role="status"
      aria-busy="true"
      aria-label={ariaLabel}
    >
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          className={[
            'ad-skeleton__item',
            `ad-skeleton__item--${shape}`,
            `ad-skeleton__item--${size}`,
          ].join(' ')}
          style={{
            width,
            height,
            borderRadius: radius ? `var(--ad-radius-${radius})` : undefined,
          }}
        />
      ))}
    </div>
  );
}

export default Skeleton;