import { useCallback, useRef, useState } from "react";
import type {
  CSSProperties,
  KeyboardEvent,
  PointerEvent as ReactPointerEvent,
} from "react";
import "./Slider.css";

export interface SliderProps {
  /** 受控值；传了即受控，不传走内部状态。 */
  value?: number;
  /** 非受控初始值，默认 min。 */
  defaultValue?: number;
  /** 最小值，默认 0。 */
  min?: number;
  /** 最大值，默认 1。 */
  max?: number;
  /** 步长；不传为连续值，键盘方向键按 (max-min)/100 步进。 */
  step?: number;
  /** 值变化回调（拖动中与键盘步进时都会触发）。 */
  onValueChange?: (value: number) => void;
  /** 是否禁用。 */
  disabled?: boolean;
  /** 填充色，默认系统蓝 --ad-blue。 */
  tint?: string;
  /** 无障碍标签。 */
  "aria-label"?: string;
  /** 附加 className。 */
  className?: string;
  /** 附加内联样式。 */
  style?: CSSProperties;
}

/** 把 v 夹到 [min, max] 并按 step 取整（去掉浮点尾巴）。 */
function snap(v: number, min: number, max: number, step?: number): number {
  const clamped = Math.min(max, Math.max(min, v));
  if (!step || step <= 0) return clamped;
  const stepped = min + Math.round((clamped - min) / step) * step;
  const decimals = Math.min(10, Math.max(0, -Math.floor(Math.log10(step))));
  const rounded = Number(stepped.toFixed(decimals));
  return Math.min(max, Math.max(min, rounded));
}

/**
 * Slider — iOS 26 滑杆（UISlider）。
 * 轨道高 6 全圆角，填充 tint、未填充 gray5；白色 28 圆形滑块带阴影，
 * 拖动时放大到 1.15。指针拖动（pointer capture）+ 方向键/Home/End/
 * PageUp/PageDown，role=slider。触控区高 44。
 */
export function Slider({
  value,
  defaultValue,
  min = 0,
  max = 1,
  step,
  onValueChange,
  disabled = false,
  tint,
  className,
  style,
  ...rest
}: SliderProps) {
  const [internal, setInternal] = useState(() =>
    snap(defaultValue ?? min, min, max, step),
  );
  const [dragging, setDragging] = useState(false);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const current = snap(value ?? internal, min, max, step);
  const ratio = max > min ? (current - min) / (max - min) : 0;

  const commit = useCallback(
    (next: number) => {
      const snapped = snap(next, min, max, step);
      if (value === undefined) setInternal(snapped);
      if (snapped !== current) onValueChange?.(snapped);
    },
    [current, max, min, onValueChange, step, value],
  );

  const valueFromClientX = (clientX: number): number => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return current;
    const r = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    return min + r * (max - min);
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    commit(valueFromClientX(event.clientX));
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging || disabled) return;
    commit(valueFromClientX(event.clientX));
  };

  const endDrag = () => setDragging(false);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    const unit = step && step > 0 ? step : (max - min) / 100;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowUp":
        event.preventDefault();
        commit(current + unit);
        break;
      case "ArrowLeft":
      case "ArrowDown":
        event.preventDefault();
        commit(current - unit);
        break;
      case "PageUp":
        event.preventDefault();
        commit(current + unit * 10);
        break;
      case "PageDown":
        event.preventDefault();
        commit(current - unit * 10);
        break;
      case "Home":
        event.preventDefault();
        commit(min);
        break;
      case "End":
        event.preventDefault();
        commit(max);
        break;
      default:
        break;
    }
  };

  const classes = [
    "ad-slider",
    dragging ? "ad-slider--dragging" : "",
    disabled ? "ad-slider--disabled" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const mergedStyle: CSSProperties = {
    ...(tint ? ({ "--ad-slider-tint": tint } as CSSProperties) : null),
    ...style,
  };

  return (
    <div
      role="slider"
      aria-label={rest["aria-label"]}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={current}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : 0}
      className={classes}
      style={mergedStyle}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onKeyDown={handleKeyDown}
    >
      <div className="ad-slider__track" ref={trackRef}>
        <div
          className="ad-slider__fill"
          style={{ width: `${ratio * 100}%` }}
        />
      </div>
      <div
        className="ad-slider__thumb"
        style={{ left: `calc(14px + (100% - 28px) * ${ratio})` }}
        aria-hidden="true"
      />
    </div>
  );
}
