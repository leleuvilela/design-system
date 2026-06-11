import * as React from "react";

export interface SwitchProps {
  /** Controlled on/off state. @default false */
  checked?: boolean;
  /** Called with the next boolean value */
  onChange?: (next: boolean) => void;
  /** @default false */
  disabled?: boolean;
  /** @default "md" */
  size?: "sm" | "md";
  /** Optional inline label to the right */
  label?: React.ReactNode;
  style?: React.CSSProperties;
}

/** Controlled toggle switch with a mauve "on" track. */
export function Switch(props: SwitchProps): JSX.Element;
