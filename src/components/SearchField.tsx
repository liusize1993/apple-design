/**
 * SearchField — iOS 26 search bar field.
 * 36pt capsule on tertiary fill, magnifier glyph, clear button while
 * editing, optional trailing 取消 button.
 */
import { useRef, useState } from "react";
import "./SearchField.css";

/** Props for {@link SearchField}. */
export interface SearchFieldProps {
  /** Controlled value. Omit for uncontrolled use with `defaultValue`. */
  value?: string;
  /** Initial value when uncontrolled. */
  defaultValue?: string;
  /** Called with the new text on every change, including clear and cancel. */
  onChange?: (value: string) => void;
  /** Called with the current text when Enter / Search is pressed. */
  onSubmit?: (value: string) => void;
  /** Placeholder text. Defaults to `"Search"`. */
  placeholder?: string;
  /** Focuses the input on mount. */
  autoFocus?: boolean;
  /** Shows the trailing 取消 button (typically while focused). */
  showCancel?: boolean;
  /** Label of the cancel button. Defaults to `"取消"`. */
  cancelLabel?: string;
  /**
   * Called when 取消 is tapped. The field clears its text and blurs first;
   * use this to leave search mode.
   */
  onCancel?: () => void;
  /** Called when the input gains focus. */
  onFocus?: () => void;
  /** Called when the input loses focus. */
  onBlur?: () => void;
  /** Grays the field out and blocks editing. */
  disabled?: boolean;
  /** Accessible label for the input. */
  "aria-label"?: string;
  /** Extra class name merged onto the root element. */
  className?: string;
}

/** An iOS search field, controlled or uncontrolled. */
export function SearchField({
  value,
  defaultValue,
  onChange,
  onSubmit,
  placeholder = "Search",
  autoFocus = false,
  showCancel = false,
  cancelLabel = "取消",
  onCancel,
  onFocus,
  onBlur,
  disabled = false,
  "aria-label": ariaLabel,
  className,
}: SearchFieldProps) {
  const [innerValue, setInnerValue] = useState(defaultValue ?? "");
  const inputRef = useRef<HTMLInputElement>(null);
  const text = value ?? innerValue;

  const setText = (next: string) => {
    if (value === undefined) setInnerValue(next);
    onChange?.(next);
  };

  const classes = [
    "ad-search-field",
    disabled ? "ad-search-field--disabled" : null,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <form
      className={classes}
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit?.(text);
      }}
    >
      <div className="ad-search-field__capsule">
        <svg
          className="ad-search-field__icon"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="7" cy="7" r="5.2" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="m11 11 3.4 3.4"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
        <input
          ref={inputRef}
          className="ad-search-field__input"
          type="search"
          value={text}
          placeholder={placeholder}
          disabled={disabled}
          autoFocus={autoFocus}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          enterKeyHint="search"
          aria-label={ariaLabel ?? placeholder}
          onChange={(event) => setText(event.target.value)}
          onFocus={onFocus}
          onBlur={onBlur}
        />
        {text.length > 0 && !disabled && (
          <button
            type="button"
            className="ad-search-field__clear"
            aria-label="清除"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => {
              setText("");
              inputRef.current?.focus();
            }}
          >
            <svg width="9" height="9" viewBox="0 0 10 10" fill="none" aria-hidden="true">
              <path
                d="M1.5 1.5l7 7m0-7l-7 7"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        )}
      </div>
      {showCancel && (
        <button
          type="button"
          className="ad-search-field__cancel"
          disabled={disabled}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => {
            setText("");
            inputRef.current?.blur();
            onCancel?.();
          }}
        >
          {cancelLabel}
        </button>
      )}
    </form>
  );
}
