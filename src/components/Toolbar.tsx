/**
 * Toolbar — iOS 26 Liquid Glass toolbar.
 *
 * Items sit in one or more floating glass capsules 48pt tall, grouped the
 * way iOS 26 groups toolbar actions. Consecutive items sharing a `group`
 * value share a capsule; a change of group starts a new capsule. Callers
 * may instead pass arbitrary `children`, rendered inside a single capsule.
 * Icons are supplied by the caller as React nodes (typically 22pt SVGs).
 */
import type { CSSProperties, ReactNode } from "react";
import "./Toolbar.css";

/** Role of a {@link ToolbarItem}, mirroring iOS toolbar item roles. */
export type ToolbarItemRole =
  | "default"
  | "prominent"
  | "destructive"
  | "separator"
  | "spacer";

/** One item in a {@link Toolbar}. */
export interface ToolbarItem {
  /** Icon node (SVG). Optional for text-only, separator and spacer items. */
  icon?: ReactNode;
  /** Optional text label beside the icon; also the accessible name. */
  label?: string;
  /** Tap handler. Omit for separator/spacer items. */
  onClick?: () => void;
  /**
   * `prominent` fills the item with the tint color (the primary action),
   * `destructive` tints it red, `separator` renders a hairline divider and
   * `spacer` flexible space inside the capsule.
   */
  role?: ToolbarItemRole;
  /**
   * Group key: consecutive items with the same key share one glass
   * capsule; a different key starts a new capsule.
   */
  group?: string | number;
  /** Disabled items are dimmed and inert. */
  disabled?: boolean;
}

/** Props for {@link Toolbar}. */
export interface ToolbarProps {
  /** Toolbar items, grouped into glass capsules by their `group` key. */
  items?: ToolbarItem[];
  /** Arbitrary content rendered in a single glass capsule instead of items. */
  children?: ReactNode;
  /**
   * `bottom` (default) floats 12pt above the bottom safe area; `top`
   * floats 12pt below the top safe area.
   */
  placement?: "bottom" | "top";
  /** Accessible name for the toolbar. Defaults to "Toolbar". */
  ariaLabel?: string;
  /** Extra class name merged onto the root element. */
  className?: string;
  /** Extra inline styles merged onto the root element. */
  style?: CSSProperties;
}

/** Splits items into runs of consecutive equal `group` keys. */
function groupItems(items: ToolbarItem[]): ToolbarItem[][] {
  const groups: ToolbarItem[][] = [];
  for (const item of items) {
    const last = groups[groups.length - 1];
    if (last && last[0].group === item.group) {
      last.push(item);
    } else {
      groups.push([item]);
    }
  }
  return groups;
}

/** Renders one toolbar item: button, separator or spacer. */
function ToolbarItemView({ item }: { item: ToolbarItem }): ReactNode {
  if (item.role === "separator") {
    return <span className="ad-toolbar-separator" aria-hidden="true" />;
  }
  if (item.role === "spacer") {
    return <span className="ad-toolbar-spacer" aria-hidden="true" />;
  }
  return (
    <button
      type="button"
      aria-label={item.label}
      disabled={item.disabled}
      className={`ad-toolbar-item${
        item.role === "prominent" ? " ad-toolbar-item-prominent" : ""
      }${item.role === "destructive" ? " ad-toolbar-item-destructive" : ""}`}
      onClick={item.onClick}
    >
      {item.icon != null && (
        <span className="ad-toolbar-item-icon">{item.icon}</span>
      )}
      {item.label != null && (
        <span className="ad-toolbar-item-label">{item.label}</span>
      )}
    </button>
  );
}

/**
 * iOS 26 glass toolbar. Place it at the top or bottom edge of a screen
 * (e.g. absolutely positioned); it carries its own 16pt side margins and
 * safe-area spacing for its placement.
 */
export function Toolbar({
  items,
  children,
  placement = "bottom",
  ariaLabel = "Toolbar",
  className,
  style,
}: ToolbarProps): ReactNode {
  return (
    <div
      role="toolbar"
      aria-label={ariaLabel}
      className={`ad-toolbar ad-toolbar-${placement}${
        className ? ` ${className}` : ""
      }`}
      style={style}
    >
      {children != null ? (
        <div className="ad-toolbar-capsule ad-glass">{children}</div>
      ) : (
        groupItems(items ?? []).map((group, groupIndex) => (
          <div
            key={groupIndex}
            className="ad-toolbar-capsule ad-glass"
          >
            {group.map((item, itemIndex) => (
              <ToolbarItemView key={itemIndex} item={item} />
            ))}
          </div>
        ))
      )}
    </div>
  );
}
