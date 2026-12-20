/* Apple Design foundation batch 1, written by Doubao (employee), integrated and audited by Muse. */
import { useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';

export type ListValue = string | string[] | null;

export interface ListItem {
  /** Stable identifier used as the selection value. */
  id: string;
  /** Primary row text or content. */
  title: ReactNode;
  /** Secondary row text or content. */
  subtitle?: ReactNode;
  /** Leading icon or accessory. */
  leading?: ReactNode;
  /** Trailing value or accessory; tone colors this slot. */
  trailing?: ReactNode;
  /** Disables this individual row. */
  disabled?: boolean;
  /** Semantic tone for trailing content. */
  tone?: 'neutral' | 'up' | 'down' | 'warning' | 'danger';
}

export interface ListProps {
  /** Rows rendered in order. */
  items: ListItem[];
  /** Selection behavior; none renders non-interactive rows. */
  selectionMode?: 'none' | 'single' | 'multiple';
  /** Controlled selected id or ids. */
  value?: ListValue;
  /** Initial selected id or ids when uncontrolled. */
  defaultValue?: ListValue;
  /** Row size. */
  size?: 'sm' | 'md' | 'lg';
  /** Replaces rows with skeleton placeholders. */
  loading?: boolean;
  /** Disables all rows. */
  disabled?: boolean;
  /** Accessible label for the list or listbox. */
  ariaLabel?: string;
  /** Extra class names appended to the root. */
  className?: string;
  /** Called with the updated selection value. */
  onSelect?: (value: ListValue) => void;
}

const CheckIcon = () => (
  <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
    <path
      d="M4.5 10.5l3.5 3.5 7.5-8"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export function List({
  items,
  selectionMode = 'none',
  value,
  defaultValue,
  size = 'md',
  loading = false,
  disabled = false,
  ariaLabel,
  className,
  onSelect,
}: ListProps) {
  const multiple = selectionMode === 'multiple';
  const controlled = value !== undefined;
  const [inner, setInner] = useState<ListValue>(() => {
    if (multiple) return Array.isArray(defaultValue) ? defaultValue : [];
    return typeof defaultValue === 'string' ? defaultValue : null;
  });

  const raw = controlled ? value : inner;
  const current: ListValue = multiple
    ? (Array.isArray(raw) ? raw : [])
    : (typeof raw === 'string' ? raw : null);

  const isSelected = (id: string) =>
    multiple ? (current as string[]).includes(id) : current === id;

  const listBlocked = disabled || loading;
  const focusableId =
    items.find((item) => isSelected(item.id) && !item.disabled && !listBlocked)?.id ??
    items.find((item) => !item.disabled && !listBlocked)?.id;

  const select = (item: ListItem) => {
    if (selectionMode === 'none' || listBlocked || item.disabled) return;
    let next: ListValue;
    if (multiple) {
      const existing = Array.isArray(current) ? current : [];
      next = existing.includes(item.id)
        ? existing.filter((id) => id !== item.id)
        : [...existing, item.id];
    } else {
      next = item.id;
    }
    if (!controlled) setInner(next);
    onSelect?.(next);
  };

  const handleListKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (selectionMode === 'none' || listBlocked) return;
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    const target = event.target as HTMLElement;
    if (!target.classList.contains('ad-list__row')) return;

    const rows = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>(
        '.ad-list__row[role="option"]:not(.ad-list__row--disabled)',
      ),
    );
    const index = rows.indexOf(target);
    if (index < 0 || rows.length === 0) return;

    let nextIndex = index;
    if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = rows.length - 1;
    else if (event.key === 'ArrowDown') nextIndex = (index + 1) % rows.length;
    else nextIndex = (index - 1 + rows.length) % rows.length;

    event.preventDefault();
    rows[nextIndex]?.focus();
  };

  const interactive = selectionMode !== 'none';
  const classes = [
    'ad-list',
    `ad-list--${size}`,
    listBlocked && 'ad-list--disabled',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div
      className={classes}
      role={interactive ? 'listbox' : 'list'}
      aria-label={ariaLabel}
      aria-multiselectable={selectionMode === 'multiple' ? true : undefined}
      aria-busy={loading || undefined}
      data-selection-mode={selectionMode}
      onKeyDown={interactive ? handleListKeyDown : undefined}
    >
      {loading ? (
        <div className="ad-list__skeleton" aria-hidden="true">
          {[0, 1, 2].map((key) => (
            <div className="ad-list__skeleton-row" key={key}>
              <span className="ad-skeleton__item ad-skeleton__item--circle ad-skeleton__item--sm" />
              <div className="ad-list__skeleton-copy">
                <span className="ad-skeleton__item ad-skeleton__item--text" />
                <span className="ad-skeleton__item ad-skeleton__item--text ad-skeleton__item--short" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        items.map((item) => {
          const selected = isSelected(item.id);
          const rowDisabled = listBlocked || Boolean(item.disabled);
          const hasSubtitle = item.subtitle !== undefined && item.subtitle !== null;
          const hasLeading = item.leading !== undefined && item.leading !== null;
          const hasTrailing = item.trailing !== undefined && item.trailing !== null;

          return (
            <div
              key={item.id}
              className={['ad-list__row', rowDisabled && 'ad-list__row--disabled'].filter(Boolean).join(' ')}
              role={interactive ? 'option' : 'listitem'}
              aria-selected={interactive ? selected : undefined}
              aria-disabled={rowDisabled || undefined}
              data-tone={item.tone ?? 'neutral'}
              tabIndex={interactive && !rowDisabled ? (item.id === focusableId ? 0 : -1) : undefined}
              onClick={interactive ? () => select(item) : undefined}
              onKeyDown={
                interactive && !rowDisabled
                  ? (event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        select(item);
                      }
                    }
                  : undefined
              }
            >
              {hasLeading ? <span className="ad-list__leading">{item.leading}</span> : null}
              <div className="ad-list__copy">
                <div className="ad-list__title">{item.title}</div>
                {hasSubtitle ? <div className="ad-list__subtitle">{item.subtitle}</div> : null}
              </div>
              {hasTrailing ? <span className="ad-list__trailing">{item.trailing}</span> : null}
              {interactive ? (
                <span className="ad-list__indicator" aria-hidden="true">
                  {selected ? <CheckIcon /> : null}
                </span>
              ) : null}
            </div>
          );
        })
      )}
    </div>
  );
}

export default List;