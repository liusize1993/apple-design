/* Apple Design foundation batch 1, written by Doubao (employee), integrated and audited by Muse. */
import { useState } from 'react';
import type { ReactNode } from 'react';

export interface AlertProps {
  /** Controlled visibility. */
  open?: boolean;
  /** Initial visibility when uncontrolled. */
  defaultOpen?: boolean;
  /** Called with false when the alert is dismissed. */
  onOpenChange?: (open: boolean) => void;
  /** Called after dismissal in addition to onOpenChange; also shows the close button. */
  onDismiss?: () => void;
  /** Alert heading. */
  title?: ReactNode;
  /** Supporting message below the heading. */
  description?: ReactNode;
  /** Additional inline content below the description. */
  children?: ReactNode;
  /** Custom leading icon that replaces the default status marker. */
  icon?: ReactNode;
  /** Optional action area, typically a Button. */
  action?: ReactNode;
  /** Semantic tone applied to the rail, marker, and live-region role. */
  tone?: 'neutral' | 'up' | 'down' | 'warning' | 'danger';
  /** Alert padding and radius size. */
  size?: 'sm' | 'md' | 'lg';
  /** Shows a spinner in the icon slot and marks the alert busy. */
  loading?: boolean;
  /** Accessible label for the close button. */
  dismissLabel?: string;
  /** Extra class names appended to the root. */
  className?: string;
}

const CloseIcon = () => (
  <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
    <path d="M5.5 5.5l9 9M14.5 5.5l-9 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export function Alert({
  open,
  defaultOpen = true,
  onOpenChange,
  onDismiss,
  title,
  description,
  children,
  icon,
  action,
  tone = 'neutral',
  size = 'md',
  loading = false,
  dismissLabel = 'Dismiss',
  className,
}: AlertProps) {
  const controlled = open !== undefined;
  const [inner, setInner] = useState(defaultOpen);
  const visible = controlled ? open : inner;

  if (!visible) return null;

  const close = () => {
    if (!controlled) setInner(false);
    onOpenChange?.(false);
    onDismiss?.();
  };

  const hasTitle = title !== undefined && title !== null;
  const hasDescription = description !== undefined && description !== null;
  const hasChildren = children !== undefined && children !== null;
  const hasIcon = icon !== undefined && icon !== null;
  const hasAction = action !== undefined && action !== null;
  const canDismiss = Boolean(onDismiss || onOpenChange);

  const classes = [
    'ad-alert',
    `ad-alert--${size}`,
    className,
  ].filter(Boolean).join(' ');

  return (
    <div
      className={classes}
      role={tone === 'danger' || tone === 'warning' ? 'alert' : 'status'}
      aria-busy={loading || undefined}
      data-tone={tone}
    >
      <div className="ad-alert__icon" aria-hidden="true">
        {loading ? (
          <span className="ad-spinner ad-spinner--sm" />
        ) : hasIcon ? (
          icon
        ) : (
          <span className="ad-alert__marker" />
        )}
      </div>
      <div className="ad-alert__copy">
        {hasTitle ? <div className="ad-alert__title">{title}</div> : null}
        {hasDescription ? <div className="ad-alert__description">{description}</div> : null}
        {hasChildren ? <div className="ad-alert__content">{children}</div> : null}
      </div>
      {hasAction ? <div className="ad-alert__action">{action}</div> : null}
      {canDismiss ? (
        <button
          type="button"
          className="ad-alert__close"
          aria-label={dismissLabel}
          onClick={close}
        >
          <CloseIcon />
        </button>
      ) : null}
    </div>
  );
}

export default Alert;