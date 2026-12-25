/**
 * EmptyState — iOS 26 content-unavailable view
 * (UIContentUnavailableView). Centered 48pt secondary icon, 20pt
 * semibold title, 15pt secondary message, optional tinted capsule
 * action button.
 */
import type { ReactNode } from "react";
import "./EmptyState.css";

/** Props for {@link EmptyState}. */
export interface EmptyStateProps {
  /** Large symbol above the title, rendered at 48pt in secondary color. */
  icon?: ReactNode;
  /** Headline, 20 semibold. */
  title: ReactNode;
  /** Optional explanation, 15 secondary. */
  message?: ReactNode;
  /** Optional action button title (tinted capsule). */
  actionLabel?: string;
  /** Called when the action button is tapped. */
  onAction?: () => void;
  /** Extra class on the container. */
  className?: string;
}

/** Centered empty-state placeholder; fills its container. */
export function EmptyState({
  icon,
  title,
  message,
  actionLabel,
  onAction,
  className,
}: EmptyStateProps) {
  return (
    <div className={`ad-emptystate${className ? ` ${className}` : ""}`}>
      {icon != null && (
        <div className="ad-emptystate-icon" aria-hidden="true">
          {icon}
        </div>
      )}
      <div className="ad-emptystate-title">{title}</div>
      {message != null && (
        <div className="ad-emptystate-message">{message}</div>
      )}
      {actionLabel != null && (
        <button
          type="button"
          className="ad-emptystate-action"
          onClick={onAction}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
