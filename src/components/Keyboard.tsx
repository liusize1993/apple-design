import { useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import "./Keyboard.css";

export interface KeyboardProps {
  /** 按键回调：字符本身，或 shift / delete / return / space / 123 / ABC / #+= / emoji / mic / 建议词。 */
  onKeyPress?: (key: string) => void;
  /** 建议词三格，默认 kit 示例 “Design” / Designs / Designed；传空数组隐藏建议行。 */
  suggestions?: string[];
  /** 初始大小写，默认 true（kit Alpha - Upper Case 示例）。 */
  defaultUppercase?: boolean;
  /** 初始布局，默认 letters；123 与 ABC 键在内部切换。 */
  defaultLayout?: "letters" | "numbers";
  /** 无障碍标签。 */
  "aria-label"?: string;
  /** 附加 className。 */
  className?: string;
  /** 附加内联样式。 */
  style?: CSSProperties;
}

const LETTER_ROWS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
const NUMBER_ROWS: string[][] = [
  ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
  ["-", "/", ":", ";", "(", ")", "$", "&", "@", "“"],
  [".", ",", "?", "!", "‘"],
];

function ShiftIcon({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="23" height="23" aria-hidden="true">
      <path
        d="M12 3.5 21 12.5h-5.2V20H8.2v-7.5H3Z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DeleteIcon() {
  return (
    <svg viewBox="0 0 28 24" width="26" height="22" aria-hidden="true" fill="none">
      <path
        d="M9.5 4.5h13a2.5 2.5 0 0 1 2.5 2.5v10a2.5 2.5 0 0 1-2.5 2.5h-13L3.5 12Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="m12.5 9 6 6m0-6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function ReturnIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none">
      <path
        d="M20 5v6a4 4 0 0 1-4 4H6.5m0 0 4-4m-4 4 4 4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function EmojiIcon() {
  return (
    <svg viewBox="0 0 27 27" width="27" height="27" aria-hidden="true" fill="none">
      <circle cx="13.5" cy="13.5" r="11.75" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="9.5" cy="10.4" r="1.5" fill="currentColor" />
      <circle cx="17.5" cy="10.4" r="1.5" fill="currentColor" />
      <path d="M7.6 16.2a7.4 7.4 0 0 0 11.8 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function MicIcon() {
  return (
    <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true" fill="none">
      <rect x="10.5" y="3" width="7" height="13" rx="3.5" fill="currentColor" />
      <path
        d="M6.5 13a7.5 7.5 0 0 0 15 0M14 20.5V24m-4.5 0h9"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Keyboard — iOS 27 Keyboards 页 iPhone Alpha 读数（402 宽）。
 * 建议行 25 高、18 字（“Design” / Designs / Designed，1 宽分隔线）；
 * 键区 205 高：4 行 43 高、行距 11，行内键距 6、左右内边距 6.67，
 * 字母键 33.5×43、23 字，Shift/Delete 45.7 宽，
 * 底行 123 键 92.7、空格 191、回车 93；底部 Emoji/Mic 区 78 高，
 * 图标 27/28、左右内边距 32。宽度自适应，键宽按比例伸缩。
 */
export function Keyboard({
  onKeyPress,
  suggestions = ["“Design”", "Designs", "Designed"],
  defaultUppercase = true,
  defaultLayout = "letters",
  className,
  style,
  ...rest
}: KeyboardProps) {
  const [uppercase, setUppercase] = useState(defaultUppercase);
  const [layout, setLayout] = useState(defaultLayout);

  const press = (key: string) => onKeyPress?.(key);

  const key = (
    label: ReactNode,
    value: string,
    opts: { wide?: number; ariaLabel?: string; small?: boolean; onPress?: () => void } = {},
  ) => (
    <button
      key={value + (opts.ariaLabel ?? "")}
      type="button"
      className={`ad-keyboard__key${opts.small ? " ad-keyboard__key--small" : ""}`}
      style={opts.wide ? { flexGrow: opts.wide } : undefined}
      aria-label={opts.ariaLabel}
      onClick={() => (opts.onPress ? opts.onPress() : press(value))}
    >
      {label}
    </button>
  );

  const rows =
    layout === "letters"
      ? LETTER_ROWS.map((row) => [...row].map((c) => (uppercase ? c : c.toLowerCase())))
      : NUMBER_ROWS;

  return (
    <div
      className={["ad-keyboard", className ?? ""].filter(Boolean).join(" ")}
      style={style}
      role="group"
      aria-label={rest["aria-label"] ?? "Keyboard"}
    >
      {suggestions.length > 0 && (
        <div className="ad-keyboard__suggestions">
          {suggestions.slice(0, 3).map((word) => (
            <button
              key={word}
              type="button"
              className="ad-keyboard__suggestion"
              onClick={() => press(word)}
            >
              {word}
            </button>
          ))}
        </div>
      )}

      <div className="ad-keyboard__pad">
        <div className="ad-keyboard__row">
          {rows[0].map((c) => key(c, c))}
        </div>
        <div className={`ad-keyboard__row${layout === "letters" ? " ad-keyboard__row--inset" : ""}`}>
          {rows[1].map((c) => key(c, c))}
        </div>
        <div className="ad-keyboard__row">
          {layout === "letters"
            ? key(<ShiftIcon filled={uppercase} />, "shift", {
                wide: 45.7 / 33.5,
                ariaLabel: "Shift",
                onPress: () => {
                  setUppercase((v) => !v);
                  press("shift");
                },
              })
            : key("#+=", "#+=", { wide: 45.3 / 33.5, small: true })}
          {rows[2].map((c) => key(c, c, layout === "numbers" ? { wide: 49.3 / 33.5 } : {}))}
          {key(<DeleteIcon />, "delete", { wide: 45.7 / 33.5, ariaLabel: "Delete" })}
        </div>
        <div className="ad-keyboard__row">
          {layout === "letters"
            ? key("123", "123", {
                wide: 92.7 / 33.5,
                small: true,
                onPress: () => {
                  setLayout("numbers");
                  press("123");
                },
              })
            : key("ABC", "ABC", {
                wide: 92.7 / 33.5,
                small: true,
                onPress: () => {
                  setLayout("letters");
                  press("ABC");
                },
              })}
          {key("", "space", { wide: 191 / 33.5, ariaLabel: "Space" })}
          {key(<ReturnIcon />, "return", { wide: 93 / 33.5, ariaLabel: "Return" })}
        </div>
      </div>

      <div className="ad-keyboard__bottom">
        <button
          type="button"
          className="ad-keyboard__bottom-button"
          aria-label="Emoji"
          onClick={() => press("emoji")}
        >
          <EmojiIcon />
        </button>
        <button
          type="button"
          className="ad-keyboard__bottom-button"
          aria-label="Dictation"
          onClick={() => press("mic")}
        >
          <MicIcon />
        </button>
      </div>
    </div>
  );
}
