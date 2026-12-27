import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import "./DateTimePicker.css";

export interface DateTimePickerProps {
  /** 受控值；传了即受控，不传走内部状态。 */
  value?: Date;
  /** 非受控初始值，默认 kit 示例 April 1, 2026 8:00 AM。 */
  defaultValue?: Date;
  /** 值变化回调。 */
  onChange?: (value: Date) => void;
  /** 显示内容：date-time 日期加时间行、date 仅日历、time 仅时间行。默认 date-time。 */
  mode?: "date-time" | "date" | "time";
  /** inline 直接展开日历；compact 先显示日期/时间按钮（120×36 / 90×36），点按展开。默认 inline。 */
  variant?: "inline" | "compact";
  /** 时间行左侧标签，默认 kit 的 Time。 */
  timeLabel?: string;
  /** 无障碍标签。 */
  "aria-label"?: string;
  /** 附加 className。 */
  className?: string;
  /** 附加内联样式。 */
  style?: CSSProperties;
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

function Chevron({ dir, size = 20 }: { dir: "left" | "right" | "down"; size?: number }) {
  const d =
    dir === "left" ? "M14.5 4 8 12l6.5 8" : dir === "right" ? "m9.5 4 6.5 8-6.5 8" : "m4 9.5 8 6.5 8-6.5";
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="none">
      <path d={d} stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const sameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

/**
 * DateTimePicker — iOS 27 Date and Time Pickers 页 Inline 读数（402 宽）。
 * 左右内边距 16，内容 370：表头 44 高（April 2026 Semibold 17 加蓝色
 * 下拉箭头，右侧上/下月箭头 56 宽）；月份区 286 高，星期行
 * SUN–SAT Bold 13 #999999，日期格 38 圆、20 字、行高 44 行距 7，
 * 选中黑底白字 Semibold、今天蓝字 Medium、今天且选中蓝底白字；
 * 时间行 52 高，Time 标签 17，右侧时间框 67×36 与 AM/PM
 * 100×36（选项 44×28，选中白底阴影），填充 #767680@0.12。
 * compact 按钮：日期 120×36、时间 90×36，选中蓝字 #0088ff。
 */
export function DateTimePicker({
  value,
  defaultValue,
  onChange,
  mode = "date-time",
  variant = "inline",
  timeLabel = "Time",
  className,
  style,
  ...rest
}: DateTimePickerProps) {
  const [internal, setInternal] = useState(
    () => defaultValue ?? new Date(2026, 3, 1, 8, 0),
  );
  const current = value ?? internal;
  const [viewYear, setViewYear] = useState(current.getFullYear());
  const [viewMonth, setViewMonth] = useState(current.getMonth());
  const [open, setOpen] = useState(variant === "inline");
  const [openPart, setOpenPart] = useState<"date" | "time">("date");

  const commit = (next: Date) => {
    if (value === undefined) setInternal(next);
    onChange?.(next);
  };

  const moveMonth = (delta: number) => {
    const d = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(d.getFullYear());
    setViewMonth(d.getMonth());
  };

  const days = useMemo(() => {
    const first = new Date(viewYear, viewMonth, 1).getDay();
    const count = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: (number | null)[] = Array.from({ length: first }, () => null);
    for (let d = 1; d <= count; d++) cells.push(d);
    while (cells.length % 7 !== 0) cells.push(null);
    return cells;
  }, [viewYear, viewMonth]);

  const today = new Date();
  const hour12 = current.getHours() % 12 === 0 ? 12 : current.getHours() % 12;
  const isPM = current.getHours() >= 12;

  const setHour12 = (h: number, pm: boolean) => {
    const next = new Date(current);
    next.setHours((h % 12) + (pm ? 12 : 0));
    commit(next);
  };

  const dateText = `${MONTHS[current.getMonth()]} ${current.getDate()}, ${current.getFullYear()}`;
  const timeText = `${hour12}:${String(current.getMinutes()).padStart(2, "0")} ${isPM ? "PM" : "AM"}`;

  const calendar = (
    <>
      <div className="ad-datetime__header">
        <button type="button" className="ad-datetime__title" aria-label={`${MONTHS[viewMonth]} ${viewYear}`}>
          {MONTHS[viewMonth]} {viewYear}
          <span className="ad-datetime__title-chevron">
            <Chevron dir="down" size={13} />
          </span>
        </button>
        <div className="ad-datetime__arrows">
          <button type="button" aria-label="Previous month" onClick={() => moveMonth(-1)}>
            <Chevron dir="left" />
          </button>
          <button type="button" aria-label="Next month" onClick={() => moveMonth(1)}>
            <Chevron dir="right" />
          </button>
        </div>
      </div>
      <div className="ad-datetime__month" role="grid" aria-label={`${MONTHS[viewMonth]} ${viewYear}`}>
        <div className="ad-datetime__weekdays" aria-hidden="true">
          {WEEKDAYS.map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
        <div className="ad-datetime__days">
          {days.map((day, i) => {
            if (day === null) return <span key={i} className="ad-datetime__day ad-datetime__day--empty" />;
            const date = new Date(viewYear, viewMonth, day);
            const selected = sameDay(date, current);
            const isToday = sameDay(date, today);
            return (
              <button
                key={i}
                type="button"
                role="gridcell"
                aria-selected={selected}
                aria-label={date.toDateString()}
                className={[
                  "ad-datetime__day",
                  selected ? "ad-datetime__day--selected" : "",
                  isToday ? "ad-datetime__day--today" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => {
                  const next = new Date(current);
                  next.setFullYear(viewYear, viewMonth, day);
                  commit(next);
                }}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const timeRow = (
    <div className="ad-datetime__time">
      <span className="ad-datetime__time-label">{timeLabel}</span>
      <div className="ad-datetime__time-controls">
        <div className="ad-datetime__time-field">
          <input
            aria-label="Hour"
            inputMode="numeric"
            value={hour12}
            onChange={(e) => {
              const h = parseInt(e.target.value, 10);
              if (h >= 1 && h <= 12) setHour12(h, isPM);
            }}
          />
          <span aria-hidden="true">:</span>
          <input
            aria-label="Minute"
            inputMode="numeric"
            value={String(current.getMinutes()).padStart(2, "0")}
            onChange={(e) => {
              const m = parseInt(e.target.value, 10);
              if (m >= 0 && m <= 59) {
                const next = new Date(current);
                next.setMinutes(m);
                commit(next);
              }
            }}
          />
        </div>
        <div className="ad-datetime__ampm" role="group" aria-label="AM or PM">
          {(["AM", "PM"] as const).map((label) => {
            const active = (label === "PM") === isPM;
            return (
              <button
                key={label}
                type="button"
                aria-pressed={active}
                className={active ? "ad-datetime__ampm--active" : ""}
                onClick={() => setHour12(hour12, label === "PM")}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  const showCalendar = mode !== "time" && (variant === "inline" || (open && openPart === "date"));
  const showTime = mode !== "date" && (variant === "inline" || (open && openPart === "time"));

  return (
    <div
      className={["ad-datetime", className ?? ""].filter(Boolean).join(" ")}
      style={style}
      role="group"
      aria-label={rest["aria-label"] ?? "Date and time picker"}
    >
      {variant === "compact" && (
        <div className="ad-datetime__buttons">
          {mode !== "time" && (
            <button
              type="button"
              className={`ad-datetime__button ad-datetime__button--date${
                open && openPart === "date" ? " ad-datetime__button--selected" : ""
              }`}
              onClick={() => {
                setOpenPart("date");
                setOpen(openPart !== "date" || !open);
              }}
            >
              {dateText}
            </button>
          )}
          {mode !== "date" && (
            <button
              type="button"
              className={`ad-datetime__button ad-datetime__button--time${
                open && openPart === "time" ? " ad-datetime__button--selected" : ""
              }`}
              onClick={() => {
                setOpenPart("time");
                setOpen(openPart !== "time" || !open);
              }}
            >
              {timeText}
            </button>
          )}
        </div>
      )}
      {showCalendar && calendar}
      {showTime && timeRow}
    </div>
  );
}
