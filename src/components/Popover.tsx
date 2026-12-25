/**
 * Popover — iOS 26 popover (UIPopoverPresentationController).
 * Liquid Glass card, radius 20, with a small arrow pointing at the
 * anchor. Anchor it with a `trigger` element (self-managed open state)
 * or control it with `open` + `anchorRect`. Flips above the anchor when
 * there is not enough room below.
 */
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import "./Popover.css";

/** Viewport rect the popover anchors to (e.g. from `getBoundingClientRect`). */
export interface PopoverAnchorRect {
  top: number;
  left: number;
  bottom: number;
  right: number;
  width: number;
  height: number;
}

/** Props for {@link Popover}. */
export interface PopoverProps {
  /** Popover content. */
  children?: ReactNode;
  /**
   * Trigger element; tapping it toggles the popover anchored to it.
   * When given, the popover manages its own open state unless `open` is set.
   */
  trigger?: ReactNode;
  /** Controlled open state. Omit to let `trigger` manage it. */
  open?: boolean;
  /** Called when the popover should close (Esc, outside tap). */
  onClose?: () => void;
  /** Anchor rect for controlled use without a trigger. */
  anchorRect?: PopoverAnchorRect;
  /** Card width. Default 320. */
  width?: number;
  /** Whether tapping outside dismisses. Default `true`. */
  dismissOnScrim?: boolean;
  /** Extra class on the card. */
  className?: string;
}

interface Placement {
  top: number;
  left: number;
  /** Arrow center offset from the card's left edge. */
  arrowLeft: number;
  above: boolean;
}

/** Anchored popover presented in a portal on `document.body`. */
export function Popover({
  children,
  trigger,
  open: openProp,
  onClose,
  anchorRect,
  width = 320,
  dismissOnScrim = true,
  className,
}: PopoverProps) {
  const [openState, setOpenState] = useState(false);
  const open = openProp ?? openState;
  const triggerRef = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [placement, setPlacement] = useState<Placement | null>(null);

  const close = useCallback(() => {
    setOpenState(false);
    onClose?.();
  }, [onClose]);

  const measure = useCallback(() => {
    const rect =
      anchorRect ?? triggerRef.current?.getBoundingClientRect() ?? null;
    if (!rect) return;
    const cardHeight = cardRef.current?.offsetHeight ?? 200;
    const above =
      rect.bottom + 14 + cardHeight > window.innerHeight &&
      rect.top > cardHeight + 14;
    const anchorCenter = rect.left + rect.width / 2;
    const left = Math.max(
      8,
      Math.min(anchorCenter - width / 2, window.innerWidth - width - 8),
    );
    setPlacement({
      top: above ? rect.top - 14 - cardHeight : rect.bottom + 14,
      left,
      arrowLeft: Math.max(24, Math.min(anchorCenter - left, width - 24)),
      above,
    });
  }, [anchorRect, width]);

  useEffect(() => {
    if (!open) return;
    measure();
    // Re-measure once the card has real height (first paint estimate).
    const raf = requestAnimationFrame(measure);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
    };
  }, [open, measure, close]);

  return (
    <>
      {trigger != null && (
        <span
          ref={triggerRef}
          className="ad-popover-trigger"
          onClick={() => (open ? close() : setOpenState(true))}
        >
          {trigger}
        </span>
      )}
      {open &&
        placement &&
        createPortal(
          <div
            className="ad-popover-scrim"
            onClick={dismissOnScrim ? close : undefined}
          >
            <div
              ref={cardRef}
              className={`ad-popover ad-glass${placement.above ? " ad-popover-above" : ""}${className ? ` ${className}` : ""}`}
              role="dialog"
              style={{ top: placement.top, left: placement.left, width }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="ad-popover-arrow"
                style={{ left: placement.arrowLeft }}
                aria-hidden="true"
              />
              <div className="ad-popover-content">{children}</div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
