/**
 * Picker — iOS 26 wheel picker (single column).
 * Center selection band, faded rows above/below, scroll-snap settling.
 * Supports wheel, touch scroll, mouse drag, click and arrow keys.
 */
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, PointerEvent } from "react";
import "./Picker.css";

/** One selectable entry of a {@link Picker}. */
export interface PickerOption<T extends string | number = string> {
  /** Text shown on the wheel. */
  label: string;
  /** Value reported through `onChange` when this entry is selected. */
  value: T;
  /** Grays the entry out; it cannot be selected. */
  disabled?: boolean;
}

/** Props for {@link Picker}. */
export interface PickerProps<T extends string | number = string> {
  /** Entries on the wheel, top to bottom. */
  options: PickerOption<T>[];
  /** Currently selected value. */
  value: T;
  /** Called with the new value once the wheel settles on an entry. */
  onChange: (value: T) => void;
  /** Rows visible at once. Should be odd so one row sits in the band. Default 5. */
  visibleCount?: number;
  /** Height of one row in px. Default 34. */
  rowHeight?: number;
  /** Blocks scrolling and selection. */
  disabled?: boolean;
  /** Accessible label for the wheel. */
  "aria-label"?: string;
  /** Extra class name merged onto the root element. */
  className?: string;
}

/**
 * An iOS wheel picker. The selected row rests in the highlighted band at
 * the center; scrolling, dragging or clicking another row moves it there.
 */
export function Picker<T extends string | number = string>({
  options,
  value,
  onChange,
  visibleCount = 5,
  rowHeight = 34,
  disabled = false,
  "aria-label": ariaLabel,
  className,
}: PickerProps<T>) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const settleTimer = useRef<number | undefined>(undefined);
  const dragRef = useRef<{
    pointerId: number;
    startY: number;
    startScrollTop: number;
    moved: boolean;
  } | null>(null);
  const suppressClick = useRef(false);

  const selectedIndex = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  );
  /** Row nearest the band while scrolling, for label coloring. */
  const [nearestIndex, setNearestIndex] = useState(selectedIndex);
  const [dragging, setDragging] = useState(false);

  const clampIndex = useCallback(
    (index: number) => Math.min(Math.max(index, 0), Math.max(options.length - 1, 0)),
    [options.length],
  );

  const scrollToIndex = useCallback(
    (index: number, smooth: boolean) => {
      const scroller = scrollerRef.current;
      if (!scroller) return;
      scroller.scrollTo({
        top: clampIndex(index) * rowHeight,
        behavior: smooth ? "smooth" : "auto",
      });
    },
    [clampIndex, rowHeight],
  );

  /* Position the wheel on the selected row at mount, without animation. */
  useLayoutEffect(() => {
    scrollToIndex(selectedIndex, false);
    setNearestIndex(selectedIndex);
    // Mount only; later value changes are handled below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Follow external value changes unless the wheel already rests there. */
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const resting = clampIndex(Math.round(scroller.scrollTop / rowHeight));
    if (resting !== selectedIndex) scrollToIndex(selectedIndex, true);
    setNearestIndex(selectedIndex);
  }, [selectedIndex, rowHeight, clampIndex, scrollToIndex]);

  useEffect(() => () => window.clearTimeout(settleTimer.current), []);

  const commitIndex = useCallback(
    (index: number) => {
      const option = options[clampIndex(index)];
      if (option && !option.disabled && option.value !== value) {
        onChange(option.value);
      }
    },
    [options, clampIndex, value, onChange],
  );

  const handleScroll = () => {
    const scroller = scrollerRef.current;
    if (!scroller || disabled) return;
    const index = clampIndex(Math.round(scroller.scrollTop / rowHeight));
    setNearestIndex(index);
    /* Debounce: commit once the wheel has settled into the snap point. */
    window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(() => commitIndex(index), 90);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (disabled || event.pointerType !== "mouse") return;
    const scroller = scrollerRef.current;
    if (!scroller) return;
    dragRef.current = {
      pointerId: event.pointerId,
      startY: event.clientY,
      startScrollTop: scroller.scrollTop,
      moved: false,
    };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const scroller = scrollerRef.current;
    if (!drag || !scroller || event.pointerId !== drag.pointerId) return;
    const delta = event.clientY - drag.startY;
    if (Math.abs(delta) > 4) {
      drag.moved = true;
      setDragging(true);
    }
    if (drag.moved) scroller.scrollTop = drag.startScrollTop - delta;
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || event.pointerId !== drag.pointerId) return;
    dragRef.current = null;
    setDragging(false);
    if (drag.moved) {
      suppressClick.current = true;
      const scroller = scrollerRef.current;
      if (scroller) {
        const index = clampIndex(Math.round(scroller.scrollTop / rowHeight));
        scrollToIndex(index, true);
        commitIndex(index);
      }
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const step = event.key === "ArrowDown" ? 1 : -1;
    let index = clampIndex(selectedIndex + step);
    while (options[index]?.disabled && index > 0 && index < options.length - 1) {
      index = clampIndex(index + step);
    }
    scrollToIndex(index, true);
    commitIndex(index);
  };

  const pad = ((visibleCount - 1) / 2) * rowHeight;
  const rootStyle = {
    height: visibleCount * rowHeight,
    "--ad-picker-row-height": `${rowHeight}px`,
    "--ad-picker-pad": `${pad}px`,
  } as CSSProperties;

  const classes = [
    "ad-picker",
    dragging ? "ad-picker--dragging" : null,
    disabled ? "ad-picker--disabled" : null,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={classes}
      style={rootStyle}
      role="listbox"
      aria-label={ariaLabel}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? undefined : 0}
      onKeyDown={handleKeyDown}
    >
      <div className="ad-picker__band" aria-hidden="true" />
      <div
        ref={scrollerRef}
        className="ad-picker__scroller"
        onScroll={handleScroll}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {options.map((option, index) => (
          <div
            key={String(option.value)}
            role="option"
            aria-selected={index === selectedIndex}
            aria-disabled={option.disabled || undefined}
            className={[
              "ad-picker__row",
              index === nearestIndex ? "ad-picker__row--selected" : null,
              option.disabled ? "ad-picker__row--disabled" : null,
            ]
              .filter(Boolean)
              .join(" ")}
            onClick={() => {
              if (disabled || option.disabled) return;
              if (suppressClick.current) {
                suppressClick.current = false;
                return;
              }
              scrollToIndex(index, true);
              commitIndex(index);
            }}
          >
            {option.label}
          </div>
        ))}
      </div>
    </div>
  );
}
