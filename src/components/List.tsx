/**
 * List / ListSection / ListRow — iOS 26 Settings-style list.
 * Grouped: gray grouped background, white rounded cards inset by 16.
 * Plain: full-width rows on the system background with hairline separators.
 */
import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import "./List.css";

/** Visual style of a {@link List}. */
export type ListStyle = "grouped" | "insetGrouped" | "plain";

/** Props for {@link List}. */
export interface ListProps {
  /**
   * `"grouped"` (default) and `"insetGrouped"` render white rounded cards on
   * the grouped background; `"plain"` renders full-width rows.
   */
  style?: ListStyle;
  /** Sections (or bare rows) inside the list. */
  children?: ReactNode;
  /** Extra class name merged onto the root element. */
  className?: string;
}

/**
 * A scrollable iOS list. Compose with {@link ListSection} and {@link ListRow}.
 *
 * @example
 * ```tsx
 * <List>
 *   <ListSection header="通用" footer="说明文字">
 *     <ListRow title="关于本机" accessory="chevron" onClick={open} />
 *   </ListSection>
 * </List>
 * ```
 */
export function List({ style = "grouped", children, className }: ListProps) {
  const classes = ["ad-list", `ad-list--${style}`, className]
    .filter(Boolean)
    .join(" ");
  return <div className={classes}>{children}</div>;
}

/** Props for {@link ListSection}. */
export interface ListSectionProps {
  /** Section header, 13pt secondary label above the card. Not uppercased. */
  header?: ReactNode;
  /** Section footer, 13pt secondary label below the card. */
  footer?: ReactNode;
  /** Rows inside the section card. */
  children?: ReactNode;
  /** Extra class name merged onto the root element. */
  className?: string;
}

/** One grouped card with an optional header and footer. */
export function ListSection({
  header,
  footer,
  children,
  className,
}: ListSectionProps) {
  const classes = ["ad-list-section", className].filter(Boolean).join(" ");
  return (
    <section className={classes}>
      {header != null && <div className="ad-list-section__header">{header}</div>}
      <div className="ad-list-section__card">{children}</div>
      {footer != null && <div className="ad-list-section__footer">{footer}</div>}
    </section>
  );
}

/** Trailing accessory glyph of a {@link ListRow}. */
export type ListRowAccessory = "chevron" | "checkmark" | "detail" | "none";

/** Row layout variant of a {@link ListRow}. */
export type ListRowVariant = "value" | "button";

/** Row height of a {@link ListRow}: regular 52pt, tall 64pt (with subtitle). */
export type ListRowHeight = "regular" | "tall";

/** Props for {@link ListRow}. */
export interface ListRowProps {
  /** Primary label, 17pt. */
  title: ReactNode;
  /** Secondary label under the title, 15pt secondary. Implies tall height. */
  subtitle?: ReactNode;
  /** Right-aligned secondary value text, e.g. the current setting. */
  value?: ReactNode;
  /**
   * Leading icon node (an SVG glyph), rendered white inside a 29pt rounded
   * square. Pair with {@link ListRowProps.iconBackground}.
   */
  icon?: ReactNode;
  /** Background color of the icon square, e.g. `"var(--ad-blue)"`. */
  iconBackground?: string;
  /** Trailing glyph: chevron, checkmark, detail (ⓘ) or none. Default `"none"`. */
  accessory?: ListRowAccessory;
  /** Custom trailing node (e.g. a Toggle), rendered before the accessory. */
  trailing?: ReactNode;
  /**
   * Row height. Defaults to `"tall"` when a subtitle is present,
   * otherwise `"regular"`.
   */
  height?: ListRowHeight;
  /**
   * `"value"` (default) is a normal row; `"button"` centers tint-colored
   * text like an iOS action row (e.g. 立即备份）.
   */
  variant?: ListRowVariant;
  /** Renders the title in red for destructive actions. */
  destructive?: boolean;
  /** Grays the row out and blocks interaction. */
  disabled?: boolean;
  /** Makes the whole row tappable with a pressed highlight. */
  onClick?: () => void;
  /** Extra class name merged onto the root element. */
  className?: string;
}

function ChevronIcon() {
  return (
    <svg
      className="ad-list-row__accessory-icon"
      width="8"
      height="14"
      viewBox="0 0 8 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1.5 1.5 6.5 7l-5 5.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckmarkIcon() {
  return (
    <svg
      className="ad-list-row__accessory-icon ad-list-row__accessory-icon--check"
      width="17"
      height="13"
      viewBox="0 0 17 13"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1.5 7.5 6 12 15.5 1.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DetailIcon() {
  return (
    <svg
      className="ad-list-row__accessory-icon ad-list-row__accessory-icon--detail"
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="10" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="11" cy="6.6" r="1.3" fill="currentColor" />
      <path
        d="M11 10v5.4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** One row inside a {@link ListSection}. */
export function ListRow({
  title,
  subtitle,
  value,
  icon,
  iconBackground,
  accessory = "none",
  trailing,
  height,
  variant = "value",
  destructive = false,
  disabled = false,
  onClick,
  className,
}: ListRowProps) {
  const resolvedHeight: ListRowHeight =
    height ?? (subtitle != null ? "tall" : "regular");
  const interactive = onClick != null && !disabled;
  const classes = [
    "ad-list-row",
    `ad-list-row--${variant}`,
    `ad-list-row--${resolvedHeight}`,
    icon != null ? "ad-list-row--has-icon" : null,
    destructive ? "ad-list-row--destructive" : null,
    disabled ? "ad-list-row--disabled" : null,
    interactive ? "ad-list-row--interactive" : null,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!interactive) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onClick?.();
    }
  };

  const iconStyle: CSSProperties | undefined =
    iconBackground != null ? { background: iconBackground } : undefined;

  return (
    <div
      className={classes}
      role={onClick != null ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-disabled={disabled || undefined}
      onClick={interactive ? onClick : undefined}
      onKeyDown={onClick != null ? handleKeyDown : undefined}
    >
      {variant === "button" ? (
        <span className="ad-list-row__button-title">{title}</span>
      ) : (
        <>
          {icon != null && (
            <span className="ad-list-row__icon" style={iconStyle} aria-hidden="true">
              {icon}
            </span>
          )}
          <span className="ad-list-row__text">
            <span className="ad-list-row__title">{title}</span>
            {subtitle != null && (
              <span className="ad-list-row__subtitle">{subtitle}</span>
            )}
          </span>
          {value != null && <span className="ad-list-row__value">{value}</span>}
          {trailing != null && (
            <span
              className="ad-list-row__trailing"
              onClick={(event) => event.stopPropagation()}
            >
              {trailing}
            </span>
          )}
          {accessory === "chevron" && (
            <span className="ad-list-row__accessory">
              <ChevronIcon />
            </span>
          )}
          {accessory === "checkmark" && (
            <span className="ad-list-row__accessory">
              <CheckmarkIcon />
            </span>
          )}
          {accessory === "detail" && (
            <span className="ad-list-row__accessory">
              <DetailIcon />
            </span>
          )}
        </>
      )}
    </div>
  );
}
