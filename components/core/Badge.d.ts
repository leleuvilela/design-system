import * as React from "react";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Semantic color. @default "neutral" */
  tone?: "neutral" | "accent" | "success" | "warning" | "danger" | "info";
  /** Tinted pill ("soft") or filled ("solid"). @default "soft" */
  variant?: "soft" | "solid";
  /** Show a leading status dot. @default false */
  dot?: boolean;
  children?: React.ReactNode;
}

/** Small status/label pill. */
export function Badge(props: BadgeProps): JSX.Element;
