/* Apple Design foundation batch 1, written by Doubao (employee), integrated and audited by Muse. */
import type { ReactNode } from 'react';

export interface EmptyStateProps {
  /** Main empty-state message. */
  title: ReactNode;
  /** Supporting explanation below the title. */
  description?: ReactNode;
  /** Optional icon shown in the circular icon well. */
  icon?: ReactNode;
  /** Optional action area, typically a Button. */
  action?: ReactNode;
  /** Empty-state spacing and type size. */
  size?: 'sm' | 'md' | 'lg';
  /** Semantic tone applied to the icon well. */
  tone?: 'neutral' | 'up' | 'down' | 'warning' | 'danger';
  /** Extra class names appended to the root. */
  className?: string;
}

export function EmptyState({
  title,
  description,
  icon,
  action,
  size = 'md',
  tone = 'neutral',
  className,
}: EmptyStateProps) {
  const hasDescription = description !== undefined && description !== null;
  const hasIcon = icon !== undefined && icon !== null;
  const hasAction = action !== undefined && action !== null;
  const classes = [
    'ad-empty',
    `ad-empty--${size}`,
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={classes} data-tone={tone}>
      {hasIcon ? <div className="ad-empty__icon" aria-hidden="true">{icon}</div> : null}
      <div className="ad-empty__title">{title}</div>
      {hasDescription ? <div className="ad-empty__description">{description}</div> : null}
      {hasAction ? <div className="ad-empty__action">{action}</div> : null}
    </div>
  );
}

export default EmptyState;