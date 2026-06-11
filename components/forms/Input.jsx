import React from "react";

/**
 * Input — text field on a raised surface with an optional leading
 * icon and accent focus ring. Mirrors the project's TextInput.Root
 * pattern in a single prop-driven component.
 */
export function Input({ icon, label, hint, invalid = false, size = "md", style, wrapperStyle, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  const heights = { sm: 36, md: 44, lg: 52 };
  const h = heights[size] || heights.md;
  const ringColor = invalid ? "var(--color-danger)" : "var(--accent)";

  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 8, fontFamily: "var(--font-sans)", ...wrapperStyle }}>
      {label ? (
        <span style={{ fontSize: "var(--text-sm)", fontWeight: "var(--weight-semibold)", color: "var(--text-strong)" }}>{label}</span>
      ) : null}
      <span
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          height: h,
          padding: "0 14px",
          background: "var(--surface-raised)",
          borderRadius: "var(--radius-md)",
          border: "1px solid " + (invalid ? "var(--color-danger)" : focus ? "var(--accent)" : "var(--border-default)"),
          boxShadow: focus ? "0 0 0 3px " + (invalid ? "var(--danger-subtle)" : "var(--accent-ring)") : "none",
          transition: "border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)",
        }}
      >
        {icon ? <span style={{ display: "inline-flex", color: focus ? ringColor : "var(--text-faint)", fontSize: "1.2em" }}>{icon}</span> : null}
        <input
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          style={{
            flex: 1,
            minWidth: 0,
            background: "transparent",
            border: "none",
            outline: "none",
            color: "var(--text-strong)",
            fontFamily: "var(--font-sans)",
            fontSize: "var(--text-sm)",
            ...style,
          }}
          {...rest}
        />
      </span>
      {hint ? (
        <span style={{ fontSize: "var(--text-xs)", color: invalid ? "var(--color-danger)" : "var(--text-muted)" }}>{hint}</span>
      ) : null}
    </label>
  );
}
