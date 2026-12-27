import type { CSSProperties } from "react";
import "./FaceID.css";

export interface FaceIDProps {
  /** 状态：authenticating 为 Face ID 字形，success 为圆圈加对勾。默认 authenticating。 */
  state?: "authenticating" | "success";
  /** 无障碍标签；不传按 state 给 Face ID / Face ID success。 */
  "aria-label"?: string;
  /** 附加 className。 */
  className?: string;
  /** 附加内联样式。 */
  style?: CSSProperties;
}

/**
 * FaceID — iOS 27 FaceID 页读数。
 * 画布 402×170，黑色 Bezel 143×145 居中（x=129.5、y=10），
 * 字形 70×70（Bezel 内 x=36.5、y=37.5）：四角 #55b957、
 * 眼鼻嘴 #87fa89；Success 为 70 圆环描边 4.5 #87fa89 加对勾。
 * 页内无文字标签。宽度自适应，Bezel 始终居中。
 */
export function FaceID({ state = "authenticating", className, style, ...rest }: FaceIDProps) {
  const classes = ["ad-faceid", `ad-faceid--${state}`, className ?? ""].filter(Boolean).join(" ");
  return (
    <div
      className={classes}
      style={style}
      role="img"
      aria-label={rest["aria-label"] ?? (state === "success" ? "Face ID success" : "Face ID")}
    >
      <div className="ad-faceid__bezel" aria-hidden="true">
        {state === "success" ? (
          <svg className="ad-faceid__glyph" viewBox="0 0 70 70" fill="none">
            <circle cx="35" cy="35" r="32.75" stroke="#87fa89" strokeWidth="4.5" />
            <path
              className="ad-faceid__check"
              d="M22 36.5 L31.5 46 L48.5 26"
              stroke="#87fa89"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <svg className="ad-faceid__glyph" viewBox="0 0 70 70" fill="none">
            {/* 四角括号：21.9×21.9 角块，#55b957 */}
            <g stroke="#55b957" strokeWidth="5.5" strokeLinecap="round">
              <path d="M2.75 19.15 V8.25 Q2.75 2.75 8.25 2.75 H19.15" />
              <path d="M50.85 2.75 H61.75 Q67.25 2.75 67.25 8.25 V19.15" />
              <path d="M67.25 50.85 V61.75 Q67.25 67.25 61.75 67.25 H50.85" />
              <path d="M19.15 67.25 H8.25 Q2.75 67.25 2.75 61.75 V50.85" />
            </g>
            {/* 眼 6.1×11.4、鼻 9.3×20.5、嘴 26.7×9.6，#87fa89 */}
            <g stroke="#87fa89" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.65 24.2 V30.4" />
              <path d="M49.65 24.2 V30.4" />
              <path d="M38.4 23.6 V37.9 Q38.4 42.1 33.4 42.1" />
              <path d="M23.6 48.4 Q35 57.2 46.4 48.4" />
            </g>
          </svg>
        )}
      </div>
    </div>
  );
}
