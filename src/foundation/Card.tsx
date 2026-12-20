/* Apple Design foundation batch 1, written by Doubao (employee), integrated and audited by Muse. */
import type { KeyboardEvent, ReactNode } from 'react';

export interface CardProps {
  /** Main card content. */
  children?: ReactNode;
  /** Custom header content that replaces title and subtitle. */
  header?: ReactNode;
  /** Custom footer content. */
  footer?: ReactNode;
  /** Header title when no custom header is provided. */
  title?: ReactNode;
  /** Header subtitle when no custom header is provided. */
  subtitle?: ReactNode;
  /** Visual emphasis of the card. */
  variant?: 'primary' | 'secondary' | 'plain' | 'destructive';
  /** Card padding and gap size. */
  size?: 'sm' | 'md' | 'lg';
  /** Semantic tone applied to the border and state. */
  tone?: 'neutral' | 'up' | 'down' | 'warning' | 'danger';
  /** Whether the card is selected. */
  selected?: boolean;
  /** Disables interaction and dims the card. */
  disabled?: boolean;
  /** Replaces content with skeleton placeholders. */
  loading?: boolean;
  /** Accessible label for an interactive card. */
  ariaLabel?: string;
  /** Extra class names appended to the root. */
  className?: string;
  /** Makes the card interactive and is called on press, Enter, or Space. */
  onPress?: () => void;
}

export function Card({
  children,
  header,
  footer,
  title,
  subtitle,
  variant = 'primary',
  size = 'md',
  tone = 'neutral',
  selected = false,
  disabled = false,
  loading = false,
  ariaLabel,
  className,
  onPress,
}: CardProps) {
  const blocked = disabled || loading;
  const interactive = Boolean(onPress);
  const hasHeader = header !== undefined && header !== null;
  const hasTitle = title !== undefined && title !== null;
  const hasSubtitle = subtitle !== undefined && subtitle !== null;
  const hasChildren = children !== undefined && children !== null;
  const hasFooter = footer !== undefined && footer !== null;

  const classes = [
    'ad-card',
    `ad-card--${variant}`,
    `ad-card--${size}`,
    interactive && 'ad-card--interactive',
    disabled && 'ad-card--disabled',
    loading && 'ad-card--loading',
    className,
  ].filter(Boolean).join(' ');

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!interactive || blocked) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onPress?.();
    }
  };

  return (
    <div
      className={classes}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive && !blocked ? 0 : undefined}
      aria-label={ariaLabel}
      aria-busy={loading || undefined}
      aria-disabled={disabled || undefined}
      aria-pressed={interactive ? selected : undefined}
      data-tone={tone}
      data-selected={selected ? 'true' : undefined}
      onClick={interactive && !blocked ? onPress : undefined}
      onKeyDown={interactive ? handleKeyDown : undefined}
    >
      {loading ? (
        <div className="ad-card__skeleton" aria-hidden="true">
          <span className="ad-skeleton__item ad-skeleton__item--text ad-skeleton__item--lg ad-skeleton__item--short" />
          <span className="ad-skeleton__item ad-skeleton__item--text" />
          <span className="ad-skeleton__item ad-skeleton__item--text ad-skeleton__item--short" />
        </div>
      ) : (
        <>
          {hasHeader ? (
            <div className="ad-card__header">{header}</div>
          ) : (hasTitle || hasSubtitle) ? (
            <div className="ad-card__header">
              {hasTitle ? <div className="ad-card__title">{title}</div> : null}
              {hasSubtitle ? <div className="ad-card__subtitle">{subtitle}</div> : null}
            </div>
          ) : null}
          {hasChildren ? <div className="ad-card__body">{children}</div> : null}
          {hasFooter ? <div className="ad-card__footer">{footer}</div> : null}
        </>
      )}
    </div>
  );
}

export default Card;