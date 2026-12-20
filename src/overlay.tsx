import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { useForm } from "./shell";
import type { CloseReason, Size } from "./types";

function useEscape(open: boolean, onClose?: (reason: CloseReason) => void) {
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose?.("escape"); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onClose]);
}

export interface DrawerProps {
  /** Whether the drawer is open. Required, controlled by the page. */
  open: boolean;
  /** Fires with the close reason: mask, escape, button or swipe. */
  onClose: (reason: CloseReason) => void;
  /** Title shown in the drawer header. */
  title?: ReactNode;
  /** Width or height step. Default md. */
  size?: Size;
  /** Placement. Default auto: bottom sheet on compact, right panel on regular. */
  placement?: "auto" | "bottom" | "left" | "right";
  /** Footer slot pinned under the content. */
  footer?: ReactNode;
  /** Drawer content. Same code on phone and desktop. */
  children: ReactNode;
}

/**
 * Drawer. Compact form is a bottom sheet with handle and swipe-down close;
 * regular form is a side panel with mask, Esc and close button.
 */
export function Drawer({ open, onClose, title, size = "md", placement = "auto", footer, children }: DrawerProps) {
  const form = useForm();
  const startY = useRef<number | null>(null);
  useEscape(open, onClose);
  if (!open) return null;
  const resolved = placement === "auto" ? (form === "compact" ? "bottom" : "right") : placement;
  return createPortal(
    <div className="ad-overlay" data-placement={resolved}>
      <button type="button" className="ad-mask" aria-label="关闭" onClick={() => onClose("mask")} />
      <section className="ad-drawer" data-size={size} role="dialog" aria-modal="true">
        {resolved === "bottom" ? (
          <div
            className="ad-sheet-handle"
            onPointerDown={(e) => { startY.current = e.clientY; }}
            onPointerUp={(e) => {
              if (startY.current !== null && e.clientY - startY.current > 72) onClose("swipe");
              startY.current = null;
            }}
          />
        ) : null}
        <header className="ad-drawer-header">
          <div className="ad-drawer-title">{title}</div>
          <button type="button" className="ad-icon-button" aria-label="关闭" onClick={() => onClose("button")}>✕</button>
        </header>
        <div className="ad-drawer-body">{children}</div>
        {footer ? <footer className="ad-drawer-footer">{footer}</footer> : null}
      </section>
    </div>,
    document.body,
  );
}

export interface DialogProps {
  /** Whether the dialog is open. Required, controlled by the page. */
  open: boolean;
  /** Fires with the close reason. */
  onClose: (reason: CloseReason) => void;
  /** Title text. */
  title?: ReactNode;
  /** Body content. */
  children?: ReactNode;
  /** Confirm button label. Omit to hide the confirm action. */
  confirmLabel?: string;
  /** Cancel button label. Default 取消. */
  cancelLabel?: string;
  /** Confirm uses destructive styling when true. */
  destructive?: boolean;
  /** Fires when confirm is pressed. The page closes the dialog. */
  onConfirm?: () => void;
}

/** Dialog. Centered modal on regular form, bottom sheet on compact form. */
export function Dialog({
  open, onClose, title, children, confirmLabel, cancelLabel = "取消", destructive, onConfirm,
}: DialogProps) {
  useEscape(open, onClose);
  if (!open) return null;
  return createPortal(
    <div className="ad-overlay ad-overlay-center">
      <button type="button" className="ad-mask" aria-label="关闭" onClick={() => onClose("mask")} />
      <section className="ad-dialog" role="alertdialog" aria-modal="true">
        {title ? <h2 className="ad-dialog-title">{title}</h2> : null}
        <div className="ad-dialog-body">{children}</div>
        <div className="ad-dialog-actions">
          <button type="button" className="ad-dialog-button" onClick={() => onClose("button")}>{cancelLabel}</button>
          {confirmLabel ? (
            <button
              type="button"
              className="ad-dialog-button"
              data-destructive={destructive || undefined}
              data-primary={!destructive || undefined}
              onClick={onConfirm}
            >
              {confirmLabel}
            </button>
          ) : null}
        </div>
      </section>
    </div>,
    document.body,
  );
}
