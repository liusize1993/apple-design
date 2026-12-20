/* Apple Design foundation batch 1, written by Doubao (employee), integrated and audited by Muse. */
import { useId, useState } from 'react';
import type { ReactNode } from 'react';

export interface CheckboxProps {
  /** Controlled checked value. */
  value?: boolean;
  /** Initial checked value when uncontrolled. */
  defaultValue?: boolean;
  /** Called with the next checked value. */
  onChange?: (value: boolean) => void;
  /** Primary label beside the box. */
  label?: ReactNode;
  /** Supporting description below the label. */
  description?: ReactNode;
  /** Control size. */
  size?: 'sm' | 'md' | 'lg';
  /** Disables interaction and dims the control. */
  disabled?: boolean;
  /** Shows a spinner inside the box and blocks interaction. */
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

const CheckIcon = () => (
  <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
    <path
      d="M4.5 10.5l3.5 3.5 7.5-8"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export function Checkbox({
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
}: CheckboxProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const controlled = value !== undefined;
  const [inner, setInner] = useState(defaultValue);
  const current = controlled ? value : inner;
  const blocked = disabled || loading;
  const hasLabel = label !== undefined && label !== null;
  const hasDescription = description !== undefined && description !== null;

  const classes = [
    'ad-checkbox',
    `ad-checkbox--${size}`,
    blocked && 'ad-checkbox--disabled',
    className,
  ].filter(Boolean).join(' ');

  return (
    <label className={classes} aria-busy={loading || undefined}>
      <input
        id={inputId}
        name={name}
        type="checkbox"
        className="ad-checkbox__native"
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
      <span className="ad-checkbox__box" aria-hidden="true">
        {loading ? (
          <span className="ad-spinner ad-spinner--xs" />
        ) : current ? (
          <CheckIcon />
        ) : null}
      </span>
      {hasLabel || hasDescription ? (
        <span className="ad-checkbox__copy">
          {hasLabel ? <span className="ad-checkbox__label">{label}</span> : null}
          {hasDescription ? (
            <span className="ad-checkbox__description">{description}</span>
          ) : null}
        </span>
      ) : null}
    </label>
  );
}

export default Checkbox;