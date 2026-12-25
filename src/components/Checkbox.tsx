import { useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import "./Checkbox.css";

/** Props for {@link Checkbox}. */
export interface CheckboxProps {
  /** 受控勾选状态；传了即受控。 */
  checked?: boolean;
  /** 非受控初始状态，默认 false。 */
  defaultChecked?: boolean;
  /** 半选状态（横线），优先于勾选显示。 */
  indeterminate?: boolean;
  /** 状态变化回调。 */
  onChange?: (checked: boolean) => void;
  /** 右侧文字标签。 */
  label?: ReactNode;
  /** 是否禁用。 */
  disabled?: boolean;
  /** 无障碍标签，无 label 时用。 */
  "aria-label"?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Checkbox — macOS 27 Sizes 读数 16×16 圆角4。
 * 勾选底色为 tint、白色对勾；对勾线宽锁定读不到，待读。
 */
export function Checkbox({
  checked,
  defaultChecked = false,
  indeterminate = false,
  onChange,
  label,
  disabled = false,
  className,
  style,
  ...rest
}: CheckboxProps): ReactNode {
  const [internal, setInternal] = useState(defaultChecked);
  const isOn = checked ?? internal;
  const toggle = () => {
    if (disabled) return;
    const next = indeterminate ? true : !isOn;
    if (checked === undefined) setInternal(next);
    onChange?.(next);
  };
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={indeterminate ? "mixed" : isOn}
      aria-label={rest["aria-label"]}
      disabled={disabled}
      onClick={toggle}
      style={style}
      className={["ad-checkbox", className].filter(Boolean).join(" ")}
    >
      <span
        className={`ad-checkbox__box${isOn || indeterminate ? " ad-checkbox__box--on" : ""}`}
        aria-hidden="true"
      >
        {indeterminate ? (
          <svg width="10" height="2" viewBox="0 0 10 2"><rect width="10" height="2" rx="1" fill="currentColor" /></svg>
        ) : isOn ? (
          <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
            <path d="M1 4.5 4 7.5 10 1.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : null}
      </span>
      {label != null && <span className="ad-checkbox__label">{label}</span>}
    </button>
  );
}
