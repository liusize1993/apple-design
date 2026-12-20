/* Apple Design foundation batch 1, written by Doubao (employee), integrated and audited by Muse. */
import { useId, useState } from 'react';
import type { ReactNode } from 'react';

export interface ToggleProps {
  /** Controlled on/off value. */
  value?: boolean;
  /** Initial on/off value when uncontrolled. */
  defaultValue?: boolean;
  /** Called with the next on/off value. */
  onChange?: (value: boolean) => void;
  /** Primary label beside the switch. */
  label?: ReactNode;
  /** Supporting description below the label. */
  description?: ReactNode;
  /** Control size. */
  size?: 'sm' | 'md' | 'lg';
  /** Disables interaction and dims the control. */
  disabled?: boolean;
  /** Shows a spinner inside the thumb and blocks interaction. */
  loading?: boolean;
  /** Native input id; generated when omitted. */
  id?: string;
  /** Native form field name. */
  name?: string;
  /** Accessible label when no visible label is provided. */
  ariaLabel?: string;
  /** Extra class names appended to the root. */
  className?: string;
}

export function Toggle({
  value,
  defaultValue = false,
  onChange,
  label,
  description,
  size = 'md',
  disabled = false,
  loading = false,
  id,
  name,
  ariaLabel,
  className,
}: ToggleProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const controlled = value !== undefined;
  const [inner, setInner] = useState(defaultValue);
  const current = controlled ? value : inner;
  const blocked = disabled || loading;
  const hasLabel = label !== undefined && label !== null;
  const hasDescription = description !== undefined && description !== null;

  const classes = [
    'ad-toggle',
    `ad-toggle--${size}`,
    blocked && 'ad-toggle--disabled',
    className,
  ].filter(Boolean).join(' ');

  return (
    <label className={classes} aria-busy={loading || undefined}>
      <input
        id={inputId}
        name={name}
        type="checkbox"
        role="switch"
        className="ad-toggle__input"
        checked={current}
        disabled={blocked}
        aria-label={ariaLabel}
        onChange={(event) => {
          const next = event.target.checked;
          if (blocked) return;
          if (!controlled) setInner(next);
          onChange?.(next);
        }}
      />
      <span className="ad-toggle__track" aria-hidden="true">
        <span className="ad-toggle__thumb">
          {loading ? <span className="ad-spinner ad-spinner--xs" /> : null}
        </span>
      </span>
      {hasLabel || hasDescription ? (
        <span className="ad-toggle__copy">
          {hasLabel ? <span className="ad-toggle__label">{label}</span> : null}
          {hasDescription ? (
            <span className="ad-toggle__description">{description}</span>
          ) : null}
        </span>
      ) : null}
    </label>
  );
}

export default Toggle;