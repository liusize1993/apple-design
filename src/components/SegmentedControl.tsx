import { useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import "./SegmentedControl.css";

/** 单个分段：文字标签，可选左侧图标。 */
export interface Segment {
  /** 分段文字。 */
  label: string;
  /** 分段图标（任意 ReactNode，如内联 SVG），显示在文字左侧。 */
  icon?: ReactNode;
}

export interface SegmentedControlProps {
  /** 分段列表，2–5 段，等宽。 */
  segments: Segment[];
  /** 受控选中下标；传了即受控，不传走内部状态。 */
  selectedIndex?: number;
  /** 非受控初始选中下标，默认 0。 */
  defaultSelectedIndex?: number;
  /** 选中变化回调，参数为新下标。 */
  onChange?: (index: number) => void;
  /** 尺寸档（Figma 27 读数）：large 高 50，small 高 32。默认 small。 */
  size?: "large" | "small";
  /** 是否整体禁用。 */
  disabled?: boolean;
  /** 无障碍标签。 */
  "aria-label"?: string;
  /** 附加 className。 */
  className?: string;
  /** 附加内联样式。 */
  style?: CSSProperties;
}

/**
 * SegmentedControl — iOS 27 分段控件（UISegmentedControl）。
 * 读数：Large 高 50、Small 高 32、圆角 100、填充 Fills/Tertiary；
 * 选中段为白色胶囊滑块带阴影并滑动过渡；
 * 文字 13，选中 semibold + label 色，未选 regular + secondary 色。
 * 支持左右方向键切换（roving tabindex）。
 */
export function SegmentedControl({
  segments,
  selectedIndex,
  defaultSelectedIndex = 0,
  onChange,
  size = "small",
  disabled = false,
  className,
  style,
  ...rest
}: SegmentedControlProps) {
  const [internal, setInternal] = useState(defaultSelectedIndex);
  const current = selectedIndex ?? internal;
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const count = segments.length;

  const select = (index: number, focus = false) => {
    if (disabled || index < 0 || index >= count) return;
    if (selectedIndex === undefined) setInternal(index);
    if (index !== current) onChange?.(index);
    if (focus) buttonRefs.current[index]?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      select(Math.min(current + 1, count - 1), true);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      select(Math.max(current - 1, 0), true);
    }
  };

  const classes = [
    "ad-segmented",
    size === "large" ? "ad-segmented--large" : "",
    disabled ? "ad-segmented--disabled" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const thumbStyle: CSSProperties = {
    width: `calc((100% - 4px) / ${count})`,
    transform: `translateX(${current * 100}%)`,
  };

  return (
    <div
      role="tablist"
      aria-label={rest["aria-label"]}
      className={classes}
      style={style}
    >
      <span className="ad-segmented__thumb" style={thumbStyle} aria-hidden="true" />
      {segments.map((segment, index) => {
        const selected = index === current;
        // 与选中段相邻的发丝分隔线隐藏（iOS 行为）
        const hideDivider = selected || index - 1 === current;
        const segmentClasses = [
          "ad-segmented__segment",
          selected ? "ad-segmented__segment--selected" : "",
          hideDivider ? "ad-segmented__segment--no-divider" : "",
        ]
          .filter(Boolean)
          .join(" ");
        return (
          <button
            key={`${segment.label}-${index}`}
            ref={(el) => {
              buttonRefs.current[index] = el;
            }}
            type="button"
            role="tab"
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            disabled={disabled}
            className={segmentClasses}
            onClick={() => select(index)}
            onKeyDown={handleKeyDown}
          >
            {segment.icon !== undefined && segment.icon !== null ? (
              <span className="ad-segmented__icon" aria-hidden="true">
                {segment.icon}
              </span>
            ) : null}
            <span className="ad-segmented__label">{segment.label}</span>
          </button>
        );
      })}
    </div>
  );
}
