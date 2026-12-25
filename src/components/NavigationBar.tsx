/**
 * NavigationBar — iOS 26 navigation bar.
 *
 * Two static sizes stand in for the scroll-driven collapse: `large` shows
 * a 34pt bold title under a row of glass controls, `inline` centers a
 * 17pt semibold title between the back button and the trailing actions
 * (the scrolled state, usually over a material background). Back and
 * action buttons are 40pt Liquid Glass circles. Action icons are supplied
 * by the caller as React nodes; only the back chevron is built in.
 */
import type { CSSProperties, ReactNode } from "react";
import "./NavigationBar.css";

/** One trailing action button in a {@link NavigationBar}. */
export interface NavigationBarAction {
  /** Icon node (SVG), typically 20pt. */
  icon: ReactNode;
  /** Tap handler. */
  onClick?: () => void;
  /** Accessible name for the icon-only button. */
  label?: string;
}

/** Props for {@link NavigationBar}. */
export interface NavigationBarProps {
  /** Screen title: 34pt bold in `large`, 17pt semibold centered in `inline`. */
  title: string;
  /** `large` (default) or the collapsed `inline` form. */
  size?: "large" | "inline";
  /**
   * When set, the back button becomes a glass capsule with chevron and
   * this text; without it, back is a plain 40pt glass circle.
   */
  backLabel?: string;
  /** Back tap handler. The back button renders only when this is set. */
  onBack?: () => void;
  /** Trailing glass-circle action buttons. */
  actions?: NavigationBarAction[];
  /** Extra trailing content rendered after `actions`. */
  trailing?: ReactNode;
  /**
   * `transparent` (default) lets content show through, as over a large
   * title; `material` applies the regular material with a hairline below,
   * as in the scrolled inline state.
   */
  background?: "transparent" | "material";
  /** Extra class name merged onto the root element. */
  className?: string;
  /** Extra inline styles merged onto the root element. */
  style?: CSSProperties;
}

/** Built-in back chevron, drawn like the SF Symbol `chevron.backward`. */
function ChevronIcon(): ReactNode {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m14.5 4.5-7 7.5 7 7.5" />
    </svg>
  );
}

/** iOS 26 navigation bar with large or inline title and glass controls. */
export function NavigationBar({
  title,
  size = "large",
  backLabel,
  onBack,
  actions,
  trailing,
  background = "transparent",
  className,
  style,
}: NavigationBarProps): ReactNode {
  const backButton = onBack ? (
    <button
      type="button"
      aria-label={backLabel ?? "Back"}
      className={`ad-navbar-back ad-glass${
        backLabel ? " ad-navbar-back-labeled" : ""
      }`}
      onClick={onBack}
    >
      <ChevronIcon />
      {backLabel && <span className="ad-navbar-back-label">{backLabel}</span>}
    </button>
  ) : null;

  const trailingContent =
    (actions && actions.length > 0) || trailing != null ? (
      <div className="ad-navbar-actions">
        {actions?.map((action, index) => (
          <button
            key={index}
            type="button"
            aria-label={action.label}
            className="ad-navbar-action ad-glass"
            onClick={action.onClick}
          >
            <span className="ad-navbar-action-icon">{action.icon}</span>
          </button>
        ))}
        {trailing}
      </div>
    ) : null;

  const rootClass = `ad-navbar ad-navbar-${size}${
    background === "material" ? " ad-navbar-material ad-material-regular" : ""
  }${className ? ` ${className}` : ""}`;

  if (size === "inline") {
    return (
      <header className={rootClass} style={style}>
        <div className="ad-navbar-row">
          <div className="ad-navbar-side ad-navbar-side-leading">
            {backButton}
          </div>
          <h1 className="ad-navbar-title-inline">{title}</h1>
          <div className="ad-navbar-side ad-navbar-side-trailing">
            {trailingContent}
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className={rootClass} style={style}>
      {(backButton || trailingContent) && (
        <div className="ad-navbar-row">
          <div className="ad-navbar-side ad-navbar-side-leading">
            {backButton}
          </div>
          <div className="ad-navbar-side ad-navbar-side-trailing">
            {trailingContent}
          </div>
        </div>
      )}
      <h1 className="ad-navbar-title-large">{title}</h1>
    </header>
  );
}
