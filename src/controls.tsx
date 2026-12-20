import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { Size } from "./types";

export interface MenuItem {
  /** Stable key returned through onSelect. */
  key: string;
  /** Visible label. */
  label: ReactNode;
  /** Destructive items render in danger tone. */
  destructive?: boolean;
  /** Disabled items cannot be selected. */
  disabled?: boolean;
}

export interface MenuProps {
  /** Trigger content. */
  trigger: ReactNode;
  /** Menu items. */
  items: MenuItem[];
  /** Fires with the selected item key. */
  onSelect?: (key: string) => void;
}

/** Glass menu anchored to its trigger. Same props on every form. */
export function Menu({ trigger, items, onSelect }: MenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const handler = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", handler);
    return () => document.removeEventListener("pointerdown", handler);
  }, [open]);
  return (
    <div className="ad-menu-wrap" ref={ref}>
      <button type="button" className="ad-menu-trigger" aria-haspopup="menu" aria-expanded={open}
        onClick={() => setOpen(!open)}>
        {trigger}
      </button>
      {open ? (
        <div className="ad-menu" role="menu">
          {items.map((item) => (
            <button key={item.key} type="button" role="menuitem" className="ad-menu-item"
              data-destructive={item.destructive || undefined} disabled={item.disabled}
              onClick={() => { setOpen(false); onSelect?.(item.key); }}>
              {item.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export interface SelectOption {
  /** Option value. */
  value: string;
  /** Option label. */
  label: string;
  /** Disabled options cannot be chosen. */
  disabled?: boolean;
}

export interface SelectProps {
  /** Options. */
  options: SelectOption[];
  /** Selected value. Controlled when provided. */
  value?: string;
  /** Initial value for uncontrolled use. */
  defaultValue?: string;
  /** Placeholder shown before a choice. */
  placeholder?: string;
  /** Size step. Default md. */
  size?: Size;
  /** Disabled state. */
  disabled?: boolean;
  /** Accessible label. */
  label?: string;
  /** Fires with the selected value. */
  onChange?: (value: string) => void;
}

/** Select. Native picker on phone, styled field on desktop, same props. */
export function Select({ options, value, defaultValue, placeholder, size = "md", disabled, label, onChange }: SelectProps) {
  const [inner, setInner] = useState(defaultValue ?? "");
  const current = value ?? inner;
  return (
    <select
      className="ad-select"
      data-size={size}
      aria-label={label}
      disabled={disabled}
      value={current}
      onChange={(e) => { setInner(e.target.value); onChange?.(e.target.value); }}
    >
      {placeholder ? <option value="" disabled>{placeholder}</option> : null}
      {options.map((opt) => (
        <option key={opt.value} value={opt.value} disabled={opt.disabled}>{opt.label}</option>
      ))}
    </select>
  );
}

export interface NumberInputProps {
  /** Numeric value. Controlled when provided. Null means empty. */
  value?: number | null;
  /** Initial value for uncontrolled use. */
  defaultValue?: number | null;
  /** Minimum allowed value. */
  min?: number;
  /** Maximum allowed value. */
  max?: number;
  /** Step for the stepper buttons. Default 1. */
  step?: number;
  /** Decimal places kept on commit. Default 0. */
  precision?: number;
  /** Size step. Default md. */
  size?: Size;
  /** Disabled state. */
  disabled?: boolean;
  /** Accessible label. */
  label?: string;
  /** Fires with the committed number, or null when cleared. */
  onChange?: (value: number | null) => void;
}

/** Number input with stepper. Values clamp to min and max on commit. */
export function NumberInput({
  value, defaultValue, min, max, step = 1, precision = 0, size = "md", disabled, label, onChange,
}: NumberInputProps) {
  const [inner, setInner] = useState<number | null>(defaultValue ?? null);
  const current = value !== undefined ? value : inner;
  const commit = (next: number | null) => {
    let v = next;
    if (v !== null) {
      if (min !== undefined) v = Math.max(min, v);
      if (max !== undefined) v = Math.min(max, v);
      v = Number(v.toFixed(precision));
    }
    setInner(v);
    onChange?.(v);
  };
  return (
    <div className="ad-number" data-size={size}>
      <button type="button" aria-label="减少" disabled={disabled}
        onClick={() => commit((current ?? 0) - step)}>−</button>
      <input
        inputMode="decimal"
        aria-label={label}
        disabled={disabled}
        value={current === null ? "" : String(current)}
        onChange={(e) => {
          const raw = e.target.value.trim();
          if (raw === "") { setInner(null); onChange?.(null); return; }
          const parsed = Number(raw);
          if (!Number.isNaN(parsed)) { setInner(parsed); onChange?.(parsed); }
        }}
        onBlur={() => commit(current)}
      />
      <button type="button" aria-label="增加" disabled={disabled}
        onClick={() => commit((current ?? 0) + step)}>+</button>
    </div>
  );
}

export interface TooltipProps {
  /** Tooltip text. */
  label: ReactNode;
  /** Trigger content. */
  children: ReactNode;
}

/** Tooltip on hover and keyboard focus. */
export function Tooltip({ label, children }: TooltipProps) {
  return (
    <span className="ad-tooltip-wrap" tabIndex={0}>
      {children}
      <span className="ad-tooltip" role="tooltip">{label}</span>
    </span>
  );
}

export interface PopoverProps {
  /** Trigger content. */
  trigger: ReactNode;
  /** Panel content. */
  children: ReactNode;
  /** Open state. Controlled when provided. */
  open?: boolean;
  /** Fires when open state should change. */
  onOpenChange?: (open: boolean) => void;
}

/** Glass popover panel anchored to its trigger. */
export function Popover({ trigger, children, open, onOpenChange }: PopoverProps) {
  const [inner, setInner] = useState(false);
  const isOpen = open ?? inner;
  const setOpen = (next: boolean) => { setInner(next); onOpenChange?.(next); };
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", handler);
    return () => document.removeEventListener("pointerdown", handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);
  return (
    <div className="ad-menu-wrap" ref={ref}>
      <button type="button" className="ad-menu-trigger" aria-expanded={isOpen}
        onClick={() => setOpen(!isOpen)}>
        {trigger}
      </button>
      {isOpen ? <div className="ad-popover">{children}</div> : null}
    </div>
  );
}
