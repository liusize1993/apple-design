import type { CSSProperties, ReactNode } from "react";
import "./ProductBezel.css";

/** 机身颜色，对应 kit Product Bezels 页 iPhone 18 Pro 的四种配色。 */
export type ProductBezelColor = "silver" | "black" | "glacier" | "burgundy";

export interface ProductBezelProps {
  /** 屏幕内容，填满 402×874 屏幕区；不传为白屏。 */
  children?: ReactNode;
  /** 机身颜色，默认 silver。 */
  color?: ProductBezelColor;
  /** 是否显示灵动岛，默认 true。 */
  dynamicIsland?: boolean;
  /** 是否显示底部 Home Indicator，默认 true。 */
  homeIndicator?: boolean;
  /** 无障碍标签。 */
  "aria-label"?: string;
  /** 附加 className。 */
  className?: string;
  /** 附加内联样式，如 maxWidth 控制整体大小。 */
  style?: CSSProperties;
}

/**
 * ProductBezel — iOS 27 Product Bezels 页 iPhone 18 Pro Portrait 读数。
 * kit 里该组件是位图（450×920，相对屏幕符号 402×874 偏移 -24/-23，
 * 即机身四边各伸出约 24/23）；本包不含 Apple 位图素材，改为 CSS
 * 按同一比例绘制：外框宽高比 450:920，屏幕区左右内缩 24/450、
 * 上下内缩 23/920，随容器等比缩放。圆角、金属渐变、侧键与灵动岛
 * 尺寸位图 JSON 未给出，为目测近似。
 */
export function ProductBezel({
  children,
  color = "silver",
  dynamicIsland = true,
  homeIndicator = true,
  className,
  style,
  ...rest
}: ProductBezelProps) {
  const classes = ["ad-productbezel", `ad-productbezel--${color}`, className ?? ""]
    .filter(Boolean)
    .join(" ");
  return (
    <div className={classes} style={style} role="img" aria-label={rest["aria-label"] ?? "iPhone"}>
      <div className="ad-productbezel__frame">
        <span className="ad-productbezel__button ad-productbezel__button--action" aria-hidden="true" />
        <span className="ad-productbezel__button ad-productbezel__button--volume-up" aria-hidden="true" />
        <span className="ad-productbezel__button ad-productbezel__button--volume-down" aria-hidden="true" />
        <span className="ad-productbezel__button ad-productbezel__button--power" aria-hidden="true" />
        <div className="ad-productbezel__screen">
          {children}
          {dynamicIsland && <span className="ad-productbezel__island" aria-hidden="true" />}
          {homeIndicator && <span className="ad-productbezel__home" aria-hidden="true" />}
        </div>
      </div>
    </div>
  );
}
