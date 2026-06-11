import * as React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Catppuccin accent name for a top edge (e.g. "mauve", "green") */
  accent?: string;
  /** Add hover lift + shadow. @default false */
  interactive?: boolean;
  /** Inner padding in px. @default 20 */
  padding?: number;
  children?: React.ReactNode;
}

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  action?: React.ReactNode;
}

/**
 * The base raised surface used across the system.
 * @startingPoint section="Core" subtitle="Raised surface with optional accent edge" viewport="700x220"
 */
export function Card(props: CardProps): JSX.Element;
export function CardHeader(props: CardHeaderProps): JSX.Element;
