import { useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import "./ColorPicker.css";

export interface ColorPickerProps {
  /** 受控颜色（#rrggbb）；传了即受控，不传走内部状态。 */
  value?: string;
  /** 非受控初始颜色，默认 kit 选中色 #6155f5。 */
  defaultValue?: string;
  /** 颜色变化回调，参数为 #rrggbb。 */
  onChange?: (color: string) => void;
  /** 受控不透明度 0–100。 */
  opacity?: number;
  /** 非受控初始不透明度，默认 kit 示例 100。 */
  defaultOpacity?: number;
  /** 不透明度变化回调，参数为 0–100。 */
  onOpacityChange?: (opacity: number) => void;
  /** 初始页签，默认 grid（kit 示例）。 */
  defaultMode?: "grid" | "spectrum" | "sliders";
  /** 标题，默认 kit 的 Colors。 */
  title?: string;
  /** 右上角关闭按钮回调。 */
  onClose?: () => void;
  /** 左上角取色按钮回调。 */
  onEyedropper?: () => void;
  /** 无障碍标签。 */
  "aria-label"?: string;
  /** 附加 className。 */
  className?: string;
  /** 附加内联样式。 */
  style?: CSSProperties;
}

/** kit Color Grid master（360×300，12 列 × 10 行、每格 30）逐格读数。 */
const GRID: string[][] = [
  ["#fefffe", "#ebebeb", "#d6d6d6", "#c2c2c2", "#adadad", "#999999", "#858585", "#707070", "#5c5c5c", "#474747", "#333333", "#000000"],
  ["#00374a", "#011d57", "#11053b", "#2e063d", "#3c071b", "#5c0701", "#5a1c00", "#583300", "#563d00", "#666100", "#4f5504", "#263e0f"],
  ["#004d65", "#012f7b", "#1a0a52", "#450d59", "#551029", "#831100", "#7b2900", "#7a4a00", "#785800", "#8d8602", "#6f760a", "#38571a"],
  ["#016e8f", "#0042a9", "#2c0977", "#61187c", "#791a3d", "#b51a00", "#ad3e00", "#a96800", "#a67b01", "#c4bc00", "#9ba50e", "#4e7a27"],
  ["#008cb4", "#0056d6", "#371a94", "#7a219e", "#99244f", "#e22400", "#da5100", "#d38301", "#d19d01", "#f5ec00", "#c3d117", "#669d34"],
  ["#00a1d8", "#0061fd", "#4d22b2", "#982abc", "#b92d5d", "#ff4015", "#ff6a00", "#ffab01", "#fcc700", "#fefb41", "#d9ec37", "#76bb40"],
  ["#01c7fc", "#3a87fd", "#5e30eb", "#be38f3", "#e63b7a", "#fe6250", "#fe8648", "#feb43f", "#fecb3e", "#fff76b", "#e4ef65", "#96d35f"],
  ["#52d6fc", "#74a7ff", "#864ffd", "#d357fe", "#ee719e", "#ff8c82", "#fea57d", "#fec777", "#fed977", "#fff994", "#eaf28f", "#b1dd8b"],
  ["#93e3fc", "#a7c6ff", "#b18cfe", "#e292fe", "#f4a4c0", "#ffb5af", "#ffc5ab", "#fed9a8", "#fde4a8", "#fffbb9", "#f1f7b7", "#cde8b5"],
  ["#cbf0ff", "#d2e2fe", "#d8c9fe", "#efcafe", "#f9d3e0", "#ffdad8", "#ffe2d6", "#feecd4", "#fef1d5", "#fdfbdd", "#f6fadb", "#deeed4"],
];

/** kit Swatches 两行色点（30 圆）；第二行 #6155f5 为选中，末格为添加按钮。 */
const SWATCH_ROWS: string[][] = [
  ["#34c759", "#ffcc00", "#ff8d28", "#ff383c", "#cb30e0"],
  ["#0088ff", "#6155f5", "#cb30e0", "#ff2d55"],
];

const MODES = [
  { id: "grid", label: "Grid" },
  { id: "spectrum", label: "Spectrum" },
  { id: "sliders", label: "Sliders" },
] as const;

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgbToHex(r: number, g: number, b: number): string {
  const part = (v: number) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, "0");
  return `#${part(r)}${part(g)}${part(b)}`;
}

function hslToHex(h: number, s: number, l: number): string {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  const [r, g, b] =
    h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x]
    : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return rgbToHex((r + m) * 255, (g + m) * 255, (b + m) * 255);
}

/**
 * ColorPicker — iOS 27 Color Pickers 页 iPhone 读数（402 宽）。
 * 玻璃面板内边距左右 16：导航行 35（取色图标、Colors 标题、关闭图标，
 * 17 Medium #1a1a1a），分段 Grid / Spectrum / Sliders 32 高，
 * 色格 354×296（12×10），Opacity 区 95（Semibold 13 标签、
 * 34 高渐变滑杆加 34 圆 scrubber 白边 3、75×34 百分比框 Semibold 17），
 * Swatches 区 95（75×75 当前色、两行 30 色点、添加按钮
 * #787878@0.20 加号 14.7）。宽度自适应。
 */
export function ColorPicker({
  value,
  defaultValue = "#6155f5",
  onChange,
  opacity,
  defaultOpacity = 100,
  onOpacityChange,
  defaultMode = "grid",
  title = "Colors",
  onClose,
  onEyedropper,
  className,
  style,
  ...rest
}: ColorPickerProps) {
  const [internal, setInternal] = useState(defaultValue);
  const color = (value ?? internal).toLowerCase();
  const [internalOpacity, setInternalOpacity] = useState(defaultOpacity);
  const alpha = opacity ?? internalOpacity;
  const [mode, setMode] = useState(defaultMode);

  const commit = (next: string) => {
    if (value === undefined) setInternal(next);
    onChange?.(next);
  };
  const commitOpacity = (next: number) => {
    const clamped = Math.min(100, Math.max(0, Math.round(next)));
    if (opacity === undefined) setInternalOpacity(clamped);
    onOpacityChange?.(clamped);
  };

  const pickSpectrum = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    commit(hslToHex(x * 360, 1, 1 - y));
  };

  const [r, g, b] = hexToRgb(color);

  return (
    <div
      className={["ad-colorpicker", className ?? ""].filter(Boolean).join(" ")}
      style={style}
      role="group"
      aria-label={rest["aria-label"] ?? title}
    >
      <div className="ad-colorpicker__nav">
        <button type="button" className="ad-colorpicker__nav-button" aria-label="Eyedropper" onClick={onEyedropper}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none">
            <path
              d="m14.5 4.5 5 5L11 18H6v-5l8.5-8.5ZM13 6l5 5M4 20.5h7"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <span className="ad-colorpicker__title">{title}</span>
        <button type="button" className="ad-colorpicker__nav-button" aria-label="Close" onClick={onClose}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none">
            <circle cx="12" cy="12" r="9" fill="currentColor" opacity="0.14" />
            <path d="m9 9 6 6m0-6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div className="ad-colorpicker__segmented" role="tablist" aria-label="Color picker mode">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={mode === m.id}
            className={mode === m.id ? "ad-colorpicker__segment--active" : ""}
            onClick={() => setMode(m.id)}
          >
            {m.label}
          </button>
        ))}
      </div>

      {mode === "grid" && (
        <div className="ad-colorpicker__grid" role="listbox" aria-label="Color grid">
          {GRID.flat().map((cell, i) => (
            <button
              key={i}
              type="button"
              role="option"
              aria-selected={cell === color}
              aria-label={cell}
              className={`ad-colorpicker__cell${cell === color ? " ad-colorpicker__cell--selected" : ""}`}
              style={{ background: cell }}
              onClick={() => commit(cell)}
            />
          ))}
        </div>
      )}

      {mode === "spectrum" && (
        <div
          className="ad-colorpicker__spectrum"
          role="slider"
          aria-label="Spectrum"
          aria-valuetext={color}
          tabIndex={0}
          onPointerDown={pickSpectrum}
          onPointerMove={(e) => e.buttons === 1 && pickSpectrum(e)}
        />
      )}

      {mode === "sliders" && (
        <div className="ad-colorpicker__sliders">
          {(
            [
              ["R", r, (v: number) => commit(rgbToHex(v, g, b))],
              ["G", g, (v: number) => commit(rgbToHex(r, v, b))],
              ["B", b, (v: number) => commit(rgbToHex(r, g, v))],
            ] as const
          ).map(([label, v, set]) => (
            <label key={label} className="ad-colorpicker__slider-row">
              <span>{label}</span>
              <input
                type="range"
                min={0}
                max={255}
                value={v}
                aria-label={label}
                onChange={(e) => set(Number(e.target.value))}
              />
              <span className="ad-colorpicker__slider-value">{v}</span>
            </label>
          ))}
        </div>
      )}

      <div className="ad-colorpicker__opacity">
        <span className="ad-colorpicker__opacity-label">Opacity</span>
        <div className="ad-colorpicker__opacity-row">
          <div
            className="ad-colorpicker__opacity-track"
            style={{ "--ad-colorpicker-color": color } as CSSProperties}
          >
            <input
              type="range"
              min={0}
              max={100}
              value={alpha}
              aria-label="Opacity"
              onChange={(e) => commitOpacity(Number(e.target.value))}
            />
            <span
              className="ad-colorpicker__opacity-scrubber"
              style={{ left: `calc(${alpha}% - ${alpha * 0.34}px)`, background: color }}
              aria-hidden="true"
            />
          </div>
          <div className="ad-colorpicker__opacity-field">
            <input
              aria-label="Opacity percent"
              inputMode="numeric"
              value={`${alpha}%`}
              onChange={(e) => {
                const n = parseInt(e.target.value.replace("%", ""), 10);
                if (!Number.isNaN(n)) commitOpacity(n);
              }}
            />
          </div>
        </div>
      </div>

      <div className="ad-colorpicker__swatches">
        <span
          className="ad-colorpicker__current"
          style={{ background: color, opacity: alpha / 100 }}
          aria-hidden="true"
        />
        <div className="ad-colorpicker__swatch-rows">
          {SWATCH_ROWS.map((row, ri) => (
            <div key={ri} className="ad-colorpicker__swatch-row">
              {row.map((swatch, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={swatch}
                  aria-pressed={swatch === color}
                  className={`ad-colorpicker__swatch${swatch === color ? " ad-colorpicker__swatch--selected" : ""}`}
                  style={{ background: swatch }}
                  onClick={() => commit(swatch)}
                />
              ))}
              {ri === 1 && (
                <button
                  type="button"
                  className="ad-colorpicker__swatch ad-colorpicker__swatch--add"
                  aria-label="Add color"
                  onClick={() => commit(color)}
                >
                  <svg viewBox="0 0 15 15" width="15" height="15" aria-hidden="true" fill="none">
                    <path d="M7.5 1v13M1 7.5h13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
