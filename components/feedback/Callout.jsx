import React from "react";

/**
 * Callout — an inline banner for tips, warnings and errors. Uses a
 * subtle tint, a colored left rule, and a matching icon slot.
 */
export function Callout({ children, tone = "info", title, icon, style, ...rest }) {
  const tones = {
    info:    { color: "var(--ctp-blue)",   bg: "var(--info-subtle)" },
    success: { color: "var(--ctp-green)",  bg: "var(--success-subtle)" },
    warning: { color: "var(--ctp-yellow)", bg: "var(--warning-subtle)" },
    danger:  { color: "var(--ctp-red)",    bg: "var(--danger-subtle)" },
    accent:  { color: "var(--ctp-mauve)",  bg: "var(--accent-subtle)" },
  };
  const t = tones[tone] || tones.info;

  return (
    <div
      role="note"
      style={{
        display: "flex",
        gap: 12,
        padding: "14px 16px",
        background: t.bg,
        borderRadius: "var(--radius-md)",
        borderLeft: "3px solid " + t.color,
        fontFamily: "var(--font-sans)",
        ...style,
      }}
      {...rest}
    >
      {icon ? <span style={{ color: t.color, fontSize: "1.25em", display: "inline-flex", flexShrink: 0, marginTop: 1 }}>{icon}</span> : null}
      <div style={{ minWidth: 0 }}>
        {title ? (
          <div style={{ fontWeight: "var(--weight-semibold)", fontSize: "var(--text-sm)", color: "var(--text-strong)", marginBottom: children ? 3 : 0 }}>{title}</div>
        ) : null}
        {children ? <div style={{ fontSize: "var(--text-sm)", color: "var(--text-body)", lineHeight: "var(--leading-normal)" }}>{children}</div> : null}
      </div>
    </div>
  );
}
