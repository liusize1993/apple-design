/**
 * Notification — iOS 26 banner notification. Liquid Glass capsule
 * (radius 24) sliding in from the top: 38pt app icon, 15pt semibold
 * title with the time trailing, 15pt message below. Auto-dismisses,
 * and can be flicked up to dismiss, like the system banner.
 */
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import "./Notification.css";

/** Props for {@link Notification}. */
export interface NotificationProps {
  /** Whether the banner is shown. */
  open: boolean;
  /** App / sender name, 15 semibold. */
  title: ReactNode;
  /** Body text, 15, up to two lines. */
  message?: ReactNode;
  /** App icon content, centered in the 38pt rounded square. */
  icon?: ReactNode;
  /** Background of the icon square. Default `--ad-gray5`. */
  iconBackground?: string;
  /** Time label at the top right, 13 secondary (e.g. "now"). */
  time?: string;
  /**
   * Auto-dismiss after this many milliseconds; `0` keeps it up.
   * Default 5000.
   */
  autoDismiss?: number;
  /** Called when the banner should dismiss (timeout, flick up, tap). */
  onClose?: () => void;
  /** Called on tap, before the banner dismisses. */
  onClick?: () => void;
  /** Extra class on the banner. */
  className?: string;
}

/** Top banner presented in a portal on `document.body`. */
export function Notification({
  open,
  title,
  message,
  icon,
  iconBackground,
  time,
  autoDismiss = 5000,
  onClose,
  onClick,
  className,
}: NotificationProps) {
  /** Upward drag offset while flicking the banner away. */
  const [dragY, setDragY] = useState(0);
  const drag = useRef<{ startY: number; moved: boolean } | null>(null);

  useEffect(() => {
    if (!open) return;
    setDragY(0);
    if (autoDismiss <= 0) return;
    const timer = setTimeout(() => onClose?.(), autoDismiss);
    return () => clearTimeout(timer);
  }, [open, autoDismiss, onClose]);

  if (!open) return null;

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    drag.current = { startY: e.clientY, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const dy = e.clientY - drag.current.startY;
    if (Math.abs(dy) > 4) drag.current.moved = true;
    setDragY(Math.min(0, dy));
  };

  const onPointerUp = () => {
    const wasDrag = drag.current?.moved ?? false;
    drag.current = null;
    if (dragY < -36) {
      onClose?.();
      return;
    }
    setDragY(0);
    if (!wasDrag) {
      onClick?.();
      onClose?.();
    }
  };

  return createPortal(
    <div
      className={`ad-notification ad-glass${className ? ` ${className}` : ""}`}
      role="alert"
      style={{
        transform: dragY ? `translateY(${dragY}px)` : undefined,
        transition: drag.current
          ? "none"
          : "transform 0.3s cubic-bezier(0.32, 0.72, 0.35, 1)",
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={() => {
        drag.current = null;
        setDragY(0);
      }}
    >
      {icon != null && (
        <div
          className="ad-notification-icon"
          style={iconBackground ? { background: iconBackground } : undefined}
        >
          {icon}
        </div>
      )}
      <div className="ad-notification-text">
        <div className="ad-notification-head">
          <div className="ad-notification-title">{title}</div>
          {time != null && <div className="ad-notification-time">{time}</div>}
        </div>
        {message != null && (
          <div className="ad-notification-message">{message}</div>
        )}
      </div>
    </div>,
    document.body,
  );
}
