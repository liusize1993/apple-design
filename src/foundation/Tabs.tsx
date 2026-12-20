/* Apple Design foundation batch 1, written by Doubao (employee), integrated and audited by Muse. */
import { useId, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';

export interface TabItem {
  /** Stable tab value returned by onChange. */
  value: string;
  /** Visible tab label. */
  label: ReactNode;
  /** Panel content shown while this tab is active. */
  content?: ReactNode;
  /** Optional icon rendered before the label. */
  icon?: ReactNode;
  /** Disables this tab. */
  disabled?: boolean;
}

export interface TabsProps {
  /** Tabs rendered in order. */
  items: TabItem[];
  /** Controlled active tab value. */
  value?: string;
  /** Initial active tab value when uncontrolled; defaults to the first enabled tab. */
  defaultValue?: string;
  /** Tab size. */
  size?: 'sm' | 'md' | 'lg';
  /** Disables all tabs. */
  disabled?: boolean;
  /** Shows a loading indicator in the panel and blocks tab changes. */
  loading?: boolean;
  /** Accessible label for the tab list. */
  ariaLabel?: string;
  /** Extra class names appended to the root. */
  className?: string;
  /** Called with the active tab value when selection changes. */
  onChange?: (value: string) => void;
}

export function Tabs({
  items,
  value,
  defaultValue,
  size = 'md',
  disabled = false,
  loading = false,
  ariaLabel,
  className,
  onChange,
}: TabsProps) {
  const baseId = useId();
  const controlled = value !== undefined;
  const firstEnabled = items.find((item) => !item.disabled)?.value ?? '';
  const [inner, setInner] = useState<string>(() => defaultValue ?? firstEnabled);
  const resolvedInner =
    items.some((item) => item.value === inner && !item.disabled) ? inner : firstEnabled;
  const current = controlled ? value : resolvedInner;
  const blocked = disabled || loading;
  const activeIndex = items.findIndex((item) => item.value === current);
  const active = activeIndex >= 0 ? items[activeIndex] : undefined;

  const select = (next: string) => {
    const item = items.find((candidate) => candidate.value === next);
    if (!item || item.disabled || blocked || next === current) return;
    if (!controlled) setInner(next);
    onChange?.(next);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (blocked) return;
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;

    const tabs = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)'),
    );
    if (tabs.length === 0) return;

    const focused = document.activeElement as HTMLButtonElement | null;
    let index = focused ? tabs.indexOf(focused) : -1;
    if (index < 0) index = tabs.findIndex((tab) => tab.getAttribute('aria-selected') === 'true');
    let nextIndex = index;

    if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = tabs.length - 1;
    else if (event.key === 'ArrowRight') nextIndex = index < 0 ? 0 : (index + 1) % tabs.length;
    else nextIndex = index < 0 ? tabs.length - 1 : (index - 1 + tabs.length) % tabs.length;

    event.preventDefault();
    const nextTab = tabs[nextIndex];
    nextTab.focus();
    if (nextTab.dataset.value !== undefined) select(nextTab.dataset.value);
  };

  const selectedEnabled = items.find((item) => item.value === current && !item.disabled)?.value;
  const focusableValue = selectedEnabled ?? firstEnabled;
  const classes = ['ad-tabs', `ad-tabs--${size}`, className].filter(Boolean).join(' ');

  return (
    <div className={classes} aria-busy={loading || undefined}>
      <div
        className="ad-tabs__list"
        role="tablist"
        aria-label={ariaLabel}
        onKeyDown={handleKeyDown}
      >
        {items.map((item, index) => {
          const selected = current === item.value;
          const itemDisabled = blocked || Boolean(item.disabled);
          return (
            <button
              key={item.value}
              id={`${baseId}-tab-${index}`}
              type="button"
              className="ad-tabs__tab"
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${index}`}
              disabled={itemDisabled}
              tabIndex={itemDisabled ? -1 : item.value === focusableValue ? 0 : -1}
              data-value={item.value}
              onClick={() => select(item.value)}
            >
              {item.icon ? <span className="ad-tabs__icon" aria-hidden="true">{item.icon}</span> : null}
              <span className="ad-tabs__label">{item.label}</span>
            </button>
          );
        })}
      </div>

      {active ? (
        <div
          className="ad-tabs__panel"
          role="tabpanel"
          id={`${baseId}-panel-${activeIndex}`}
          aria-labelledby={`${baseId}-tab-${activeIndex}`}
          tabIndex={0}
          aria-busy={loading || undefined}
        >
          {loading ? (
            <div className="ad-tabs__loading" role="status" aria-label="Loading">
              <span className="ad-spinner ad-spinner--md" aria-hidden="true" />
            </div>
          ) : active.content}
        </div>
      ) : null}
    </div>
  );
}

export default Tabs;