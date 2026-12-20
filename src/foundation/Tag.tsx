/* Apple Design foundation batch 1, written by Doubao (employee), integrated and audited by Muse. */
import type { ReactNode } from 'react';

export interface TagProps {
  /** Text or content shown before an optional numeric value. */
  children?: ReactNode;
  /** Optional numeric value rendered with a sign by default. */
  value?: number;
  /** Custom formatter for value; the default adds + or - to signed numbers. */
  formatValue?: (value: number) => string;
  /** Semantic tone of the tag. */
  tone?: 'neutral' | 'up' | 'down' | 'warning' | 'danger';
  /** Tag size. */
  size?: 'sm' | 'md' | 'lg';
  /** Optional leading icon. */
  icon?: ReactNode;
  /** Whether the tag is selected. */
  selected?: boolean;
  /** Disables interaction and dims the tag. */
  disabled?: boolean;
  /** Makes the tag pressable and is called on activation. */
  onPress?: () => void;
  /** Shows a remove button and is called on activation. */
  onRemove?: () => void;
  /** Accessible label for the remove button. */
  removeLabel?: string;
  /** Extra class names appended to the root. */
  className?: string;
}

function formatSigned(value: number): string {
  const sign = value > 0 ? '+' : value < 0 ? '-' : '';
  return `${sign}${Math.abs(value)}`;
}

const CloseIcon = () => (
  <svg viewBox="0 0 20 20" width="12" height="12" fill="none" aria-hidden="true">
    <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export function Tag({
  children,
  value,
  formatValue,
  tone = 'neutral',
  size = 'md',
  icon,
  selected = false,
  disabled = false,
  onPress,
  onRemove,
  removeLabel = 'Remove',
  className,
}: TagProps) {
  const hasChildren = children !== undefined && children !== null;
  const hasValue = value !== undefined;
  const hasIcon = icon !== undefined && icon !== null;
  const formatter = formatValue ?? formatSigned;

  const content = (
    <>
      {hasIcon ? <span className="ad-tag__icon" aria-hidden="true">{icon}</span> : null}
      {hasChildren ? <span className="ad-tag__label">{children}</span> : null}
      {hasValue ? <span className="ad-tag__value">{formatter(value)}</span> : null}
    </>
  );

  const baseClasses = [
    'ad-tag',
    `ad-tag--${size}`,
    disabled && 'ad-tag--disabled',
    className,
  ].filter(Boolean).join(' ');

  if (onRemove) {
    return (
      <span
        className={[baseClasses, 'ad-tag--removable'].filter(Boolean).join(' ')}
        data-tone={tone}
        data-selected={selected ? 'true' : undefined}
      >
        {onPress ? (
          <button
            type="button"
            className="ad-tag__press"
            disabled={disabled}
            aria-pressed={selected}
            onClick={() => {
              if (!disabled) onPress();
            }}
          >
            {content}
          </button>
        ) : (
          <span className="ad-tag__label">{content}</span>
        )}
        <button
          type="button"
          className="ad-tag__remove"
          disabled={disabled}
          aria-label={removeLabel}
          onClick={() => {
            if (!disabled) onRemove();
          }}
        >
          <CloseIcon />
        </button>
      </span>
    );
  }

  if (onPress) {
    return (
      <button
        type="button"
        className={[baseClasses, 'ad-tag--interactive'].filter(Boolean).join(' ')}
        data-tone={tone}
        data-selected={selected ? 'true' : undefined}
        disabled={disabled}
        aria-pressed={selected}
        onClick={() => {
          if (!disabled) onPress();
        }}
      >
        {content}
      </button>
    );
  }

  return (
    <span
      className={baseClasses}
      data-tone={tone}
      data-selected={selected ? 'true' : undefined}
    >
      {content}
    </span>
  );
}

export default Tag;