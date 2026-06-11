import React from "react";

/**
 * Switch — controlled toggle with a mauve "on" track.
 */
export function Switch({ checked = false, onChange, disabled = false, size = "md", label, style, ...rest }) {
  const dims = { sm: { w: 36, h: 20, k: 14 }, md: { w: 44, h: 24, k: 18 } };
  const d = dims[size] || dims.md;
  const pad = (d.h - d.k) / 2;

  const toggle = () => { if (!disabled && onChange) onChange(!checked); };

  const control = (
    <span
      role="switch"
      aria-checked={checked}
      onClick={toggle}
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        width: d.w,
        height: d.h,
        flexShrink: 0,
        borderRadius: "var(--radius-pill)",
        background: checked ? "var(--accent)" : "var(--surface-active)",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        transition: "background var(--dur-base) var(--ease-out)",
        ...style,
      }}
      {...rest}
    >
      <span
        style={{
          position: "absolute",
          top: pad,
          left: pad,
          width: d.k,
          height: d.k,
          borderRadius: "50%",
          background: checked ? "var(--text-on-accent)" : "var(--ctp-text)",
          transform: checked ? "translateX(" + (d.w - d.k - pad * 2) + "px)" : "none",
          transition: "transform var(--dur-base) var(--ease-out)",
          boxShadow: "var(--shadow-xs)",
        }}
      />
    </span>
  );

  if (!label) return control;
  return (
    <label style={{ display: "inline-flex", alignItems: "center", gap: 10, cursor: disabled ? "not-allowed" : "pointer", fontFamily: "var(--font-sans)", fontSize: "var(--text-sm)", color: "var(--text-body)" }}>
      {control}
      {label}
    </label>
  );
}
