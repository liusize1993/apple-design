/**
 * TabBar — iOS 26 floating Liquid Glass tab bar.
 *
 * A glass capsule inset 21pt from the screen edges, 62pt tall, fully
 * rounded; tabs are 54pt with a 27pt-radius selection capsule. The selected tab
 * gets a tinted inset capsule; an optional separate circular search button
 * sits to the right of the capsule, as in iOS 26 apps with a search tab.
 * Icons are supplied by the caller as React nodes (typically 26pt SVGs);
 * only the search magnifier is built in.
 */
import type { CSSProperties, ReactNode } from "react";
import "./TabBar.css";

/** One tab in a {@link TabBar}. */
export interface TabItem {
  /** Tab label shown under the icon, 10pt. */
  label: string;
  /** Icon node (SVG), shown when the tab is not selected. */
  icon: ReactNode;
  /** Optional filled variant shown when the tab is selected. */
  iconSelected?: ReactNode;
  /** Optional badge: a count or short string in a red pill. */
  badge?: string | number;
}

/** Alias for {@link TabItem}. */
export type TabBarItem = TabItem;

/** Props for {@link TabBar}. */
export interface TabBarProps {
  /** 2–5 tabs. */
  tabs: TabItem[];
  /** Index of the selected tab. Ignored visually while `searchSelected`. */
  selectedIndex: number;
  /** Called with the tapped tab's index. */
  onChange: (index: number) => void;
  /** Render a separate circular glass search button right of the capsule. */
  separateSearch?: boolean;
  /** Called when the separate search button is tapped. */
  onSearch?: () => void;
  /** Whether the separate search button is the active destination. */
  searchSelected?: boolean;
  /**
   * Minimized form (iOS 26 scroll behavior): the capsule shrinks to just
   * the selected tab, icon and label side by side.
   */
  minimized?: boolean;
  /** Accessible name for the tab list. Defaults to "Tab bar". */
  ariaLabel?: string;
  /** Extra class name merged onto the root element. */
  className?: string;
  /** Extra inline styles merged onto the root element. */
  style?: CSSProperties;
}

/** Built-in search magnifier, drawn like the SF Symbol `magnifyingglass`. */
function SearchIcon(): ReactNode {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
    </svg>
  );
}

/**
 * iOS 26 floating glass tab bar. Place it at the bottom of a screen
 * (e.g. absolutely positioned); it carries its own 16pt side margins and
 * 12pt bottom safe-area spacing.
 */
export function TabBar({
  tabs,
  selectedIndex,
  onChange,
  separateSearch = false,
  onSearch,
  searchSelected = false,
  minimized = false,
  ariaLabel = "Tab bar",
  className,
  style,
}: TabBarProps): ReactNode {
  const visibleTabs = minimized
    ? tabs
        .map((tab, index) => ({ tab, index }))
        .filter(({ index }) => index === selectedIndex)
    : tabs.map((tab, index) => ({ tab, index }));

  return (
    <div
      className={`ad-tabbar${minimized ? " ad-tabbar-minimized" : ""}${
        className ? ` ${className}` : ""
      }`}
      style={style}
    >
      <nav
        className="ad-tabbar-capsule ad-glass"
        role="tablist"
        aria-label={ariaLabel}
      >
        {visibleTabs.map(({ tab, index }) => {
          const selected = index === selectedIndex && !searchSelected;
          return (
            <button
              key={`${tab.label}-${index}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-label={
                tab.badge != null ? `${tab.label}, ${tab.badge}` : tab.label
              }
              className={`ad-tabbar-tab${selected ? " ad-tabbar-tab-selected" : ""}`}
              onClick={() => onChange(index)}
            >
              <span className="ad-tabbar-pill">
                <span className="ad-tabbar-icon">
                  {selected && tab.iconSelected ? tab.iconSelected : tab.icon}
                  {tab.badge != null && tab.badge !== "" && (
                    <span className="ad-tabbar-badge" aria-hidden="true">
                      {tab.badge}
                    </span>
                  )}
                </span>
                <span className="ad-tabbar-label">{tab.label}</span>
              </span>
            </button>
          );
        })}
      </nav>
      {separateSearch && (
        <button
          type="button"
          aria-label="Search"
          aria-pressed={searchSelected}
          className={`ad-tabbar-search ad-glass${
            searchSelected ? " ad-tabbar-search-selected" : ""
          }`}
          onClick={onSearch}
        >
          <span className="ad-tabbar-search-pill">
            <SearchIcon />
          </span>
        </button>
      )}
    </div>
  );
}
