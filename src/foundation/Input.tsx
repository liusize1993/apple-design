/* Apple Design foundation batch 1, written by Doubao (employee), integrated and audited by Muse. */
import { useId, useState } from 'react';
import type { ReactNode } from 'react';

export interface InputProps {
  /** Controlled input text. */
  value?: string;
  /** Initial input text when uncontrolled. */
  defaultValue?: string;
  /** Called with the updated text on every input or clear. */
  onChange?: (value: string) => void;
  /** Called after the clear button empties the field. */
  onClear?: () => void;
  /** Called with the current text when Enter is pressed. */
  onSubmit?: (value: string) => void;
  /** Visible label above the field. */
  label?: string;
  /** Placeholder text shown while empty. */
  placeholder?: string;
  /** Helper or validation text shown below the field. */
  helperText?: ReactNode;
  /** Semantic tone applied to the border and helper text. */
  tone?: 'neutral' | 'up' | 'down' | 'warning' | 'danger';
  /** Field size. */
  size?: 'sm' | 'md' | 'lg';
  /** Native input type. */
  type?: 'text' | 'email' | 'number' | 'password' | 'search' | 'tel' | 'url';
  /** Native form field name. */
  name?: string;
  /** Native field id; generated when omitted. */
  id?: string;
  /** Disables interaction and dims the field. */
  disabled?: boolean;
  /** Shows a spinner and blocks interaction. */
  loading?: boolean;
  /** Accessible label for the clear button. */
  clearLabel?: string;
  /** Extra class names appended to the root. */
  className?: string;
}

const CloseIcon = () => (
  <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
    <path d="M5.5 5.5l9 9M14.5 5.5l-9 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export function Input({
  value,
  defaultValue,
  onChange,
  onClear,
  onSubmit,
  label,
  placeholder,
  helperText,
  tone = 'neutral',
  size = 'md',
  type = 'text',
  name,
  id,
  disabled = false,
  loading = false,
  clearLabel = 'Clear',
  className,
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = `${inputId}-help`;
  const controlled = value !== undefined;
  const [inner, setInner] = useState(defaultValue ?? '');
  const current = controlled ? value : inner;
  const blocked = disabled || loading;
  const hasHelp = helperText !== undefined && helperText !== null;

  const update = (next: string) => {
    if (blocked) return;
    if (!controlled) setInner(next);
    onChange?.(next);
  };

  const clear = () => {
    if (blocked) return;
    update('');
    onClear?.();
  };

  const controlClasses = [
    'ad-input',
    `ad-input--${size}`,
    blocked && 'ad-input--disabled',
  ].filter(Boolean).join(' ');
  const rootClasses = ['ad-input-field', className].filter(Boolean).join(' ');

  return (
    <div className={rootClasses}>
      {label ? <label htmlFor={inputId} className="ad-field-label">{label}</label> : null}
      <div
        className={controlClasses}
        data-tone={tone}
        aria-busy={loading || undefined}
      >
        <input
          id={inputId}
          name={name}
          type={type}
          className="ad-input__control"
          value={current}
          placeholder={placeholder}
          disabled={blocked}
          aria-invalid={tone === 'danger' ? true : undefined}
          aria-describedby={hasHelp ? helperId : undefined}
          aria-label={label ? undefined : (placeholder ?? name)}
          onChange={(event) => update(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.nativeEvent.isComposing) onSubmit?.(current);
          }}
        />
        {loading || (current.length > 0 && !disabled) ? (
          <span className="ad-input__trailing">
            {loading ? (
              <span className="ad-spinner ad-spinner--sm" aria-hidden="true" />
            ) : (
              <button
                type="button"
                className="ad-input__clear"
                aria-label={clearLabel}
                onClick={clear}
              >
                <CloseIcon />
              </button>
            )}
          </span>
        ) : null}
      </div>
      {hasHelp ? (
        <div id={helperId} className="ad-field__help" data-tone={tone}>
          {helperText}
        </div>
      ) : null}
    </div>
  );
}

export default Input;