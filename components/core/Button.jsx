import React from "react";

/**
 * Button — the primary action primitive.
 * Variants map to Catppuccin intent: solid mauve (primary), tonal
 * surface (secondary), text-only (ghost), and red (danger).
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  iconLeft,
  iconRight,
  fullWidth = false,
  disabled = false,
  style,
  ...rest
}) {
  const sizes = {
    sm: { padding: "0 12px", height: 32, fontSize: "var(--text-sm)", gap: 6, radius: "var(--radius-sm)" },
    md: { padding: "0 16px", height: 40, fontSize: "var(--text-sm)", gap: 8, radius: "var(--radius-md)" },
    lg: { padding: "0 22px", height: 48, fontSize: "var(--text-base)", gap: 10, radius: "var(--radius-md)" },
  };
  const variants = {
    primary: {
      background: "var(--accent)",
      color: "var(--text-on-accent)",
      border: "1px solid transparent",
    },
    secondary: {
      background: "var(--surface-raised)",
      color: "var(--text-strong)",
      border: "1px solid var(--border-default)",
    },
    ghost: {
      background: "transparent",
      color: "var(--text-body)",
      border: "1px solid transparent",
    },
    danger: {
      background: "var(--color-danger)",
      color: "var(--text-on-accent)",
      border: "1px solid transparent",
    },
  };
  const s = sizes[size] || sizes.md;
  const v = variants[variant] || variants.primary;

  const [hover, setHover] = React.useState(false);
  const [active, setActive] = React.useState(false);

  const hoverBg = {
    primary: "var(--accent-hover)",
    secondary: "var(--surface-hover)",
    ghost: "var(--surface-raised)",
    danger: "var(--ctp-maroon)",
  }[variant];

  return (
    <button
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setActive(false); }}
      onMouseDown={() => setActive(true)}
      onMouseUp={() => setActive(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: s.gap,
        height: s.height,
        padding: s.padding,
        width: fullWidth ? "100%" : "auto",
        fontFamily: "var(--font-sans)",
        fontSize: s.fontSize,
        fontWeight: "var(--weight-semibold)",
        lineHeight: 1,
        borderRadius: s.radius,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.45 : 1,
        transition: "background var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out)",
        transform: active && !disabled ? "translateY(1px)" : "none",
        whiteSpace: "nowrap",
        ...v,
        background: !disabled && hover ? hoverBg : v.background,
        ...style,
      }}
      {...rest}
    >
      {iconLeft ? <span style={{ display: "inline-flex", fontSize: "1.15em" }}>{iconLeft}</span> : null}
      {children}
      {iconRight ? <span style={{ display: "inline-flex", fontSize: "1.15em" }}>{iconRight}</span> : null}
    </button>
  );
}
