/* Apple Design foundation batch 1, written by Doubao (employee), integrated and audited by Muse. */
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';

export interface AvatarProps {
  /** Image source URL. */
  src?: string;
  /** Alternative text for the image or accessible name for the avatar. */
  alt?: string;
  /** Person or entity name used for initials and accessible naming. */
  name?: string;
  /** Custom fallback content that replaces generated initials. */
  fallback?: ReactNode;
  /** Avatar size. */
  size?: 'sm' | 'md' | 'lg';
  /** Whether the avatar is selected. */
  selected?: boolean;
  /** Disables interaction and dims the avatar. */
  disabled?: boolean;
  /** Shows a spinner in place of the image or initials. */
  loading?: boolean;
  /** Makes the avatar pressable and is called on activation. */
  onPress?: () => void;
  /** Extra class names appended to the root. */
  className?: string;
}

function getInitials(name?: string): string {
  if (!name) return '';
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '';
  if (parts.length === 1) return Array.from(parts[0]).slice(0, 2).join('').toUpperCase();
  const first = Array.from(parts[0])[0] ?? '';
  const last = Array.from(parts[parts.length - 1])[0] ?? '';
  return `${first}${last}`.toUpperCase();
}

export function Avatar({
  src,
  alt,
  name,
  fallback,
  size = 'md',
  selected = false,
  disabled = false,
  loading = false,
  onPress,
  className,
}: AvatarProps) {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    setFailed(false);
  }, [src]);

  const blocked = disabled || loading;
  const showImage = Boolean(src) && !failed && !loading;
  const accessibleName = alt ?? name;
  const fallbackContent = fallback ?? getInitials(name);

  const classes = [
    'ad-avatar',
    `ad-avatar--${size}`,
    onPress && 'ad-avatar--interactive',
    selected && 'ad-avatar--selected',
    disabled && 'ad-avatar--disabled',
    loading && 'ad-avatar--loading',
    className,
  ].filter(Boolean).join(' ');

  const content = (
    <>
      {showImage ? (
        <img
          className="ad-avatar__image"
          src={src}
          alt={alt ?? name ?? ''}
          onError={() => setFailed(true)}
        />
      ) : null}
      {!showImage && !loading ? (
        <span
          className="ad-avatar__fallback"
          aria-hidden={accessibleName ? true : undefined}
        >
          {fallbackContent}
        </span>
      ) : null}
      {loading ? (
        <span className="ad-spinner ad-spinner--sm ad-avatar__spinner" aria-hidden="true" />
      ) : null}
    </>
  );

  if (onPress) {
    return (
      <button
        type="button"
        className={classes}
        disabled={blocked}
        aria-pressed={selected}
        aria-label={accessibleName}
        onClick={() => {
          if (!blocked) onPress();
        }}
      >
        {content}
      </button>
    );
  }

  const needsLabel = !showImage && Boolean(accessibleName);
  return (
    <span
      className={classes}
      role={needsLabel ? 'img' : undefined}
      aria-label={needsLabel ? accessibleName : undefined}
    >
      {content}
    </span>
  );
}

export default Avatar;