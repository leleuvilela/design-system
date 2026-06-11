import React from "react";

/**
 * Badge — a small status/label pill. Tones map to semantic colors
 * via subtle tints with a matching foreground.
 */
export function Badge({ children, tone = "neutral", variant = "soft", dot = false, style, ...rest }) {
  const tones = {
    neutral: { color: "var(--ctp-subtext1)", solidBg: "var(--ctp-surface2)", softBg: "var(--surface-raised)" },
    accent:  { color: "var(--ctp-mauve)",    solidBg: "var(--ctp-mauve)",    softBg: "var(--accent-subtle)" },
    success: { color: "var(--ctp-green)",     solidBg: "var(--ctp-green)",    softBg: "var(--success-subtle)" },
    warning: { color: "var(--ctp-yellow)",    solidBg: "var(--ctp-yellow)",   softBg: "var(--warning-subtle)" },
    danger:  { color: "var(--ctp-red)",       solidBg: "var(--ctp-red)",      softBg: "var(--danger-subtle)" },
    info:    { color: "var(--ctp-blue)",      solidBg: "var(--ctp-blue)",     softBg: "var(--info-subtle)" },
  };
  const t = tones[tone] || tones.neutral;
  const solid = variant === "solid";

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        height: 22,
        padding: "0 10px",
        fontFamily: "var(--font-sans)",
        fontSize: "var(--text-xs)",
        fontWeight: "var(--weight-semibold)",
        lineHeight: 1,
        borderRadius: "var(--radius-pill)",
        background: solid ? t.solidBg : t.softBg,
        color: solid ? "var(--text-on-accent)" : t.color,
        border: solid ? "1px solid transparent" : "1px solid color-mix(in oklab, " + "currentColor 22%, transparent)",
        whiteSpace: "nowrap",
        ...style,
      }}
      {...rest}
    >
      {dot ? (
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: solid ? "var(--text-on-accent)" : t.color }} />
      ) : null}
      {children}
    </span>
  );
}
