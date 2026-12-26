import type { CSSProperties } from "react";
import "./ProgressIndicator.css";

export interface ProgressIndicatorProps {
  /** 形态："linear" 线性进度条 / "circular" 菊花转圈。 */
  variant: "linear" | "circular";
  /**
   * linear 的进度 0–1；不传为不定态（动画条）。
   * circular 忽略此值（恒为不定态）。
   */
  value?: number;
  /** circular 直径 px；Sketch 档位 14 / 20（默认）/ 35。linear 忽略。 */
  size?: number;
  /** 填充/辐条颜色；linear 默认系统蓝，circular 默认 secondary-label。 */
  tint?: string;
  /** 无障碍标签。 */
  "aria-label"?: string;
  /** 附加 className。 */
  className?: string;
  /** 附加内联样式。 */
  style?: CSSProperties;
}

/** 菊花 12 根辐条，透明度沿圆周渐变（iOS UIActivityIndicatorView）。 */
function SpinnerSpokes() {
  return (
    <>
      {Array.from({ length: 12 }, (_, i) => (
        <line
          key={i}
          x1="50"
          y1="10"
          x2="50"
          y2="30"
          stroke="currentColor"
          strokeWidth="9"
          strokeLinecap="round"
          opacity={0.12 + (i / 11) * 0.88}
          transform={`rotate(${i * 30} 50 50)`}
        />
      ))}
    </>
  );
}

/**
 * ProgressIndicator — iOS 26 进度指示。
 * linear：高 4 全圆角轨道（gray5）+ tint 填充，value 0–1，
 * 不传 value 为不定态滑动动画条。
 * circular：12 根辐条菊花，steps(12) 步进旋转（iOS 原生节奏），
 * size 默认 20，可传 Sketch 档位 14 或 35。
 */
export function ProgressIndicator({
  variant,
  value,
  size = 20,
  tint,
  className,
  style,
  ...rest
}: ProgressIndicatorProps) {
  if (variant === "circular") {
    const classes = [
      "ad-progress",
      "ad-progress--circular",
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ");
    return (
      <span
        role="progressbar"
        aria-label={rest["aria-label"]}
        className={classes}
        style={{ width: size, height: size, color: tint, ...style }}
      >
        <svg
          className="ad-progress__spinner"
          viewBox="0 0 100 100"
          width={size}
          height={size}
          aria-hidden="true"
          focusable="false"
        >
          <SpinnerSpokes />
        </svg>
      </span>
    );
  }

  const indeterminate = value === undefined;
  const clamped = indeterminate ? 0 : Math.min(1, Math.max(0, value));
  const classes = [
    "ad-progress",
    "ad-progress--linear",
    indeterminate ? "ad-progress--indeterminate" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const mergedStyle: CSSProperties = {
    ...(tint ? ({ "--ad-progress-tint": tint } as CSSProperties) : null),
    ...style,
  };

  return (
    <div
      role="progressbar"
      aria-label={rest["aria-label"]}
      aria-valuemin={indeterminate ? undefined : 0}
      aria-valuemax={indeterminate ? undefined : 1}
      aria-valuenow={indeterminate ? undefined : clamped}
      className={classes}
      style={mergedStyle}
    >
      <div
        className="ad-progress__fill"
        style={indeterminate ? undefined : { width: `${clamped * 100}%` }}
      />
    </div>
  );
}
