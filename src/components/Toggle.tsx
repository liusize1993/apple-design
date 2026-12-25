import { useState } from "react";
import type { CSSProperties } from "react";
import "./Toggle.css";

export interface ToggleProps {
  /** 受控开关状态；传了即受控，不传走内部状态。 */
  checked?: boolean;
  /** 非受控初始状态，默认 false。 */
  defaultChecked?: boolean;
  /** 状态变化回调，参数为新状态。 */
  onChange?: (checked: boolean) => void;
  /** 是否禁用。 */
  disabled?: boolean;
  /** 无障碍标签。 */
  "aria-label"?: string;
  /** 附加 className。 */
  className?: string;
  /** 附加内联样式。 */
  style?: CSSProperties;
}

/**
 * Toggle — iOS 26 开关（UISwitch）。
 * 64×28 全圆角轨道，内边距 2，白色 24 圆形滑块带阴影；
 * 开轨系统绿、关轨 fill 灰，滑动过渡 0.25s。触控区撑到 44 高。
 */
export function Toggle({
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
  className,
  style,
  ...rest
}: ToggleProps) {
  const [internal, setInternal] = useState(defaultChecked);
  const isOn = checked ?? internal;

  const handleClick = () => {
    if (disabled) return;
    const next = !isOn;
    if (checked === undefined) setInternal(next);
    onChange?.(next);
  };

  const classes = [
    "ad-toggle",
    isOn ? "ad-toggle--on" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isOn}
      aria-label={rest["aria-label"]}
      className={classes}
      style={style}
      disabled={disabled}
      onClick={handleClick}
    >
      <span className="ad-toggle__thumb" aria-hidden="true" />
    </button>
  );
}
