import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { Form, ResolvedForm } from "./types";

/** Width below which the compact form applies. Container width, not device. */
const COMPACT_MAX_WIDTH = 767;

const FormContext = createContext<ResolvedForm>("regular");

/** Read the resolved layout form inside any component. */
export function useForm(): ResolvedForm {
  return useContext(FormContext);
}

export interface AppShellProps {
  /** Layout form. Default auto: compact under 768px container width. */
  form?: Form;
  /** Sidebar content, shown in regular form. Usually a Sidebar. */
  sidebar?: ReactNode;
  /** Bottom navigation, shown in compact form. Usually a TabBar. */
  tabBar?: ReactNode;
  /** Top toolbar. Usually a Toolbar. */
  toolbar?: ReactNode;
  /** Page content. Identical code on phone, tablet and desktop. */
  children: ReactNode;
}

/**
 * App frame. One component tree for every form; the shell resolves the form
 * from container width and input type, never from a build-time flag.
 */
export function AppShell({ form = "auto", sidebar, tabBar, toolbar, children }: AppShellProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [autoForm, setAutoForm] = useState<ResolvedForm>("regular");

  useEffect(() => {
    const el = ref.current;
    if (!el || form !== "auto") return;
    const update = () => setAutoForm(el.clientWidth <= COMPACT_MAX_WIDTH ? "compact" : "regular");
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [form]);

  const resolved: ResolvedForm = form === "auto" ? autoForm : form;
  return (
    <FormContext.Provider value={resolved}>
      <div ref={ref} className="ad-shell" data-form={resolved}>
        {sidebar}
        <div className="ad-shell-main">
          {toolbar}
          <main className="ad-shell-content">{children}</main>
        </div>
        {tabBar}
      </div>
    </FormContext.Provider>
  );
}

export interface NavItem {
  /** Stable key returned through onSelect. */
  key: string;
  /** Visible label. */
  label: string;
  /** Optional icon node. */
  icon?: ReactNode;
  /** Optional badge count. Zero hides the badge. */
  badge?: number;
}

export interface SidebarProps {
  /** Navigation items. */
  items: NavItem[];
  /** Selected item key. Controlled when provided. */
  value?: string;
  /** Initial selected key for uncontrolled use. */
  defaultValue?: string;
  /** Fires with the selected key. */
  onSelect?: (key: string) => void;
  /** Header slot above the items, usually the app name. */
  header?: ReactNode;
  /** Footer slot below the items. */
  footer?: ReactNode;
}

/** Desktop glass sidebar. Hidden automatically in compact form. */
export function Sidebar({ items, value, defaultValue, onSelect, header, footer }: SidebarProps) {
  const [inner, setInner] = useState(defaultValue ?? items[0]?.key);
  const selected = value ?? inner;
  return (
    <nav className="ad-sidebar" aria-label="主导航">
      {header ? <div className="ad-sidebar-header">{header}</div> : null}
      <ul className="ad-sidebar-list">
        {items.map((item) => (
          <li key={item.key}>
            <button
              type="button"
              className="ad-sidebar-item"
              aria-current={selected === item.key ? "page" : undefined}
              data-selected={selected === item.key || undefined}
              onClick={() => { setInner(item.key); onSelect?.(item.key); }}
            >
              {item.icon ? <span className="ad-nav-icon">{item.icon}</span> : null}
              <span className="ad-nav-label">{item.label}</span>
              {item.badge ? <span className="ad-nav-badge">{item.badge}</span> : null}
            </button>
          </li>
        ))}
      </ul>
      {footer ? <div className="ad-sidebar-footer">{footer}</div> : null}
    </nav>
  );
}

export interface TabBarProps {
  /** Navigation items, same shape as Sidebar. */
  items: NavItem[];
  /** Selected item key. Controlled when provided. */
  value?: string;
  /** Initial selected key for uncontrolled use. */
  defaultValue?: string;
  /** Fires with the selected key. */
  onSelect?: (key: string) => void;
}

/** Mobile floating glass capsule navigation. Hidden in regular form. */
export function TabBar({ items, value, defaultValue, onSelect }: TabBarProps) {
  const [inner, setInner] = useState(defaultValue ?? items[0]?.key);
  const selected = value ?? inner;
  return (
    <nav className="ad-tabbar" aria-label="主导航">
      {items.map((item) => (
        <button
          key={item.key}
          type="button"
          className="ad-tabbar-item"
          aria-current={selected === item.key ? "page" : undefined}
          data-selected={selected === item.key || undefined}
          onClick={() => { setInner(item.key); onSelect?.(item.key); }}
        >
          {item.icon ? <span className="ad-nav-icon">{item.icon}</span> : null}
          <span className="ad-nav-label">{item.label}</span>
          {item.badge ? <span className="ad-nav-badge">{item.badge}</span> : null}
        </button>
      ))}
    </nav>
  );
}

export interface ToolbarProps {
  /** Title text. */
  title?: ReactNode;
  /** Leading slot, usually a back or menu action. */
  leading?: ReactNode;
  /** Trailing slot, usually actions. */
  actions?: ReactNode;
  /** Extra content under the title row, such as search. */
  children?: ReactNode;
}

/** Sticky glass toolbar. Glass belongs to this floating layer only. */
export function Toolbar({ title, leading, actions, children }: ToolbarProps) {
  return (
    <header className="ad-toolbar">
      <div className="ad-toolbar-row">
        <div className="ad-toolbar-leading">{leading}</div>
        <div className="ad-toolbar-title">{title}</div>
        <div className="ad-toolbar-actions">{actions}</div>
      </div>
      {children}
    </header>
  );
}
