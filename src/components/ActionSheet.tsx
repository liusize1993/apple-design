/**
 * ActionSheet — iOS 26 action sheet (UIAlertController .actionSheet).
 * Floating Liquid Glass cards inset 8pt from the screen edges: one card
 * with title/message and 57pt action rows, and a separate semibold
 * Cancel card below it.
 */
import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import "./ActionSheet.css";

/** Semantic role of an action-sheet action. */
export type ActionSheetActionRole = "default" | "cancel" | "destructive";

/** One row in an {@link ActionSheet}. */
export interface ActionSheetAction {
  /** Row title. */
  label: string;
  /**
   * `cancel` is pulled out into its own card below (first one wins);
   * `destructive` renders red. Default `default`.
   */
  role?: ActionSheetActionRole;
  /** Preferred action: semibold. */
  preferred?: boolean;
  /** Called on tap, before the sheet closes. */
  onClick?: () => void;
}

/** Props for {@link ActionSheet}. */
export interface ActionSheetProps {
  /** Whether the action sheet is presented. */
  open: boolean;
  /** Optional header title, 13 semibold secondary, centered. */
  title?: ReactNode;
  /** Optional header message, 13 secondary, centered. */
  message?: ReactNode;
  /** Rows; the `cancel`-role action renders in the separate card below. */
  actions: ActionSheetAction[];
  /** Called when the sheet should dismiss (action tap, Esc, scrim). */
  onClose: () => void;
  /** Whether tapping the dimmed scrim dismisses. Default `true`. */
  dismissOnScrim?: boolean;
  /** Extra class on the container. */
  className?: string;
}

/** Bottom action sheet presented in a portal on `document.body`. */
export function ActionSheet({
  open,
  title,
  message,
  actions,
  onClose,
  dismissOnScrim = true,
  className,
}: ActionSheetProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const cancel = actions.find((a) => a.role === "cancel");
  const rows = actions.filter((a) => a !== cancel);

  const tap = (action: ActionSheetAction) => () => {
    action.onClick?.();
    onClose();
  };

  return createPortal(
    <div
      className="ad-actionsheet-scrim"
      onClick={dismissOnScrim ? onClose : undefined}
    >
      <div
        className={`ad-actionsheet${className ? ` ${className}` : ""}`}
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="ad-actionsheet-card ad-glass">
          {(title != null || message != null) && (
            <div className="ad-actionsheet-header">
              {title != null && (
                <div className="ad-actionsheet-title">{title}</div>
              )}
              {message != null && (
                <div className="ad-actionsheet-message">{message}</div>
              )}
            </div>
          )}
          {rows.map((action, i) => (
            <button
              key={i}
              type="button"
              className={[
                "ad-actionsheet-row",
                action.role === "destructive"
                  ? "ad-actionsheet-row-destructive"
                  : "",
                action.preferred ? "ad-actionsheet-row-emphasis" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              onClick={tap(action)}
            >
              {action.label}
            </button>
          ))}
        </div>
        {cancel && (
          <button
            type="button"
            className="ad-actionsheet-card ad-actionsheet-cancel ad-glass"
            onClick={tap(cancel)}
          >
            {cancel.label}
          </button>
        )}
      </div>
    </div>,
    document.body,
  );
}
