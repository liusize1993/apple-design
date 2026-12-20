/* Apple Design foundation batch 1, written by Doubao (employee), integrated and audited by Muse. */
import type { ReactNode } from 'react';

export interface ButtonProps {
  /** Visible button content. */
  children?: ReactNode;
  /** Icon rendered beside the label. */
  icon?: ReactNode;
  /** Position of the icon relative to the label. */
  iconPosition?: 'leading' | 'trailing';
  /** Visual emphasis of the button. */
  variant?: 'primary' | 'secondary' | 'plain' | 'destructive';
  /** Control size. */
  size?: 'sm' | 'md' | 'lg';
  /** Auto width or full container width. */
  width?: 'auto' | 'full';
  /** Native button type. */
  type?: 'button' | 'submit' | 'reset';
  /** Whether the button is selected. */
  selected?: boolean;
  /** Disables interaction and dims the button. */
  disabled?: boolean;
  /** Shows a spinner, marks the button busy, and blocks interaction. */
  loading?: boolean;
  /** Accessible label, required when no visible text is present. */
  ariaLabel?: string;
  /** Extra class names appended to the root. */
  className?: string;
  /** Called when the button is activated. */
  onPress?: () => void;
}

export function Button({
  children,
  icon,
  iconPosition = 'leading',
  variant = 'primary',
  size = 'md',
  width = 'auto',
  type = 'button',
  selected,
  disabled = false,
  loading = false,
  ariaLabel,
  className,
  onPress,
}: ButtonProps) {
  const blocked = disabled || loading;
  const classes = [
    'ad-button',
    `ad-button--${variant}`,
    `ad-button--${size}`,
    width === 'full' && 'ad-button--full',
    selected && 'ad-button--selected',
    className,
  ].filter(Boolean).join(' ');

  const leading = loading ? (
    <span className="ad-spinner ad-spinner--sm" aria-hidden="true" />
  ) : iconPosition === 'leading' ? icon : null;

  const trailing = !loading && iconPosition === 'trailing' ? icon : null;
  const hasChildren = children !== undefined && children !== null;

  return (
    <button
      type={type}
      className={classes}
      disabled={blocked}
      aria-busy={loading || undefined}
      aria-pressed={selected}
      aria-label={ariaLabel}
      onClick={() => {
        if (!blocked) onPress?.();
      }}
    >
      {leading}
      {hasChildren ? <span className="ad-button__label">{children}</span> : null}
      {trailing}
    </button>
  );
}

export default Button;