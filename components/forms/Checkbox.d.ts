import * as React from "react";

export interface CheckboxProps {
  /** Controlled checked state. @default false */
  checked?: boolean;
  /** Called with the next boolean value */
  onChange?: (next: boolean) => void;
  /** @default false */
  disabled?: boolean;
  /** Optional inline label to the right */
  label?: React.ReactNode;
  style?: React.CSSProperties;
}

/** Controlled checkbox with a mauve checked fill. */
export function Checkbox(props: CheckboxProps): JSX.Element;
