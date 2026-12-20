/* Apple Design foundation batch 1, written by Doubao (employee), integrated and audited by Muse. */
import { useState } from 'react';
import type { ReactNode } from 'react';

export interface ProgressProps {
  /** Controlled progress value on a 0–100 scale. */
  value?: number;
  /** Initial progress value when uncontrolled. */
  defaultValue?: number;
  /** Optional label shown above the track. */
  label?: ReactNode;
  /** Shows the formatted value beside the label. */
  showValue?: boolean;
  /** Custom formatter for the displayed value; the default adds a sign and %. */
  valueFormatter?: (value: number) => string;
  /** Progress bar size. */
  size?: 'sm' | 'md' | 'lg';
  /** Semantic tone applied to the bar and value. */
  tone?: 'neutral' | 'up' | 'down' | 'warning' | 'danger';
  /** Shows an indeterminate animation and marks the bar busy. */
  loading?: boolean;
  /** Accessible label; use when label is not a plain string. */
  ariaLabel?: string;
  /** Extra class names appended to the root. */
  className?: string;
}

function formatSignedPercent(value: number): string {
  const sign = value > 0 ? '+' : value < 0 ? '-' : '';
  return `${sign}${Math.abs(value)}%`;
}

export function Progress({
  value,
  defaultValue = 0,
  label,
  showValue = false,
  valueFormatter,
  size = 'md',
  tone = 'neutral',
  loading = false,
  ariaLabel,
  className,
}: ProgressProps) {
  const [inner] = useState(defaultValue);
  const raw = value ?? inner;
  const numeric = Number.isFinite(raw) ? raw : 0;
  const magnitude = Math.min(100, Math.max(0, Math.abs(numeric)));
  const formatter = valueFormatter ?? formatSignedPercent;
  const displayValue = formatter(numeric);
  const hasLabel = label !== undefined && label !== null;

  const classes = [
    'ad-progress',
    `ad-progress--${size}`,
    loading && 'ad-progress--loading',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div
      className={classes}
      role="progressbar"
      aria-label={ariaLabel ?? (typeof label === 'string' ? label : undefined)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={loading ? undefined : magnitude}
      aria-valuetext={showValue ? displayValue : undefined}
      aria-busy={loading || undefined}
      data-tone={tone}
    >
      {hasLabel || showValue ? (
        <div className="ad-progress__header">
          {hasLabel ? <span className="ad-progress__label">{label}</span> : null}
          {showValue ? <span className="ad-progress__value">{displayValue}</span> : null}
        </div>
      ) : null}
      <div className="ad-progress__track">
        <span
          className="ad-progress__fill"
          style={loading ? undefined : { width: `${magnitude}%` }}
        />
      </div>
    </div>
  );
}

export default Progress;