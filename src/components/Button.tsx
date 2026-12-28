import type { CSSProperties, MouseEventHandler, ReactNode } from "react";
import "./Button.css";

/** Button 视觉样式，对应 iOS 27 kit 的按钮配置（configuration）。 */
export type ButtonVariant =
  | "prominent" // Bordered Prominent：实心 tint 底、白字（destructive 时降为红字浅红底，见下）
  | "gray" // Bordered：灰底 #767680 12%、tint 字（destructive 时红 14% 底、红字）
  | "plain" // Borderless：纯文字，无底
  | "glass"; // Liquid Glass；给了 tint 时为 Glass Prominent（tint 玻璃底、白字），destructive 时玻璃底、红字

/** Button 尺寸：small 高 28 / regular 高 34 / large 高 50（glass large 高 46；触控区均 ≥44）。 */
export type ButtonSize = "small" | "regular" | "large";

export interface ButtonProps {
  /** 按钮文字内容；只传 icon 不传 children 时为圆形图标按钮。 */
  children?: ReactNode;
  /** 视觉样式，默认 "prominent"。 */
  variant?: ButtonVariant;
  /** 尺寸，默认 "regular"。 */
  size?: ButtonSize;
  /**
   * 语义角色；"destructive" 时一律红字、永不实心红底：prominent/gray
   * 为红 14% 浅底红字，plain 为无底红字，glass 为玻璃底红字。
   */
  role?: "destructive";
  /** 自定义 tint 颜色（任意 CSS 颜色值），默认系统蓝 --ad-blue。 */
  tint?: string;
  /** 左侧图标（任意 ReactNode，如内联 SVG）。 */
  icon?: ReactNode;
  /** 是否禁用。 */
  disabled?: boolean;
  /** 点击回调。 */
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** 原生 button type，默认 "button"。 */
  type?: "button" | "submit" | "reset";
  /** 是否撑满容器宽度。 */
  fullWidth?: boolean;
  /** 无障碍标签，纯图标按钮时必填。 */
  "aria-label"?: string;
  /** 附加 className。 */
  className?: string;
  /** 附加内联样式。 */
  style?: CSSProperties;
}

/**
 * Button — iOS 27 胶囊按钮。
 * 全圆角胶囊形，按压时整体 opacity 降到 0.6（不缩放），
 * small / regular 的视觉高度小于 44 时用 ::after 把触控区撑到 44。
 */
export function Button({
  children,
  variant = "prominent",
  size = "regular",
  role,
  tint,
  icon,
  disabled = false,
  onClick,
  type = "button",
  fullWidth = false,
  className,
  style,
  ...rest
}: ButtonProps) {
  const destructive = role === "destructive";
  // Destructive is red text, never a solid red fill: it must not feed the
  // tint slot that prominent/glass-tinted paint as a filled background.
  const effectiveTint = destructive ? undefined : tint;
  const glassTinted = variant === "glass" && effectiveTint !== undefined;
  const iconOnly = children === undefined || children === null;

  const classes = [
    "ad-button",
    `ad-button--${variant}`,
    `ad-button--${size}`,
    glassTinted ? "ad-button--glass-tinted" : "",
    destructive ? "ad-button--destructive" : "",
    variant === "glass" ? "ad-glass" : "",
    fullWidth ? "ad-button--full-width" : "",
    iconOnly ? "ad-button--icon-only" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const mergedStyle: CSSProperties = {
    ...(effectiveTint
      ? ({ "--ad-button-tint": effectiveTint } as CSSProperties)
      : null),
    ...style,
  };

  return (
    <button
      type={type}
      className={classes}
      style={mergedStyle}
      disabled={disabled}
      onClick={onClick}
      aria-label={rest["aria-label"]}
    >
      {icon !== undefined && icon !== null ? (
        <span className="ad-button__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      {iconOnly ? null : <span className="ad-button__label">{children}</span>}
    </button>
  );
}
