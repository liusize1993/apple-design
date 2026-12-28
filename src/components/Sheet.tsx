/**
 * Sheet — iOS 27 sheet (UISheetPresentationController).
 * Large detent: full width, 38pt top corners, 62pt top strip, white.
 * Medium detent: inset 8pt, radius 34 all corners, Liquid Glass.
 * Inspector detent: inset 8pt, radius 34, 460 high, white 70% glass.
 * Grabber 60x4 at y=5; the 70pt top toolbar carries 44x44 leading
 * and trailing circle actions at x=16. Dragging snaps between
 * detents; dragging down past the smallest detent dismisses.
 */
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import "./Sheet.css";

/** Resting height of a {@link Sheet}. */
export type SheetDetent = "inspector" | "medium" | "large";

/** Props for {@link Sheet}. */
export interface SheetProps {
  /** Whether the sheet is presented. */
  open: boolean;
  /** Called when the sheet should dismiss (Esc, scrim, drag down). */
  onClose: () => void;
  /** Allowed resting heights. Default `["large"]`. */
  detents?: SheetDetent[];
  /** Detent shown first; must be in `detents`. Default: the largest. */
  initialDetent?: SheetDetent;
  /** Optional centered title, 17 semibold, in the grabber bar. */
  title?: ReactNode;
  /**
   * Leading 44x44 toolbar action at x=16, y=16 (kit Top - Sheet).
   * Use a `.ad-sheet-action` button, e.g. the gray close circle.
   */
  leadingAction?: ReactNode;
  /**
   * Trailing 44x44 toolbar action at the right inset 16, y=16.
   * Use a `.ad-sheet-action` button; add `.ad-sheet-action--primary`
   * for the blue confirm circle.
   */
  trailingAction?: ReactNode;
  /** Sheet content; scrolls when it exceeds the detent height. */
  children?: ReactNode;
  /**
   * Pinned action area below the scrolling content, always visible
   * above the safe area. Put primary actions here, not in `children`.
   */
  footer?: ReactNode;
  /** Whether tapping the dimmed scrim dismisses. Default `true`. */
  dismissOnScrim?: boolean;
  /** Show the grabber pill. Default `true`. */
  showGrabber?: boolean;
  /**
   * Show the default gray close circle at the leading toolbar
   * slot when no `leadingAction` is passed. Default `true`;
   * tapping it calls `onClose`.
   */
  showCloseButton?: boolean;
  /** Extra class on the sheet card. */
  className?: string;
  /**
   * Portal target. Default `document.body`. Pass an element to present
   * inside it (e.g. a phone frame): the scrim fills that element
   * instead of the viewport. The element should be positioned.
   */
  container?: HTMLElement | null;
  /**
   * `auto` (default): bottom sheet, centered dialog at >=768px.
   * `sheet`: always the iOS bottom sheet — full container width,
   * top radius only — at any viewport width. Use inside phone frames
   * and iOS surfaces shown on desktop.
   */
  presentation?: "auto" | "sheet";
}

/** Height in px for a detent at the current viewport size. */
function detentHeight(detent: SheetDetent): number {
  // Visible height, not dvh: embedded webviews can report a taller
  // viewport than what is on screen, clipping the sheet bottom.
  const vh = Math.min(
    window.innerHeight,
    document.documentElement.clientHeight || window.innerHeight,
    window.visualViewport?.height ?? window.innerHeight,
  );
  // Kit: inspector 460, medium 451/874, large leaves a 62pt top strip.
  return detent === "inspector" ? 460 : detent === "medium" ? vh * 0.516 : vh - 62;
}

/** Bottom sheet presented in a portal on `document.body`. */
export function Sheet({
  open,
  onClose,
  detents = ["large"],
  initialDetent,
  title,
  leadingAction,
  trailingAction,
  children,
  footer,
  dismissOnScrim = true,
  showGrabber = true,
  showCloseButton = true,
  className,
  container,
  presentation = "auto",
}: SheetProps) {
  const order: SheetDetent[] = ["inspector", "medium", "large"];
  const sorted = [...detents].sort(
    (a, b) => order.indexOf(a) - order.indexOf(b),
  );
  const start: SheetDetent =
    initialDetent && sorted.includes(initialDetent)
      ? initialDetent
      : sorted[sorted.length - 1];

  const [detent, setDetent] = useState<SheetDetent>(start);
  /** Live height while dragging; null when resting on a detent. */
  const [dragHeight, setDragHeight] = useState<number | null>(null);
  /** Content scrolled away from the top: toolbar hairline shows. */
  const [scrolled, setScrolled] = useState(false);
  /** More content below the fold: footer hairline shows. */
  const [moreBelow, setMoreBelow] = useState(false);
  const drag = useRef<{ startY: number; startHeight: number } | null>(null);

  // Reset to the initial detent each time the sheet is presented.
  useEffect(() => {
    if (open) {
      setDetent(start);
      setDragHeight(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const onGrabberDown = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      drag.current = {
        startY: e.clientY,
        startHeight: detentHeight(detent),
      };
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    [detent],
  );

  const onGrabberMove = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const dy = e.clientY - drag.current.startY;
    const max = detentHeight("large");
    setDragHeight(
      Math.min(max, Math.max(0, drag.current.startHeight - dy)),
    );
  }, []);

  const onGrabberUp = useCallback(() => {
    if (!drag.current || dragHeight == null) {
      drag.current = null;
      return;
    }
    drag.current = null;
    const smallest = detentHeight(sorted[0]);
    // Dragged well below the smallest detent: dismiss.
    if (dragHeight < smallest - 110) {
      setDragHeight(null);
      onClose();
      return;
    }
    // Otherwise snap to the nearest detent.
    const nearest = sorted.reduce((best, d) =>
      Math.abs(detentHeight(d) - dragHeight) <
      Math.abs(detentHeight(best) - dragHeight)
        ? d
        : best,
    );
    setDetent(nearest);
    setDragHeight(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dragHeight, onClose, sorted.join(",")]);

  if (!open) return null;

  // Percent of the fixed scrim = percent of the visible area.
  const height =
    dragHeight != null
      ? `${dragHeight}px`
      : detent === "inspector"
        ? "460px"
        : detent === "medium"
          ? "51.6%"
          : "calc(100% - 62px)";

  return createPortal(
    <div
      className={`ad-sheet-scrim${container ? " ad-sheet-scrim--contained" : ""}${presentation === "sheet" ? " ad-sheet-scrim--sheet" : ""}`}
      onClick={dismissOnScrim ? onClose : undefined}
    >
      <div
        className={`ad-sheet${detent === "medium" ? " ad-sheet--medium" : ""}${detent === "inspector" ? " ad-sheet--inspector" : ""}${footer != null ? " ad-sheet--has-footer" : ""}${scrolled ? " ad-sheet--scrolled" : ""}${moreBelow ? " ad-sheet--more-below" : ""}${className ? ` ${className}` : ""}`}
        role="dialog"
        aria-modal="true"
        style={{
          height,
          transition:
            dragHeight != null
              ? "none"
              : "height 0.38s cubic-bezier(0.32, 0.72, 0.35, 1)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`ad-sheet-grabber-zone${title != null || leadingAction != null || trailingAction != null || showCloseButton ? " ad-sheet-grabber-zone--toolbar" : ""}`}
          onPointerDown={onGrabberDown}
          onPointerMove={onGrabberMove}
          onPointerUp={onGrabberUp}
          onPointerCancel={onGrabberUp}
        >
          {showGrabber && <div className="ad-sheet-grabber" />}
          {(leadingAction != null || showCloseButton) && (
            <div className="ad-sheet-toolbar-action ad-sheet-toolbar-action--leading">
              {leadingAction ?? (
                <button
                  type="button"
                  className="ad-sheet-action"
                  aria-label="关闭"
                  onClick={onClose}
                >
                  <svg viewBox="0 0 23 22" aria-hidden="true">
                    <path
                      d="M6.5 5.5l10 11m0-11l-10 11"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                </button>
              )}
            </div>
          )}
          {title != null && <div className="ad-sheet-title">{title}</div>}
          {trailingAction != null && (
            <div className="ad-sheet-toolbar-action ad-sheet-toolbar-action--trailing">
              {trailingAction}
            </div>
          )}
        </div>
        <div
          className="ad-sheet-content"
          onScroll={(e) => {
            const el = e.currentTarget;
            setScrolled(el.scrollTop > 0);
            setMoreBelow(el.scrollTop + el.clientHeight < el.scrollHeight - 1);
          }}
        >
          {children}
        </div>
        {footer != null && <div className="ad-sheet-footer">{footer}</div>}
      </div>
    </div>,
    container ?? document.body,
  );
}
