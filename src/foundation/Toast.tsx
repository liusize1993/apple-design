/* Apple Design foundation batch 1, written by Doubao (employee), integrated and audited by Muse. */
import { useState } from 'react';
import { createPortal } from 'react-dom';
import type { ReactNode } from 'react';

export interface ToastProps {
  /** Controlled visibility. */
  open?: boolean;
  /** Initial visibility when uncontrolled. */
  defaultOpen?: boolean;
  /** Called with false when the toast is dismissed. */
  onOpenChange?: (open: boolean) => void;
  /** Called after dismissal in addition to onOpenChange. */
  onDismiss?: () => void;
  /** Primary toast message. */
  message: ReactNode;
  /** Supporting message below the primary message. */
  description?: ReactNode;
  /** Optional action button label. */
  actionLabel?: string;
  /** Called when the action button is activated. */
  onAction?: () => void;
  /** Accessible label for the close button. */
  dismissLabel?: string;
  /** Semantic tone applied to the status marker. */
  tone?: 'neutral' | 'up' | 'down' | 'warning' | 'danger';
  /** Toast card size. */
  size?: 'sm' | 'md' | 'lg';
  /** Fixed placement on the top or bottom edge. */
  placement?: 'top' | 'bottom';
  /** Extra class names appended to the toast card. */
  className?: string;
}

const CloseIcon = () => (
  <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
    <path d="M5.5 5.5l9 9M14.5 5.5l-9 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export function Toast({
  open,
  defaultOpen = false,
  onOpenChange,
  onDismiss,
  message,
  description,
  actionLabel,
  onAction,
  dismissLabel = 'Dismiss',
  tone = 'neutral',
  size = 'md',
  placement = 'bottom',
  className,
}: ToastProps) {
  const controlled = open !== undefined;
  const [inner, setInner] = useState(defaultOpen);
  const visible = controlled ? open : inner;

  if (!visible) return null;

  const close = () => {
    if (!controlled) setInner(false);
    onOpenChange?.(false);
    onDismiss?.();
  };

  const hasDescription = description !== undefined && description !== null;
  const hasAction = actionLabel !== undefined && actionLabel !== null && actionLabel !== '';
  const toastClasses = [
    'ad-toast',
    `ad-toast--${size}`,
    className,
  ].filter(Boolean).join(' ');

  const toast = (
    <div className={`ad-toast-region ad-toast-region--${placement}`}>
      <div
        className={toastClasses}
        role="status"
        aria-live="polite"
        aria-atomic="true"
        data-tone={tone}
      >
        <span className="ad-toast__marker" aria-hidden="true" />
        <div className="ad-toast__copy">
          <div className="ad-toast__message">{message}</div>
          {hasDescription ? (
            <div className="ad-toast__description">{description}</div>
          ) : null}
        </div>
        {hasAction ? (
          <button type="button" className="ad-toast__action" onClick={onAction}>
            {actionLabel}
          </button>
        ) : null}
        <button
          type="button"
          className="ad-toast__close"
          aria-label={dismissLabel}
          onClick={close}
        >
          <CloseIcon />
        </button>
      </div>
    </div>
  );

  return typeof document === 'undefined' ? toast : createPortal(toast, document.body);
}

export default Toast;