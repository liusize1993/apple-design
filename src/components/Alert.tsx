/**
 * Alert — iOS 26 alert (UIAlertController .alert), Liquid Glass regular.
 * Centered 270pt card, radius 26, hairline-separated actions:
 * two actions sit side by side, any other count stacks vertically.
 */
import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import "./Alert.css";

/** Semantic role of an alert action. */
export type AlertActionRole = "default" | "cancel" | "destructive";

/** One button in an {@link Alert}. */
export interface AlertAction {
  /** Button title. */
  label: string;
  /** `destructive` renders red; `cancel` renders semibold. Default `default`. */
  role?: AlertActionRole;
  /** Preferred action: semibold, like `preferredAction` in UIKit. */
  preferred?: boolean;
  /** Called on tap, before the alert closes. */
  onClick?: () => void;
}

/** Props for {@link Alert}. */
export interface AlertProps {
  /** Whether the alert is presented. */
  open: boolean;
  /** Headline, 17 semibold, centered. */
  title: ReactNode;
  /** Optional body text, 13, secondary, centered. */
  message?: ReactNode;
  /** Buttons. Exactly two render side by side; otherwise stacked. */
  actions: AlertAction[];
  /** Called when the alert should dismiss (action tap, Esc, scrim). */
  onClose: () => void;
  /**
   * Whether tapping the dimmed scrim dismisses. iOS alerts do not, so the
   * default is `false`; Esc always dismisses.
   */
  dismissOnScrim?: boolean;
  /** Extra class on the card. */
  className?: string;
}

/** Modal alert presented in a portal on `document.body`. */
export function Alert({
  open,
  title,
  message,
  actions,
  onClose,
  dismissOnScrim = false,
  className,
}: AlertProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const sideBySide = actions.length === 2;

  return createPortal(
    <div
      className="ad-alert-scrim"
      onClick={dismissOnScrim ? onClose : undefined}
    >
      <div
        className={`ad-alert ad-glass${className ? ` ${className}` : ""}`}
        role="alertdialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="ad-alert-text">
          <div className="ad-alert-title">{title}</div>
          {message != null && <div className="ad-alert-message">{message}</div>}
        </div>
        <div
          className={`ad-alert-actions${sideBySide ? " ad-alert-actions-row" : ""}`}
        >
          {actions.map((action, i) => (
            <button
              key={i}
              type="button"
              className={[
                "ad-alert-button",
                action.role === "destructive" ? "ad-alert-button-destructive" : "",
                action.preferred || action.role === "cancel"
                  ? "ad-alert-button-emphasis"
                  : "",
              ]
                .filter(Boolean)
                .join(" ")}
              onClick={() => {
                action.onClick?.();
                onClose();
              }}
            >
              {action.label}
            </button>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  );
}
