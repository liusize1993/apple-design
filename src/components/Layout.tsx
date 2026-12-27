/**
 * Layout — outermost page wrapper, from the iOS 27 kit's Layout
 * Guides page. Wrap a whole page in it and the distances come
 * with it: 16px side margins (the grouped-content inset measured
 * on the 402 frame), 20px top / 32px bottom padding, each plus
 * the matching safe-area inset, and a responsive max width
 * (readable width 672 by default) centered on larger screens.
 * It is also a size container, so components inside adapt to the
 * page width. A grouped List placed directly inside does not add
 * its own 16px section margin on top of the page margin.
 */
import type { CSSProperties, ReactNode } from "react";
import "./Layout.css";

/** Props for {@link Layout}. */
export interface LayoutProps {
  /** Page content. */
  children?: ReactNode;
  /**
   * Maximum content width on large screens. Numbers are px.
   * Defaults to the readable width token (672px); pass `"none"`
   * for a full-bleed page.
   */
  maxWidth?: number | string;
  /**
   * Fill the viewport height (`100dvh`, default). Turn off when
   * embedding a Layout inside another surface, e.g. a preview.
   */
  fullHeight?: boolean;
  /** Extra class name merged onto the root element. */
  className?: string;
  /** Inline style merged onto the root element. */
  style?: CSSProperties;
}

/**
 * Outermost page wrapper: safe-area insets, 16px side margins,
 * top/bottom padding, responsive centered max width.
 *
 * @example
 * ```tsx
 * <Layout>
 *   <NavigationBar title="设置" size="large" />
 *   <List>…</List>
 * </Layout>
 * ```
 */
export function Layout({
  children,
  maxWidth,
  fullHeight = true,
  className,
  style,
}: LayoutProps) {
  const classes = [
    "ad-layout",
    fullHeight ? "ad-layout--full-height" : null,
    className,
  ]
    .filter(Boolean)
    .join(" ");
  const mergedStyle: CSSProperties = {
    ...(maxWidth != null
      ? {
          maxWidth:
            typeof maxWidth === "number" ? `${maxWidth}px` : maxWidth,
        }
      : null),
    ...style,
  };
  return (
    <div className={classes} style={mergedStyle}>
      {children}
    </div>
  );
}
