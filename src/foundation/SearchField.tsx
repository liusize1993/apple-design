/* Apple Design foundation batch 1, written by Doubao (employee), integrated and audited by Muse. */
import { useId, useState } from 'react';

export interface SearchFieldProps {
  /** Controlled search text. */
  value?: string;
  /** Initial search text when uncontrolled. */
  defaultValue?: string;
  /** Called with the updated text on every input or clear. */
  onChange?: (value: string) => void;
  /** Called with the current text when Enter is pressed. */
  onSearch?: (value: string) => void;
  /** Called after the clear button empties the field. */
  onClear?: () => void;
  /** Placeholder text shown while empty. */
  placeholder?: string;
  /** Visible label above the field; also supplies the accessible name. */
  label?: string;
  /** Native form field name. */
  name?: string;
  /** Native field id; generated when omitted. */
  id?: string;
  /** Field size. */
  size?: 'sm' | 'md' | 'lg';
  /** Disables interaction and dims the field. */
  disabled?: boolean;
  /** Shows a spinner and blocks interaction. */
  loading?: boolean;
  /** Accessible label for the clear button. */
  clearLabel?: string;
  /** Extra class names appended to the root. */
  className?: string;
}

const SearchIcon = () => (
  <svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden="true">
    <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.8" />
    <path d="M13.2 13.2L17 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const CloseIcon = () => (
  <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
    <path d="M5.5 5.5l9 9M14.5 5.5l-9 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export function SearchField({
  value,
  defaultValue,
  onChange,
  onSearch,
  onClear,
  placeholder,
  label,
  name,
  id,
  size = 'md',
  disabled = false,
  loading = false,
  clearLabel = 'Clear',
  className,
}: SearchFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const controlled = value !== undefined;
  const [inner, setInner] = useState(defaultValue ?? '');
  const current = controlled ? value : inner;
  const blocked = disabled || loading;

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
    'ad-search',
    `ad-search--${size}`,
    blocked && 'ad-search--disabled',
  ].filter(Boolean).join(' ');
  const rootClasses = ['ad-search-field', className].filter(Boolean).join(' ');

  return (
    <div className={rootClasses}>
      {label ? <label htmlFor={inputId} className="ad-field-label">{label}</label> : null}
      <div className={controlClasses} aria-busy={loading || undefined}>
        <span className="ad-search__icon" aria-hidden="true"><SearchIcon /></span>
        <input
          id={inputId}
          name={name}
          type="search"
          className="ad-search__input"
          value={current}
          placeholder={placeholder}
          disabled={blocked}
          autoComplete="off"
          inputMode="search"
          aria-label={label ? undefined : (placeholder ?? name ?? 'Search')}
          onChange={(event) => update(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.nativeEvent.isComposing) onSearch?.(current);
          }}
        />
        {loading || (current.length > 0 && !disabled) ? (
          <span className="ad-search__trailing">
            {loading ? (
              <span className="ad-spinner ad-spinner--sm" aria-hidden="true" />
            ) : (
              <button
                type="button"
                className="ad-search__clear"
                aria-label={clearLabel}
                onClick={clear}
              >
                <CloseIcon />
              </button>
            )}
          </span>
        ) : null}
      </div>
    </div>
  );
}

export default SearchField;