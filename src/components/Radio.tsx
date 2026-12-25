import type { CSSProperties, ReactNode } from "react";
import "./Radio.css";

/** Props for {@link Radio}. */
export interface RadioProps {
  /** 是否选中（受控，单选组由调用方管理）。 */
  checked?: boolean;
  /** 点击回调，参数为 value。 */
  onChange?: (value: string) => void;
  /** 本项的值，默认空字符串。 */
  value?: string;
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
 * Radio — macOS 单选钮，尺寸按 Checkbox 同档 16（Sizes 读数，
 * Radio 本体尺寸锁定读不到，待读）。选中底色 tint、白色圆点。
 */
export function Radio({
  checked = false,
  onChange,
  value = "",
  label,
  disabled = false,
  className,
  style,
  ...rest
}: RadioProps): ReactNode {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      aria-label={rest["aria-label"]}
      disabled={disabled}
      onClick={() => !disabled && onChange?.(value)}
      style={style}
      className={["ad-radio", className].filter(Boolean).join(" ")}
    >
      <span className={`ad-radio__circle${checked ? " ad-radio__circle--on" : ""}`} aria-hidden="true">
        {checked && <span className="ad-radio__dot" />}
      </span>
      {label != null && <span className="ad-radio__label">{label}</span>}
    </button>
  );
}
