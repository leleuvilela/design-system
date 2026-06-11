import * as React from "react";

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Image URL; falls back to initials when absent */
  src?: string;
  /** Full name — drives initials and fallback hue */
  name?: string;
  /** Pixel diameter. @default 40 */
  size?: number;
  /** Force a Catppuccin accent for the fallback (e.g. "mauve") */
  tone?: string;
  /** Presence dot */
  status?: "online" | "busy" | "away" | "offline";
}

/** Circular avatar with tonal initials fallback. */
export function Avatar(props: AvatarProps): JSX.Element;
