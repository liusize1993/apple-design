import { useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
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
 * Toggle — iOS 27 开关（UISwitch）。
 * 64×28 全圆角轨道，38×24 白色胶囊滑块；按下先胀成 58×38 玻璃，
 * 滑动全程保持胀大，滑到位再缩回，带一点弹簧。支持拖动：
 * 拖过中线松手切换，没拖过弹回。触控区撑到 44 高。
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
  /** 滑块胀大态：按下、拖动、滑动落定前都保持。 */
  const [expanded, setExpanded] = useState(false);
  /** 拖动中的滑块位移 px；null 表示没在拖。 */
  const [dragX, setDragX] = useState<number | null>(null);
  const drag = useRef<{ startX: number; travel: number; moved: boolean } | null>(null);
  const settleTimer = useRef<number | undefined>(undefined);
  const suppressClick = useRef(false);

  useEffect(() => () => window.clearTimeout(settleTimer.current), []);

  const commit = (next: boolean) => {
    if (next !== isOn) {
      if (checked === undefined) setInternal(next);
      onChange?.(next);
    }
  };

  /** 滑到位后再缩回，时序和 iOS 一致。 */
  const settle = () => {
    window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(() => setExpanded(false), 300);
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (disabled) return;
    window.clearTimeout(settleTimer.current);
    const travel = parseFloat(
      getComputedStyle(e.currentTarget).getPropertyValue("--ad-toggle-travel"),
    ) || 22;
    drag.current = { startX: e.clientX, travel, moved: false };
    setExpanded(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (!drag.current || disabled) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 2) drag.current.moved = true;
    if (!drag.current.moved) return;
    const base = isOn ? drag.current.travel : 0;
    setDragX(Math.min(drag.current.travel, Math.max(0, base + dx)));
  };

  const endPointer = (cancelled: boolean) => {
    if (!drag.current) return;
    const { travel, moved } = drag.current;
    drag.current = null;
    suppressClick.current = true;
    if (cancelled) {
      setDragX(null);
      settle();
      return;
    }
    if (moved && dragX != null) {
      commit(dragX > travel / 2);
    } else {
      commit(!isOn);
    }
    setDragX(null);
    settle();
  };

  const previewOn =
    dragX != null && drag.current ? dragX > drag.current.travel / 2 : isOn;

  const classes = [
    "ad-toggle",
    previewOn ? "ad-toggle--on" : "",
    expanded ? "ad-toggle--expanded" : "",
    dragX != null ? "ad-toggle--dragging" : "",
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
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={() => endPointer(false)}
      onPointerCancel={() => endPointer(true)}
      onClick={(e) => {
        // 指针路径已在 pointerup 处理；click 只接键盘触发。
        if (suppressClick.current) {
          suppressClick.current = false;
          return;
        }
        if (e.detail !== 0 || disabled) return;
        setExpanded(true);
        commit(!isOn);
        settle();
      }}
    >
      <span
        className="ad-toggle__thumb"
        aria-hidden="true"
        style={
          dragX != null
            ? {
                transform: `translateX(calc(${dragX}px - var(--ad-toggle-expand-shift)))`,
              }
            : undefined
        }
      />
    </button>
  );
}
