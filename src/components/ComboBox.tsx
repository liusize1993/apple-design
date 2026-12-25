import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import "./ComboBox.css";

/** One selectable entry of a {@link ComboBox}. */
export interface ComboBoxOption {
  label: string;
  value: string;
  disabled?: boolean;
}

/** Props for {@link ComboBox}. */
export interface ComboBoxProps {
  /** 候选项，输入时按 label 过滤。 */
  options: ComboBoxOption[];
  /** 当前文本（受控）。 */
  value?: string;
  /** 文本变化回调，选候选时传候选 label。 */
  onChange?: (value: string) => void;
  placeholder?: string;
  /** 左侧文字标签。 */
  label?: ReactNode;
  disabled?: boolean;
  "aria-label"?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * ComboBox — macOS 逐页读数 100×24，Sizes Combo 高24 圆角6 Inset8。
 * 可编辑输入加右侧展开钮，候选菜单同 Menu 形态。
 */
export function ComboBox({
  options,
  value,
  onChange,
  placeholder,
  label,
  disabled = false,
  className,
  style,
  ...rest
}: ComboBoxProps): ReactNode {
  const [internal, setInternal] = useState("");
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const text = value ?? internal;
  const shown = options.filter((o) => !text || o.label.includes(text));

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const setText = (next: string) => {
    if (value === undefined) setInternal(next);
    onChange?.(next);
  };

  return (
    <div ref={rootRef} style={style} className={["ad-combo-box", className].filter(Boolean).join(" ")}>
      {label != null && <span className="ad-combo-box__label">{label}</span>}
      <div className="ad-combo-box__field">
        <input
          className="ad-combo-box__input"
          value={text}
          placeholder={placeholder}
          disabled={disabled}
          aria-label={rest["aria-label"]}
          aria-expanded={open}
          onChange={(e) => { setText(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
        />
        <button
          type="button"
          className="ad-combo-box__toggle"
          disabled={disabled}
          aria-label="展开候选"
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="9" height="12" viewBox="0 0 11 14" fill="none" aria-hidden="true">
            <path d="M2 5.2 5.5 1.8 9 5.2M2 8.8l3.5 3.4L9 8.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      {open && shown.length > 0 && (
        <div className="ad-combo-box__menu" role="listbox">
          {shown.map((option) => (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={option.label === text}
              disabled={option.disabled}
              className="ad-combo-box__item"
              onClick={() => { setText(option.label); setOpen(false); }}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
