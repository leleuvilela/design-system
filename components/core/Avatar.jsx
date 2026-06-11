import React from "react";

/**
 * Avatar — circular user image with a tonal fallback to initials.
 * Falls through accent hues based on the name for variety.
 */
export function Avatar({ src, name = "", size = 40, tone, status, style, ...rest }) {
  const hues = ["mauve", "blue", "green", "peach", "teal", "pink", "sapphire", "yellow"];
  const pick = tone || hues[(name.charCodeAt(0) || 0) % hues.length];
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const statusColors = { online: "var(--ctp-green)", busy: "var(--ctp-red)", away: "var(--ctp-yellow)", offline: "var(--ctp-overlay0)" };

  return (
    <span style={{ position: "relative", display: "inline-flex", flexShrink: 0, ...style }} {...rest}>
      <span
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          fontFamily: "var(--font-display)",
          fontWeight: "var(--weight-semibold)",
          fontSize: size * 0.38,
          letterSpacing: "-0.02em",
          background: "color-mix(in oklab, var(--ctp-" + pick + ") 26%, var(--surface-raised))",
          color: "var(--ctp-" + pick + ")",
          border: "1px solid color-mix(in oklab, var(--ctp-" + pick + ") 30%, transparent)",
        }}
      >
        {src ? (
          <img src={src} alt={name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          initials || "?"
        )}
      </span>
      {status ? (
        <span
          style={{
            position: "absolute",
            right: 0,
            bottom: 0,
            width: Math.max(8, size * 0.28),
            height: Math.max(8, size * 0.28),
            borderRadius: "50%",
            background: statusColors[status] || statusColors.offline,
            border: "2px solid var(--surface-card)",
          }}
        />
      ) : null}
    </span>
  );
}
