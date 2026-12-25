import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import "./Stepper.css";

export interface StepperProps {
  /** 受控值；传了即受控，不传走内部状态。 */
  value?: number;
  /** 非受控初始值，默认 min（无 min 时为 0）。 */
  defaultValue?: number;
  /** 最小值；到达后左侧「−」禁用。不传则无下限。 */
  min?: number;
  /** 最大值；到达后右侧「+」禁用。不传则无上限。 */
  max?: number;
  /** 每步增减量，默认 1。 */
  step?: number;
  /** 值变化回调。 */
  onValueChange?: (value: number) => void;
  /** 是否整体禁用。 */
  disabled?: boolean;
  /** 「−」按钮无障碍标签，默认 "Decrement"。 */
  decrementLabel?: string;
  /** 「+」按钮无障碍标签，默认 "Increment"。 */
  incrementLabel?: string;
  /** 附加 className。 */
  className?: string;
  /** 附加内联样式。 */
  style?: CSSProperties;
}

/** 夹到 [min, max] 并去掉浮点尾巴（如 0.1 步长累加）。 */
function clampValue(v: number, min?: number, max?: number): number {
  let next = Number(v.toFixed(10));
  if (min !== undefined) next = Math.max(min, next);
  if (max !== undefined) next = Math.min(max, next);
  return next;
}

/**
 * Stepper — iOS 26 步进器（UIStepper）。
 * 胶囊灰底、高 32、宽约 94，左右 −/+ 两半中间发丝分隔；
 * 按压半边变深，长按连发（400ms 后每 80ms 一步），达限禁用对应侧。
 * 本身不显示数字（与 iOS 一致），触控区撑到 44 高。
 */
export function Stepper({
  value,
  defaultValue,
  min,
  max,
  step = 1,
  onValueChange,
  disabled = false,
  decrementLabel = "Decrement",
  incrementLabel = "Increment",
  className,
  style,
}: StepperProps) {
  const [internal, setInternal] = useState(() =>
    clampValue(defaultValue ?? min ?? 0, min, max),
  );
  const current = clampValue(value ?? internal, min, max);
  const canDecrement = !disabled && (min === undefined || current > min);
  const canIncrement = !disabled && (max === undefined || current < max);

  // 长按连发：定时器 + 标记，避免松手时的 click 再多走一步
  const timers = useRef<{ timeout?: number; interval?: number }>({});
  const repeated = useRef(false);
  // 连发回调里要读最新值，用 ref 镜像
  const currentRef = useRef(current);
  currentRef.current = current;

  const applyDelta = (direction: 1 | -1) => {
    const next = clampValue(currentRef.current + direction * step, min, max);
    if (next === currentRef.current) return;
    if (value === undefined) setInternal(next);
    currentRef.current = next;
    onValueChange?.(next);
  };

  const stopRepeat = () => {
    window.clearTimeout(timers.current.timeout);
    window.clearInterval(timers.current.interval);
    timers.current = {};
  };

  useEffect(() => stopRepeat, []);

  const startRepeat = (direction: 1 | -1) => {
    stopRepeat();
    repeated.current = false;
    timers.current.timeout = window.setTimeout(() => {
      repeated.current = true;
      applyDelta(direction);
      timers.current.interval = window.setInterval(
        () => applyDelta(direction),
        80,
      );
    }, 400);
  };

  const handleClick = (direction: 1 | -1) => {
    // 长按已连发过：吞掉松手触发的 click
    if (repeated.current) {
      repeated.current = false;
      return;
    }
    applyDelta(direction);
  };

  const classes = [
    "ad-stepper",
    disabled ? "ad-stepper--disabled" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const sideProps = (direction: 1 | -1, enabled: boolean) => ({
    type: "button" as const,
    disabled: !enabled,
    onClick: () => handleClick(direction),
    onPointerDown: () => {
      if (enabled) startRepeat(direction);
    },
    onPointerUp: stopRepeat,
    onPointerLeave: stopRepeat,
    onPointerCancel: stopRepeat,
  });

  return (
    <div className={classes} style={style}>
      <button
        {...sideProps(-1, canDecrement)}
        aria-label={decrementLabel}
        className="ad-stepper__button ad-stepper__button--decrement"
      >
        <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          <path
            d="M2.5 8h11"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </button>
      <span className="ad-stepper__divider" aria-hidden="true" />
      <button
        {...sideProps(1, canIncrement)}
        aria-label={incrementLabel}
        className="ad-stepper__button ad-stepper__button--increment"
      >
        <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          <path
            d="M2.5 8h11M8 2.5v11"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
}
