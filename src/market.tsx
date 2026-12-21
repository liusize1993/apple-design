import type { ReactNode } from "react";
import type { Tone } from "./types";

/* Market and decision shells. Every value arrives through props from the
   page or backend. No formulas, thresholds or rules live in this file. */

function toneOf(value: number): Tone {
  if (value > 0) return "up";
  if (value < 0) return "down";
  return "neutral";
}

export interface PriceTextProps {
  /** Price value. */
  value: number;
  /** Change used only for color. Sign still comes from the value shown. */
  change?: number;
  /** Decimal places. Default 2. */
  precision?: number;
}

/** Tabular price text, red up and green down by change sign. */
export function PriceText({ value, change, precision = 2 }: PriceTextProps) {
  const tone = change === undefined ? "neutral" : toneOf(change);
  return <span className="ad-num" data-tone={tone}>{value.toFixed(precision)}</span>;
}

export interface PercentTextProps {
  /** Percent value, for example 1.42 means +1.42%. */
  value: number;
  /** Decimal places. Default 2. */
  precision?: number;
}

/** Signed percent text. The sign is always shown, color never stands alone. */
export function PercentText({ value, precision = 2 }: PercentTextProps) {
  const sign = value > 0 ? "+" : "";
  return <span className="ad-num" data-tone={toneOf(value)}>{sign}{value.toFixed(precision)}%</span>;
}

export interface AmountTextProps {
  /** Amount in yuan. Display switches to 万 and 亿 units. */
  value: number;
  /** Show an explicit plus sign for positive values. Default false. */
  signed?: boolean;
}

/** Compact amount text with 万 and 亿 units. */
export function AmountText({ value, signed = false }: AmountTextProps) {
  const abs = Math.abs(value);
  let text: string;
  if (abs >= 1e8) text = `${(value / 1e8).toFixed(2)}亿`;
  else if (abs >= 1e4) text = `${(value / 1e4).toFixed(1)}万`;
  else text = value.toFixed(0);
  const sign = signed && value > 0 ? "+" : "";
  return <span className="ad-num" data-tone={signed ? toneOf(value) : "neutral"}>{sign}{text}</span>;
}

export interface SparklineProps {
  /** Series values in order. */
  data: number[];
  /** Width in px. Default 72. */
  width?: number;
  /** Height in px. Default 28. */
  height?: number;
  /** Line tone. Defaults to red when rising, green when falling. */
  tone?: Tone;
}

/** Tiny trend line for list rows. */
export function Sparkline({ data, width = 72, height = 28, tone }: SparklineProps) {
  if (data.length < 2) return <svg width={width} height={height} aria-hidden="true" />;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const points = data
    .map((v, i) => `${(i / (data.length - 1)) * width},${height - 2 - ((v - min) / range) * (height - 4)}`)
    .join(" ");
  const resolved = tone ?? toneOf(data[data.length - 1] - data[0]);
  return (
    <svg className="ad-sparkline" width={width} height={height}
      viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none"
      data-tone={resolved} aria-hidden="true">
      <polyline points={points} fill="none" strokeWidth="1.5" vectorEffect="non-scaling-stroke"
        strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

/** Market state label decided outside the component. */
export type SignalState = "observe" | "open" | "strong" | "danger";

const SIGNAL_LABEL: Record<SignalState, string> = {
  observe: "观察",
  open: "开仓",
  strong: "强开仓",
  danger: "危险",
};

export interface SignalBadgeProps {
  /** State decided by the backend or page. */
  state: SignalState;
  /** Optional extra text after the label. */
  detail?: ReactNode;
}

/** State badge for 观察, 开仓, 强开仓 and 危险. Renders, never decides. */
export function SignalBadge({ state, detail }: SignalBadgeProps) {
  return (
    <span className="ad-signal" data-state={state}>
      {SIGNAL_LABEL[state]}{detail ? <span className="ad-signal-detail">{detail}</span> : null}
    </span>
  );
}

export interface YangGaugeProps {
  /** 阳谱 value 0 to 100, computed outside the component. */
  value: number;
  /** Background state label, for example 红背景. */
  background?: string;
}

/** 阳谱 and 阴谱 gauge. 阴谱 is the complement shown for reading only. */
export function YangGauge({ value, background }: YangGaugeProps) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div className="ad-yang">
      <div className="ad-yang-head">
        <span>阳谱 <strong className="ad-num">{clamped.toFixed(1)}</strong></span>
        {background ? <span className="ad-yang-bg">{background}</span> : null}
        <span>阴谱 <strong className="ad-num">{(100 - clamped).toFixed(1)}</strong></span>
      </div>
      <div className="ad-yang-track" role="img" aria-label={`阳谱 ${clamped.toFixed(1)}`}>
        <div className="ad-yang-fill" style={{ width: `${clamped}%` }} />
      </div>
    </div>
  );
}

export interface FingerMarkProps {
  /** Gold tier 1, 2 or 3, or silver for danger. Decided outside. */
  kind: "gold1" | "gold2" | "gold3" | "silver";
  /** Optional date or note shown beside the mark. */
  detail?: ReactNode;
}

/** 金手指 tier mark and 银手指 danger mark. Silver has no tiers. */
export function FingerMark({ kind, detail }: FingerMarkProps) {
  const label = kind === "silver" ? "银手指 · 危险" : `金手指${kind.slice(4)}级`;
  return (
    <span className="ad-finger" data-kind={kind}>
      <span className="ad-finger-dot" aria-hidden="true" />
      {label}{detail ? <span className="ad-finger-detail">{detail}</span> : null}
    </span>
  );
}

export interface PositionBarProps {
  /** Current position percent 0 to 100. */
  value: number;
  /** Position cap percent shown as a marker. */
  cap?: number;
  /** Label above the bar. Default 总仓. */
  label?: string;
}

/** Position bar with an optional cap marker. */
export function PositionBar({ value, cap, label = "总仓" }: PositionBarProps) {
  const clamped = Math.min(100, Math.max(0, value));
  const over = cap !== undefined && value > cap;
  return (
    <div className="ad-position">
      <div className="ad-position-head">
        <span>{label}</span>
        <strong className="ad-num" data-over={over || undefined}>{clamped.toFixed(0)}%</strong>
        {cap !== undefined ? <span className="ad-position-cap">上限 {cap}%</span> : null}
      </div>
      <div className="ad-position-track">
        <div className="ad-position-fill" data-over={over || undefined} style={{ width: `${clamped}%` }} />
        {cap !== undefined ? <div className="ad-position-marker" style={{ left: `${Math.min(100, cap)}%` }} /> : null}
      </div>
    </div>
  );
}

export interface RiskBannerProps {
  /** Banner text, decided outside the component. */
  children: ReactNode;
  /** Tone. Default warning. */
  tone?: "warning" | "danger";
  /** Optional action slot. */
  actions?: ReactNode;
}

/** Risk or danger window banner. */
export function RiskBanner({ children, tone = "warning", actions }: RiskBannerProps) {
  return (
    <div className="ad-risk" data-tone={tone} role="alert">
      <span className="ad-risk-text">{children}</span>
      {actions ? <span className="ad-risk-actions">{actions}</span> : null}
    </div>
  );
}

export interface ProbabilityCardProps {
  /** Probability percent 0 to 100, computed outside the component. */
  value: number;
  /** Label under the number. Default 未来3日上涨概率. */
  label?: string;
  /** Optional note under the label, such as update time. */
  detail?: ReactNode;
}

/** Extra-large probability number card. */
export function ProbabilityCard({ value, label = "未来3日上涨概率", detail }: ProbabilityCardProps) {
  return (
    <div className="ad-probability">
      <div className="ad-probability-value ad-num">{Math.round(value)}%</div>
      <div className="ad-probability-label">{label}</div>
      {detail ? <div className="ad-probability-detail">{detail}</div> : null}
    </div>
  );
}
