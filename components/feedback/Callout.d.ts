import * as React from "react";

export interface CalloutProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Semantic tone. @default "info" */
  tone?: "info" | "success" | "warning" | "danger" | "accent";
  /** Bold title line */
  title?: React.ReactNode;
  /** Leading icon node */
  icon?: React.ReactNode;
  children?: React.ReactNode;
}

/** Inline banner for tips, warnings and errors. */
export function Callout(props: CalloutProps): JSX.Element;
