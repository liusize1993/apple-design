/**
 * TextField — iOS 26 single-line text input.
 * 52pt tall, 12pt radius, 17pt text, tint caret, no focus ring (as on iOS).
 */
import { useRef, useState } from "react";
import type { ReactNode } from "react";
import "./TextField.css";

/** Background style of a {@link TextField}. */
export type TextFieldStyle = "filled" | "plain";

/** Props for {@link TextField}. */
export interface TextFieldProps {
  /**
   * `"filled"` (default) sits on a tertiary-fill background;
   * `"plain"` has no background, for use inside a grouped white card.
   */
  style?: TextFieldStyle;
  /** Leading label inside the field, e.g. 名称 in a form row. */
  label?: ReactNode;
  /** Placeholder shown while empty, in the placeholder color. */
  placeholder?: string;
  /** Controlled value. Omit for uncontrolled use with `defaultValue`. */
  value?: string;
  /** Initial value when uncontrolled. */
  defaultValue?: string;
  /** Called with the new text on every change, including clear. */
  onChange?: (value: string) => void;
  /** Input type, e.g. `"text"`, `"password"`, `"email"`, `"tel"`, `"number"`. */
  type?: string;
  /** Grays the field out and blocks editing. */
  disabled?: boolean;
  /** Shows a gray clear button while the field has text. */
  clearButton?: boolean;
  /** Icon node rendered before the input, in secondary label color. */
  leadingIcon?: ReactNode;
  /** Focuses the input on mount. */
  autoFocus?: boolean;
  /** Form field name. */
  name?: string;
  /** Autocomplete hint passed to the input. */
  autoComplete?: string;
  /** Virtual keyboard hint passed to the input. */
  inputMode?: "none" | "text" | "decimal" | "numeric" | "tel" | "search" | "email" | "url";
  /** Maximum character count. */
  maxLength?: number;
  /** Called when the input gains focus. */
  onFocus?: () => void;
  /** Called when the input loses focus. */
  onBlur?: () => void;
  /** Called when Enter is pressed. */
  onSubmit?: (value: string) => void;
  /** Accessible label for the input. */
  "aria-label"?: string;
  /** Extra class name merged onto the root element. */
  className?: string;
}

/** An iOS text field, controlled or uncontrolled. */
export function TextField({
  style = "filled",
  label,
  placeholder,
  value,
  defaultValue,
  onChange,
  type = "text",
  disabled = false,
  clearButton = false,
  leadingIcon,
  autoFocus = false,
  name,
  autoComplete,
  inputMode,
  maxLength,
  onFocus,
  onBlur,
  onSubmit,
  "aria-label": ariaLabel,
  className,
}: TextFieldProps) {
  const [innerValue, setInnerValue] = useState(defaultValue ?? "");
  const inputRef = useRef<HTMLInputElement>(null);
  const text = value ?? innerValue;

  const setText = (next: string) => {
    if (value === undefined) setInnerValue(next);
    onChange?.(next);
  };

  const classes = [
    "ad-text-field",
    `ad-text-field--${style}`,
    disabled ? "ad-text-field--disabled" : null,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      {label != null && <span className="ad-text-field__label">{label}</span>}
      {leadingIcon != null && (
        <span className="ad-text-field__leading-icon" aria-hidden="true">
          {leadingIcon}
        </span>
      )}
      <input
        ref={inputRef}
        className="ad-text-field__input"
        type={type}
        value={text}
        placeholder={placeholder}
        disabled={disabled}
        autoFocus={autoFocus}
        name={name}
        autoComplete={autoComplete}
        inputMode={inputMode}
        maxLength={maxLength}
        aria-label={ariaLabel}
        onChange={(event) => setText(event.target.value)}
        onFocus={onFocus}
        onBlur={onBlur}
        onKeyDown={(event) => {
          if (event.key === "Enter") onSubmit?.(text);
        }}
      />
      {clearButton && text.length > 0 && !disabled && (
        <button
          type="button"
          className="ad-text-field__clear"
          aria-label="清除"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => {
            setText("");
            inputRef.current?.focus();
          }}
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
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
  );
}
