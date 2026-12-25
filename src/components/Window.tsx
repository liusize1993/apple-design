/**
 * Window — macOS / iPadOS window frame.
 *
 * A 20pt-radius, deeply shadowed frame with a 52pt material title bar:
 * red/yellow/green traffic-light buttons (12pt, 8pt apart) on the left,
 * a 13pt semibold title, and the caller's content below. Glyphs appear
 * in the traffic lights while hovering the group, as on macOS; an
 * inactive window grays them out.
 */
import type { CSSProperties, ReactNode } from "react";
import "./Window.css";

/** Props for {@link Window}. */
export interface WindowProps {
  /** Window title, 13pt semibold in the title bar. */
  title: string;
  /** Window content, below the title bar. */
  children?: ReactNode;
  /** Called when the red close button is clicked. */
  onClose?: () => void;
  /** Called when the yellow minimize button is clicked. */
  onMinimize?: () => void;
  /** Called when the green zoom button is clicked. */
  onZoom?: () => void;
  /** Fixed width in points, or any CSS width. Defaults to filling its parent. */
  width?: number | string;
  /** Fixed height in points, or any CSS height. */
  height?: number | string;
  /** Title placement: `center` (default, macOS) or `left` after the lights. */
  titleAlign?: "center" | "left";
  /**
   * Whether the window is key/active. Inactive windows gray out the
   * traffic lights and dim the title, as on macOS.
   */
  active?: boolean;
  /** Extra class name merged onto the root element. */
  className?: string;
  /** Extra inline styles merged onto the root element. */
  style?: CSSProperties;
}

/** One traffic-light button: close, minimize or zoom. */
function TrafficLight({
  kind,
  label,
  glyph,
  onClick,
}: {
  /** Which light this is; picks its color. */
  kind: "close" | "minimize" | "zoom";
  /** Accessible name. */
  label: string;
  /** Glyph shown while hovering the group. */
  glyph: string;
  /** Click handler; the button is inert without one. */
  onClick?: () => void;
}): ReactNode {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`ad-window-light ad-window-light-${kind}`}
      onClick={onClick}
    >
      <span className="ad-window-light-glyph" aria-hidden="true">
        {glyph}
      </span>
    </button>
  );
}

/** macOS / iPadOS window frame with traffic lights and a material title bar. */
export function Window({
  title,
  children,
  onClose,
  onMinimize,
  onZoom,
  width,
  height,
  titleAlign = "center",
  active = true,
  className,
  style,
}: WindowProps): ReactNode {
  return (
    <section
      role="region"
      aria-label={title}
      className={`ad-window${active ? "" : " ad-window-inactive"}${
        className ? ` ${className}` : ""
      }`}
      style={{ width, height, ...style }}
    >
      <header className="ad-window-titlebar ad-material-regular">
        <div className="ad-window-lights">
          <TrafficLight kind="close" label="Close" glyph="×" onClick={onClose} />
          <TrafficLight
            kind="minimize"
            label="Minimize"
            glyph="−"
            onClick={onMinimize}
          />
          <TrafficLight kind="zoom" label="Zoom" glyph="+" onClick={onZoom} />
        </div>
        <h2
          className={`ad-window-title${
            titleAlign === "left" ? " ad-window-title-left" : ""
          }`}
        >
          {title}
        </h2>
        {/* Balances the lights so a centered title stays truly centered. */}
        <div className="ad-window-titlebar-spacer" aria-hidden="true" />
      </header>
      <div className="ad-window-content">{children}</div>
    </section>
  );
}
