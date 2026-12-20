/* Apple Design foundation batch 1, written by Doubao (employee), integrated and audited by Muse. */
import { useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';

export interface SegmentedItem {
  /** Stable selection value returned by onChange. */
  value: string;
  /** Visible option label. */
  label: ReactNode;
  /** Optional leading icon. */
  icon?: ReactNode;
  /** Disables this option. */
  disabled?: boolean;
}

export interface SegmentedProps {
  /** Options rendered in order. */
  items: SegmentedItem[];
  /** Controlled selected value. */
  value?: string;
  /** Initial selected value when uncontrolled; defaults to the first enabled option. */
  defaultValue?: string;
  /** Control size. */
  size?: 'sm' | 'md' | 'lg';
  /** Auto width or full container width. */
  width?: 'auto' | 'full';
  /** Disables all options. */
  disabled?: boolean;
  /** Shows a spinner and blocks interaction. */
  loading?: boolean;
  /** Accessible label for the radio group. */
  ariaLabel?: string;
  /** Extra class names appended to the root. */
  className?: string;
  /** Called with the selected value when selection changes. */
  onChange?: (value: string) => void;
}

export function Segmented({
  items,
  value,
  defaultValue,
  size = 'md',
  width = 'auto',
  disabled = false,
  loading = false,
  ariaLabel,
  className,
  onChange,
}: SegmentedProps) {
  const controlled = value !== undefined;
  const firstEnabled = items.find((item) => !item.disabled)?.value ?? '';
  const [inner, setInner] = useState<string>(() => defaultValue ?? firstEnabled);
  const resolvedInner =
    items.some((item) => item.value === inner && !item.disabled) ? inner : firstEnabled;
  const current = controlled ? value : resolvedInner;
  const blocked = disabled || loading;

  const select = (next: string) => {
    const item = items.find((candidate) => candidate.value === next);
    if (!item || item.disabled || blocked || next === current) return;
    if (!controlled) setInner(next);
    onChange?.(next);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (blocked) return;
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;

    const options = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>('.ad-segmented__item:not(:disabled)'),
    );
    if (options.length === 0) return;

    const focused = document.activeElement as HTMLButtonElement | null;
    const index = focused ? options.indexOf(focused) : -1;
    let nextIndex = index;

    if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = options.length - 1;
    else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = index < 0 ? 0 : (index + 1) % options.length;
    } else {
      nextIndex = index < 0 ? options.length - 1 : (index - 1 + options.length) % options.length;
    }

    event.preventDefault();
    const nextOption = options[nextIndex];
    nextOption.focus();
    if (nextOption.dataset.value !== undefined) select(nextOption.dataset.value);
  };

  const selectedEnabled = items.find((item) => item.value === current && !item.disabled)?.value;
  const focusableValue = selectedEnabled ?? firstEnabled;
  const classes = [
    'ad-segmented',
    `ad-segmented--${size}`,
    width === 'full' && 'ad-segmented--full',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div
      className={classes}
      role="radiogroup"
      aria-label={ariaLabel}
      aria-busy={loading || undefined}
      onKeyDown={handleKeyDown}
    >
      {items.map((item) => {
        const checked = current === item.value;
        const itemDisabled = blocked || Boolean(item.disabled);
        return (
          <button
            key={item.value}
            type="button"
            className="ad-segmented__item"
            role="radio"
            aria-checked={checked}
            disabled={itemDisabled}
            tabIndex={itemDisabled ? -1 : item.value === focusableValue ? 0 : -1}
            data-value={item.value}
            onClick={() => select(item.value)}
          >
            {item.icon ? <span className="ad-segmented__icon" aria-hidden="true">{item.icon}</span> : null}
            <span className="ad-segmented__label">{item.label}</span>
          </button>
        );
      })}
      {loading ? (
        <span className="ad-spinner ad-spinner--sm ad-segmented__spinner" aria-hidden="true" />
      ) : null}
    </div>
  );
}

export default Segmented;