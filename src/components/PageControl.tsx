import type { CSSProperties } from "react";
import "./PageControl.css";

export interface PageControlProps {
  /** 总页数；≤1 时不渲染（与 iOS 一致）。 */
  count: number;
  /** 当前页下标（0 起），受控。 */
  currentIndex: number;
  /** 点击圆点回调，参数为目标页下标；不传则圆点不可点（纯指示）。 */
  onChange?: (index: number) => void;
  /** 当前点颜色，默认 label 色。 */
  tint?: string;
  /** 无障碍标签。 */
  "aria-label"?: string;
  /** 附加 className。 */
  className?: string;
  /** 附加内联样式。 */
  style?: CSSProperties;
}

/**
 * PageControl — iOS 26 页面指示器（UIPageControl）。
 * 圆点 7px、点间距 8（中心距 15），当前点 label 色（或 tint），
 * 其余 gray3；可点击跳页，触控区上下撑到 44。
 */
export function PageControl({
  count,
  currentIndex,
  onChange,
  tint,
  className,
  style,
  ...rest
}: PageControlProps) {
  if (count <= 1) return null;

  const classes = ["ad-page-control", className ?? ""]
    .filter(Boolean)
    .join(" ");

  const mergedStyle: CSSProperties = {
    ...(tint ? ({ "--ad-page-control-tint": tint } as CSSProperties) : null),
    ...style,
  };

  return (
    <div
      className={classes}
      style={mergedStyle}
      role="tablist"
      aria-label={rest["aria-label"]}
    >
      {Array.from({ length: count }, (_, index) => {
        const current = index === currentIndex;
        const dotClasses = [
          "ad-page-control__dot",
          current ? "ad-page-control__dot--current" : "",
        ]
          .filter(Boolean)
          .join(" ");
        return (
          <button
            key={index}
            type="button"
            role="tab"
            aria-selected={current}
            aria-label={`Page ${index + 1} of ${count}`}
            className={dotClasses}
            disabled={!onChange}
            onClick={() => onChange?.(index)}
          >
            <span className="ad-page-control__pip" aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}
