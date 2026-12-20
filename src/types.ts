/** Shared parameter vocabulary. One name for one function, on every form. */

/** Component size. Only these three values exist anywhere in the library. */
export type Size = "sm" | "md" | "lg";

/** Emphasis variant for actions. */
export type Variant = "primary" | "secondary" | "plain" | "destructive";

/** Semantic tone. Up is red and down is green, the A-share convention. */
export type Tone = "neutral" | "up" | "down" | "warning" | "danger";

/** Why an overlay closed. */
export type CloseReason = "mask" | "escape" | "button" | "swipe";

/** Layout form. Auto resolves from container width at runtime. */
export type Form = "auto" | "compact" | "regular";

/** Resolved layout form after auto detection. */
export type ResolvedForm = "compact" | "regular";
