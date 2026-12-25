/**
 * Sidebar — iPadOS / macOS source-list sidebar.
 *
 * A 260pt column over the regular material, with 44pt rows (12pt radius),
 * a tertiary-fill selection, and 13pt semibold secondary section headers.
 * Selection is by item `id`, stable across reordering. Icons are supplied
 * by the caller as React nodes (typically 20pt SVGs).
 */
import type { CSSProperties, ReactNode } from "react";
import "./Sidebar.css";

/** One row in a {@link Sidebar}. */
export interface SidebarItem {
  /** Stable identifier reported to `onChange` and matched by `selectedId`. */
  id: string;
  /** Row label, 15pt. */
  label: string;
  /** Icon node (SVG), tinted when the row is selected. */
  icon?: ReactNode;
  /** Optional trailing badge: a count or short string in a gray pill. */
  badge?: string | number;
}

/** One section of a {@link Sidebar}, with an optional header. */
export interface SidebarSection {
  /** Section header, 13pt semibold secondary. Omit for no header. */
  header?: string;
  /** Rows in this section. */
  items: SidebarItem[];
}

/** Props for {@link Sidebar}. */
export interface SidebarProps {
  /** Sections of rows, top to bottom. */
  sections: SidebarSection[];
  /** `id` of the selected row. */
  selectedId?: string;
  /** Called with the tapped row's `id`. */
  onChange?: (id: string) => void;
  /** Optional content pinned above the sections (e.g. a title or search). */
  header?: ReactNode;
  /** Optional content pinned below the sections (e.g. an account row). */
  footer?: ReactNode;
  /** Row size on desktop: macOS Item Small 24 / Medium 32. Default "medium". */
  size?: "small" | "medium";
  /** Accessible name for the navigation landmark. Defaults to "Sidebar". */
  ariaLabel?: string;
  /** Extra class name merged onto the root element. */
  className?: string;
  /** Extra inline styles merged onto the root element. */
  style?: CSSProperties;
}

/** iPadOS / macOS sidebar with sectioned, selectable rows. */
export function Sidebar({
  sections,
  selectedId,
  onChange,
  header,
  footer,
  size = "medium",
  ariaLabel = "Sidebar",
  className,
  style,
}: SidebarProps): ReactNode {
  return (
    <aside
      className={`ad-sidebar ad-material-regular${size === "small" ? " ad-sidebar--small" : ""}${
        className ? ` ${className}` : ""
      }`}
      style={style}
    >
      {header != null && <div className="ad-sidebar-header">{header}</div>}
      <nav className="ad-sidebar-scroll" aria-label={ariaLabel}>
        {sections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="ad-sidebar-section">
            {section.header != null && (
              <h2 className="ad-sidebar-section-header">{section.header}</h2>
            )}
            {section.items.map((item) => {
              const selected = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={selected ? "page" : undefined}
                  className={`ad-sidebar-row${
                    selected ? " ad-sidebar-row-selected" : ""
                  }`}
                  onClick={() => onChange?.(item.id)}
                >
                  {item.icon != null && (
                    <span className="ad-sidebar-row-icon">{item.icon}</span>
                  )}
                  <span className="ad-sidebar-row-label">{item.label}</span>
                  {item.badge != null && item.badge !== "" && (
                    <span className="ad-sidebar-row-badge">{item.badge}</span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>
      {footer != null && <div className="ad-sidebar-footer">{footer}</div>}
    </aside>
  );
}
