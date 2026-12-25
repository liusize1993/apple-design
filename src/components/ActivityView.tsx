/**
 * ActivityView — iOS 26 share sheet (UIActivityViewController).
 * Presented as a Sheet: a horizontally scrolling row of apps (circular
 * icon + 11pt name) above grouped white action cards whose rows put the
 * label leading and the icon in a trailing gray circle. An item with
 * `separator: true` ends the current card and starts a new one.
 */
import type { ReactNode } from "react";
import { Sheet, type SheetDetent } from "./Sheet";
import type { MenuItem } from "./Menu";
import "./ActivityView.css";

/** One app in the top row of an {@link ActivityView}. */
export interface ActivityApp {
  /** Name under the icon, 11pt. */
  label: string;
  /** Icon content, centered in the 60pt circle. */
  icon: ReactNode;
  /** Circle background. Default `--ad-gray5`. */
  iconBackground?: string;
  /** Called on tap, before the sheet closes. */
  onClick?: () => void;
}

/** Props for {@link ActivityView}. */
export interface ActivityViewProps {
  /** Whether the share sheet is presented. */
  open: boolean;
  /** Called when the sheet should dismiss. */
  onClose: () => void;
  /** Optional centered title above the app row. */
  title?: ReactNode;
  /** Apps in the horizontally scrolling top row. */
  apps?: ActivityApp[];
  /** Action rows, same item shape as Menu; `separator` splits cards. */
  actions?: MenuItem[];
  /** Detent shown first. Default `medium`. */
  initialDetent?: SheetDetent;
  /** Extra class on the sheet card. */
  className?: string;
}

/** Share sheet built on {@link Sheet}. */
export function ActivityView({
  open,
  onClose,
  title,
  apps = [],
  actions = [],
  initialDetent = "medium",
  className,
}: ActivityViewProps) {
  // Split actions into grouped cards at separator items.
  const groups: MenuItem[][] = [];
  let current: MenuItem[] = [];
  for (const item of actions) {
    if (item.label != null) current.push(item);
    if (item.separator) {
      if (current.length) groups.push(current);
      current = [];
    }
  }
  if (current.length) groups.push(current);

  return (
    <Sheet
      open={open}
      onClose={onClose}
      detents={["medium", "large"]}
      initialDetent={initialDetent}
      title={title}
      className={className}
    >
      <div className="ad-activityview">
        {apps.length > 0 && (
          <div className="ad-activityview-apps">
            {apps.map((app, i) => (
              <button
                key={i}
                type="button"
                className="ad-activityview-app"
                onClick={() => {
                  app.onClick?.();
                  onClose();
                }}
              >
                <span
                  className="ad-activityview-app-icon"
                  style={
                    app.iconBackground
                      ? { background: app.iconBackground }
                      : undefined
                  }
                >
                  {app.icon}
                </span>
                <span className="ad-activityview-app-label">{app.label}</span>
              </button>
            ))}
          </div>
        )}
        {groups.map((group, gi) => (
          <div key={gi} className="ad-activityview-group">
            {group.map((item, i) => (
              <div key={i}>
                {item.sectionTitle != null && (
                  <div className="ad-activityview-section">
                    {item.sectionTitle}
                  </div>
                )}
                <button
                  type="button"
                  disabled={item.disabled}
                  className={[
                    "ad-activityview-row",
                    item.role === "destructive"
                      ? "ad-activityview-row-destructive"
                      : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  onClick={() => {
                    item.onClick?.();
                    onClose();
                  }}
                >
                  <span className="ad-activityview-row-label">
                    {item.label}
                  </span>
                  {item.icon != null && (
                    <span className="ad-activityview-row-icon">
                      {item.icon}
                    </span>
                  )}
                </button>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Sheet>
  );
}
