import * as React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Leading icon node */
  icon?: React.ReactNode;
  /** Field label rendered above */
  label?: React.ReactNode;
  /** Helper or error text below */
  hint?: React.ReactNode;
  /** Error state — red border + ring. @default false */
  invalid?: boolean;
  /** @default "md" */
  size?: "sm" | "md" | "lg";
  /** Style for the outer label wrapper */
  wrapperStyle?: React.CSSProperties;
}

/** Text field with leading icon, label, hint and accent focus ring. */
export function Input(props: InputProps): JSX.Element;
