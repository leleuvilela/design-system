import React from "react";

/**
 * Checkbox — controlled box with a mauve checked fill.
 */
export function Checkbox({ checked = false, onChange, disabled = false, label, style, ...rest }) {
  const toggle = () => { if (!disabled && onChange) onChange(!checked); };
  const box = (
    <span
      role="checkbox"
      aria-checked={checked}
      onClick={toggle}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 20,
        height: 20,
        flexShrink: 0,
        borderRadius: "var(--radius-xs)",
        background: checked ? "var(--accent)" : "var(--surface-raised)",
        border: "1px solid " + (checked ? "var(--accent)" : "var(--border-strong)"),
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        transition: "background var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out)",
        ...style,
      }}
      {...rest}
    >
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" style={{ opacity: checked ? 1 : 0, transition: "opacity var(--dur-fast) var(--ease-out)" }}>
        <path d="M5 12.5l4.5 4.5L19 7" stroke="var(--text-on-accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );

  if (!label) return box;
  return (
    <label style={{ display: "inline-flex", alignItems: "center", gap: 10, cursor: disabled ? "not-allowed" : "pointer", fontFamily: "var(--font-sans)", fontSize: "var(--text-sm)", color: "var(--text-body)" }}>
      {box}
      {label}
    </label>
  );
}
