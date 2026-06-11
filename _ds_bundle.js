/* @ds-bundle: {"format":3,"namespace":"LeleuVilelaDesignSystem_a0cfc7","components":[{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"CardHeader","sourcePath":"components/core/Card.jsx"},{"name":"Callout","sourcePath":"components/feedback/Callout.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"}],"sourceHashes":{"components/core/Avatar.jsx":"7365f1321385","components/core/Badge.jsx":"99b49a8ab5f4","components/core/Button.jsx":"a2711b8e233b","components/core/Card.jsx":"80fa82012ec2","components/feedback/Callout.jsx":"ead230888b74","components/forms/Checkbox.jsx":"890a43ef4098","components/forms/Input.jsx":"8a20478068cf","components/forms/Switch.jsx":"552c772f77df","ui_kits/console/screens.jsx":"722f34bcfcb2"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.LeleuVilelaDesignSystem_a0cfc7 = window.LeleuVilelaDesignSystem_a0cfc7 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Avatar — circular user image with a tonal fallback to initials.
 * Falls through accent hues based on the name for variety.
 */
function Avatar({
  src,
  name = "",
  size = 40,
  tone,
  status,
  style,
  ...rest
}) {
  const hues = ["mauve", "blue", "green", "peach", "teal", "pink", "sapphire", "yellow"];
  const pick = tone || hues[(name.charCodeAt(0) || 0) % hues.length];
  const initials = name.split(" ").map(w => w[0]).filter(Boolean).slice(0, 2).join("").toUpperCase();
  const statusColors = {
    online: "var(--ctp-green)",
    busy: "var(--ctp-red)",
    away: "var(--ctp-yellow)",
    offline: "var(--ctp-overlay0)"
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      position: "relative",
      display: "inline-flex",
      flexShrink: 0,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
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
      border: "1px solid color-mix(in oklab, var(--ctp-" + pick + ") 30%, transparent)"
    }
  }, src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name,
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }
  }) : initials || "?"), status ? /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      right: 0,
      bottom: 0,
      width: Math.max(8, size * 0.28),
      height: Math.max(8, size * 0.28),
      borderRadius: "50%",
      background: statusColors[status] || statusColors.offline,
      border: "2px solid var(--surface-card)"
    }
  }) : null);
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Badge — a small status/label pill. Tones map to semantic colors
 * via subtle tints with a matching foreground.
 */
function Badge({
  children,
  tone = "neutral",
  variant = "soft",
  dot = false,
  style,
  ...rest
}) {
  const tones = {
    neutral: {
      color: "var(--ctp-subtext1)",
      solidBg: "var(--ctp-surface2)",
      softBg: "var(--surface-raised)"
    },
    accent: {
      color: "var(--ctp-mauve)",
      solidBg: "var(--ctp-mauve)",
      softBg: "var(--accent-subtle)"
    },
    success: {
      color: "var(--ctp-green)",
      solidBg: "var(--ctp-green)",
      softBg: "var(--success-subtle)"
    },
    warning: {
      color: "var(--ctp-yellow)",
      solidBg: "var(--ctp-yellow)",
      softBg: "var(--warning-subtle)"
    },
    danger: {
      color: "var(--ctp-red)",
      solidBg: "var(--ctp-red)",
      softBg: "var(--danger-subtle)"
    },
    info: {
      color: "var(--ctp-blue)",
      solidBg: "var(--ctp-blue)",
      softBg: "var(--info-subtle)"
    }
  };
  const t = tones[tone] || tones.neutral;
  const solid = variant === "solid";
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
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
      ...style
    }
  }, rest), dot ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: "50%",
      background: solid ? "var(--text-on-accent)" : t.color
    }
  }) : null, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — the primary action primitive.
 * Variants map to Catppuccin intent: solid mauve (primary), tonal
 * surface (secondary), text-only (ghost), and red (danger).
 */
function Button({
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
    sm: {
      padding: "0 12px",
      height: 32,
      fontSize: "var(--text-sm)",
      gap: 6,
      radius: "var(--radius-sm)"
    },
    md: {
      padding: "0 16px",
      height: 40,
      fontSize: "var(--text-sm)",
      gap: 8,
      radius: "var(--radius-md)"
    },
    lg: {
      padding: "0 22px",
      height: 48,
      fontSize: "var(--text-base)",
      gap: 10,
      radius: "var(--radius-md)"
    }
  };
  const variants = {
    primary: {
      background: "var(--accent)",
      color: "var(--text-on-accent)",
      border: "1px solid transparent"
    },
    secondary: {
      background: "var(--surface-raised)",
      color: "var(--text-strong)",
      border: "1px solid var(--border-default)"
    },
    ghost: {
      background: "transparent",
      color: "var(--text-body)",
      border: "1px solid transparent"
    },
    danger: {
      background: "var(--color-danger)",
      color: "var(--text-on-accent)",
      border: "1px solid transparent"
    }
  };
  const s = sizes[size] || sizes.md;
  const v = variants[variant] || variants.primary;
  const [hover, setHover] = React.useState(false);
  const [active, setActive] = React.useState(false);
  const hoverBg = {
    primary: "var(--accent-hover)",
    secondary: "var(--surface-hover)",
    ghost: "var(--surface-raised)",
    danger: "var(--ctp-maroon)"
  }[variant];
  return /*#__PURE__*/React.createElement("button", _extends({
    disabled: disabled,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setActive(false);
    },
    onMouseDown: () => setActive(true),
    onMouseUp: () => setActive(false),
    style: {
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
      ...style
    }
  }, rest), iconLeft ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      fontSize: "1.15em"
    }
  }, iconLeft) : null, children, iconRight ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      fontSize: "1.15em"
    }
  }, iconRight) : null);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Card — the base raised surface. Optional accent edge and hover lift.
 */
function Card({
  children,
  accent,
  interactive = false,
  padding = 20,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      background: "var(--surface-card)",
      border: "1px solid var(--border-subtle)",
      borderTop: accent ? "2px solid var(--ctp-" + accent + ")" : "1px solid var(--border-subtle)",
      borderRadius: "var(--radius-lg)",
      padding,
      boxShadow: interactive && hover ? "var(--shadow-md)" : "var(--shadow-xs)",
      transform: interactive && hover ? "translateY(-2px)" : "none",
      transition: "box-shadow var(--dur-base) var(--ease-out), transform var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out)",
      cursor: interactive ? "pointer" : "default",
      ...style
    }
  }, rest), children);
}

/** Optional header row for a Card. */
function CardHeader({
  title,
  subtitle,
  action,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "space-between",
      gap: 12,
      marginBottom: 12,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--weight-semibold)",
      fontSize: "var(--text-lg)",
      color: "var(--text-strong)",
      letterSpacing: "var(--tracking-tight)"
    }
  }, title), subtitle ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-sm)",
      color: "var(--text-muted)",
      marginTop: 2
    }
  }, subtitle) : null), action ? /*#__PURE__*/React.createElement("div", {
    style: {
      flexShrink: 0
    }
  }, action) : null);
}
Object.assign(__ds_scope, { Card, CardHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Callout.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Callout — an inline banner for tips, warnings and errors. Uses a
 * subtle tint, a colored left rule, and a matching icon slot.
 */
function Callout({
  children,
  tone = "info",
  title,
  icon,
  style,
  ...rest
}) {
  const tones = {
    info: {
      color: "var(--ctp-blue)",
      bg: "var(--info-subtle)"
    },
    success: {
      color: "var(--ctp-green)",
      bg: "var(--success-subtle)"
    },
    warning: {
      color: "var(--ctp-yellow)",
      bg: "var(--warning-subtle)"
    },
    danger: {
      color: "var(--ctp-red)",
      bg: "var(--danger-subtle)"
    },
    accent: {
      color: "var(--ctp-mauve)",
      bg: "var(--accent-subtle)"
    }
  };
  const t = tones[tone] || tones.info;
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "note",
    style: {
      display: "flex",
      gap: 12,
      padding: "14px 16px",
      background: t.bg,
      borderRadius: "var(--radius-md)",
      borderLeft: "3px solid " + t.color,
      fontFamily: "var(--font-sans)",
      ...style
    }
  }, rest), icon ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: t.color,
      fontSize: "1.25em",
      display: "inline-flex",
      flexShrink: 0,
      marginTop: 1
    }
  }, icon) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, title ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: "var(--weight-semibold)",
      fontSize: "var(--text-sm)",
      color: "var(--text-strong)",
      marginBottom: children ? 3 : 0
    }
  }, title) : null, children ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-sm)",
      color: "var(--text-body)",
      lineHeight: "var(--leading-normal)"
    }
  }, children) : null));
}
Object.assign(__ds_scope, { Callout });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Callout.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Checkbox — controlled box with a mauve checked fill.
 */
function Checkbox({
  checked = false,
  onChange,
  disabled = false,
  label,
  style,
  ...rest
}) {
  const toggle = () => {
    if (!disabled && onChange) onChange(!checked);
  };
  const box = /*#__PURE__*/React.createElement("span", _extends({
    role: "checkbox",
    "aria-checked": checked,
    onClick: toggle,
    style: {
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
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("svg", {
    width: "13",
    height: "13",
    viewBox: "0 0 24 24",
    fill: "none",
    style: {
      opacity: checked ? 1 : 0,
      transition: "opacity var(--dur-fast) var(--ease-out)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 12.5l4.5 4.5L19 7",
    stroke: "var(--text-on-accent)",
    strokeWidth: "3",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })));
  if (!label) return box;
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      cursor: disabled ? "not-allowed" : "pointer",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-sm)",
      color: "var(--text-body)"
    }
  }, box, label);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Input — text field on a raised surface with an optional leading
 * icon and accent focus ring. Mirrors the project's TextInput.Root
 * pattern in a single prop-driven component.
 */
function Input({
  icon,
  label,
  hint,
  invalid = false,
  size = "md",
  style,
  wrapperStyle,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const heights = {
    sm: 36,
    md: 44,
    lg: 52
  };
  const h = heights[size] || heights.md;
  const ringColor = invalid ? "var(--color-danger)" : "var(--accent)";
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8,
      fontFamily: "var(--font-sans)",
      ...wrapperStyle
    }
  }, label ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-sm)",
      fontWeight: "var(--weight-semibold)",
      color: "var(--text-strong)"
    }
  }, label) : null, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      height: h,
      padding: "0 14px",
      background: "var(--surface-raised)",
      borderRadius: "var(--radius-md)",
      border: "1px solid " + (invalid ? "var(--color-danger)" : focus ? "var(--accent)" : "var(--border-default)"),
      boxShadow: focus ? "0 0 0 3px " + (invalid ? "var(--danger-subtle)" : "var(--accent-ring)") : "none",
      transition: "border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)"
    }
  }, icon ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      color: focus ? ringColor : "var(--text-faint)",
      fontSize: "1.2em"
    }
  }, icon) : null, /*#__PURE__*/React.createElement("input", _extends({
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      flex: 1,
      minWidth: 0,
      background: "transparent",
      border: "none",
      outline: "none",
      color: "var(--text-strong)",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-sm)",
      ...style
    }
  }, rest))), hint ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-xs)",
      color: invalid ? "var(--color-danger)" : "var(--text-muted)"
    }
  }, hint) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Switch — controlled toggle with a mauve "on" track.
 */
function Switch({
  checked = false,
  onChange,
  disabled = false,
  size = "md",
  label,
  style,
  ...rest
}) {
  const dims = {
    sm: {
      w: 36,
      h: 20,
      k: 14
    },
    md: {
      w: 44,
      h: 24,
      k: 18
    }
  };
  const d = dims[size] || dims.md;
  const pad = (d.h - d.k) / 2;
  const toggle = () => {
    if (!disabled && onChange) onChange(!checked);
  };
  const control = /*#__PURE__*/React.createElement("span", _extends({
    role: "switch",
    "aria-checked": checked,
    onClick: toggle,
    style: {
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
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: pad,
      left: pad,
      width: d.k,
      height: d.k,
      borderRadius: "50%",
      background: checked ? "var(--text-on-accent)" : "var(--ctp-text)",
      transform: checked ? "translateX(" + (d.w - d.k - pad * 2) + "px)" : "none",
      transition: "transform var(--dur-base) var(--ease-out)",
      boxShadow: "var(--shadow-xs)"
    }
  }));
  if (!label) return control;
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      cursor: disabled ? "not-allowed" : "pointer",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-sm)",
      color: "var(--text-body)"
    }
  }, control, label);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// ui_kits/console/screens.jsx
try { (() => {
/* Leleu Vilela — "lv console" UI kit screens.
   Composes design-system primitives from the global namespace.
   Each screen + chrome piece is exposed on window for index.html. */

const DS = window.LeleuVilelaDesignSystem_a0cfc7;
const {
  Button,
  Badge,
  Avatar,
  Card,
  CardHeader,
  Input,
  Switch,
  Checkbox,
  Callout
} = DS;

/* ---------- inline icons (lucide-style, 2px stroke) ---------- */
const Ic = ({
  children,
  size = 18
}) => /*#__PURE__*/React.createElement("svg", {
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  style: {
    display: "block"
  }
}, children);
const IconGrid = p => /*#__PURE__*/React.createElement(Ic, p, /*#__PURE__*/React.createElement("rect", {
  x: "3",
  y: "3",
  width: "7",
  height: "7",
  rx: "1"
}), /*#__PURE__*/React.createElement("rect", {
  x: "14",
  y: "3",
  width: "7",
  height: "7",
  rx: "1"
}), /*#__PURE__*/React.createElement("rect", {
  x: "14",
  y: "14",
  width: "7",
  height: "7",
  rx: "1"
}), /*#__PURE__*/React.createElement("rect", {
  x: "3",
  y: "14",
  width: "7",
  height: "7",
  rx: "1"
}));
const IconFolder = p => /*#__PURE__*/React.createElement(Ic, p, /*#__PURE__*/React.createElement("path", {
  d: "M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.7-.9L9.6 3.9A2 2 0 0 0 7.9 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"
}));
const IconCpu = p => /*#__PURE__*/React.createElement(Ic, p, /*#__PURE__*/React.createElement("rect", {
  x: "6",
  y: "6",
  width: "12",
  height: "12",
  rx: "2"
}), /*#__PURE__*/React.createElement("path", {
  d: "M9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2"
}));
const IconCog = p => /*#__PURE__*/React.createElement(Ic, p, /*#__PURE__*/React.createElement("circle", {
  cx: "12",
  cy: "12",
  r: "3"
}), /*#__PURE__*/React.createElement("path", {
  d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"
}));
const IconSearch = p => /*#__PURE__*/React.createElement(Ic, p, /*#__PURE__*/React.createElement("circle", {
  cx: "11",
  cy: "11",
  r: "8"
}), /*#__PURE__*/React.createElement("path", {
  d: "m21 21-4.3-4.3"
}));
const IconPlus = p => /*#__PURE__*/React.createElement(Ic, p, /*#__PURE__*/React.createElement("path", {
  d: "M12 5v14M5 12h14"
}));
const IconMail = p => /*#__PURE__*/React.createElement(Ic, p, /*#__PURE__*/React.createElement("rect", {
  x: "3",
  y: "5",
  width: "18",
  height: "14",
  rx: "2"
}), /*#__PURE__*/React.createElement("path", {
  d: "m3 7 9 6 9-6"
}));
const IconLock = p => /*#__PURE__*/React.createElement(Ic, p, /*#__PURE__*/React.createElement("rect", {
  x: "4",
  y: "11",
  width: "16",
  height: "9",
  rx: "2"
}), /*#__PURE__*/React.createElement("path", {
  d: "M8 11V7a4 4 0 0 1 8 0v4"
}));
const IconArrow = p => /*#__PURE__*/React.createElement(Ic, p, /*#__PURE__*/React.createElement("path", {
  d: "M5 12h14M13 6l6 6-6 6"
}));
const IconBack = p => /*#__PURE__*/React.createElement(Ic, p, /*#__PURE__*/React.createElement("path", {
  d: "M19 12H5M11 6l-6 6 6 6"
}));
const IconBolt = p => /*#__PURE__*/React.createElement(Ic, p, /*#__PURE__*/React.createElement("path", {
  d: "M13 2 3 14h9l-1 8 10-12h-9l1-8Z"
}));
const IconBell = p => /*#__PURE__*/React.createElement(Ic, p, /*#__PURE__*/React.createElement("path", {
  d: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"
}));

/* ---------- mock data ---------- */
const PROJECTS = [{
  name: "moesp",
  desc: "Dashboard e-ink para ESP32",
  accent: "mauve",
  tag: "Hardware",
  status: "live",
  lang: "Rust",
  dot: "var(--ctp-peach)",
  people: ["Leleu Vilela", "Marina"]
}, {
  name: "resumind",
  desc: "Análise de currículos com IA",
  accent: "blue",
  tag: "SaaS",
  status: "wip",
  lang: "TypeScript",
  dot: "var(--ctp-blue)",
  people: ["Leleu Vilela"]
}, {
  name: "leniser-wpp",
  desc: "Automação de WhatsApp",
  accent: "green",
  tag: "Bot",
  status: "live",
  lang: "Node",
  dot: "var(--ctp-green)",
  people: ["Leleu Vilela", "Rui", "Ana"]
}, {
  name: "cyb-dashboard",
  desc: "Painel de métricas em tempo real",
  accent: "teal",
  tag: "Web",
  status: "wip",
  lang: "React",
  dot: "var(--ctp-sky)",
  people: ["Leleu Vilela"]
}, {
  name: "transcript-folder",
  desc: "Transcrição em lote com Whisper",
  accent: "peach",
  tag: "CLI",
  status: "paused",
  lang: "Python",
  dot: "var(--ctp-yellow)",
  people: ["Leleu Vilela"]
}, {
  name: "cartao-personalizado",
  desc: "Cartão Nubank customizável",
  accent: "pink",
  tag: "Web",
  status: "live",
  lang: "JS",
  dot: "var(--ctp-pink)",
  people: ["Leleu Vilela", "Bia"]
}];
const STATUS = {
  live: {
    tone: "success",
    label: "Live"
  },
  wip: {
    tone: "warning",
    label: "Em progresso"
  },
  paused: {
    tone: "neutral",
    label: "Pausado"
  }
};

/* ---------- Sidebar ---------- */
function Sidebar({
  active,
  onNav
}) {
  const items = [{
    id: "overview",
    label: "Visão geral",
    Icon: IconGrid
  }, {
    id: "projects",
    label: "Projetos",
    Icon: IconFolder
  }, {
    id: "devices",
    label: "Dispositivos",
    Icon: IconCpu
  }, {
    id: "settings",
    label: "Configurações",
    Icon: IconCog
  }];
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      width: 244,
      flexShrink: 0,
      background: "var(--surface-sunken)",
      borderRight: "1px solid var(--border-subtle)",
      display: "flex",
      flexDirection: "column",
      padding: "20px 14px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: "4px 8px 22px"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/mark.svg",
    width: "32",
    height: "32",
    alt: "lv"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: 18,
      color: "var(--text-strong)",
      letterSpacing: "-0.02em"
    }
  }, "lv console")), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 4
    }
  }, items.map(({
    id,
    label,
    Icon
  }) => {
    const on = active === id;
    return /*#__PURE__*/React.createElement("button", {
      key: id,
      onClick: () => onNav(id),
      style: {
        display: "flex",
        alignItems: "center",
        gap: 11,
        padding: "10px 12px",
        border: "none",
        cursor: "pointer",
        borderRadius: "var(--radius-md)",
        fontFamily: "var(--font-sans)",
        fontSize: "var(--text-sm)",
        fontWeight: on ? 600 : 500,
        background: on ? "var(--accent-subtle)" : "transparent",
        color: on ? "var(--ctp-mauve)" : "var(--text-muted)",
        transition: "background var(--dur-fast) var(--ease-out)",
        textAlign: "left"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      size: 18
    }), " ", label);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto",
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: "10px 8px",
      borderTop: "1px solid var(--border-subtle)"
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: "Leleu Vilela",
    status: "online",
    size: 36
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-sm)",
      fontWeight: 600,
      color: "var(--text-strong)",
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis"
    }
  }, "Leleu Vilela"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-xs)",
      color: "var(--text-faint)",
      fontFamily: "var(--font-mono)"
    }
  }, "@leleuvilela"))));
}

/* ---------- Topbar ---------- */
function Topbar({
  title,
  theme,
  onTheme
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 16,
      padding: "16px 28px",
      borderBottom: "1px solid var(--border-subtle)",
      background: "color-mix(in oklab, var(--surface-app) 80%, transparent)"
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontSize: "var(--text-xl)",
      fontWeight: 600,
      color: "var(--text-strong)",
      letterSpacing: "-0.02em"
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 240
    }
  }, /*#__PURE__*/React.createElement(Input, {
    icon: /*#__PURE__*/React.createElement(IconSearch, null),
    placeholder: "Buscar projetos\u2026",
    size: "sm"
  })), /*#__PURE__*/React.createElement("button", {
    onClick: onTheme,
    title: "Alternar tema",
    style: {
      display: "inline-flex",
      padding: 9,
      borderRadius: "var(--radius-md)",
      border: "1px solid var(--border-default)",
      background: "var(--surface-raised)",
      color: "var(--text-muted)",
      cursor: "pointer"
    }
  }, theme === "mocha" ? /*#__PURE__*/React.createElement(Ic, null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
  })) : /*#__PURE__*/React.createElement(Ic, null, /*#__PURE__*/React.createElement("path", {
    d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"
  }))), /*#__PURE__*/React.createElement("button", {
    title: "Notifica\xE7\xF5es",
    style: {
      display: "inline-flex",
      padding: 9,
      borderRadius: "var(--radius-md)",
      border: "1px solid var(--border-default)",
      background: "var(--surface-raised)",
      color: "var(--text-muted)",
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement(IconBell, null)), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    iconLeft: /*#__PURE__*/React.createElement(IconPlus, null)
  }, "Novo projeto"));
}

/* ---------- Stat tiles ---------- */
function StatTile({
  label,
  value,
  delta,
  tone
}) {
  return /*#__PURE__*/React.createElement(Card, {
    padding: 18,
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 11,
      letterSpacing: ".06em",
      textTransform: "uppercase",
      color: "var(--text-faint)"
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 8,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: 30,
      fontWeight: 700,
      color: "var(--text-strong)",
      letterSpacing: "-0.02em"
    }
  }, value), delta ? /*#__PURE__*/React.createElement(Badge, {
    tone: tone,
    dot: true
  }, delta) : null));
}

/* ---------- Project card ---------- */
function ProjectCard({
  p,
  onOpen
}) {
  const st = STATUS[p.status];
  return /*#__PURE__*/React.createElement(Card, {
    accent: p.accent,
    interactive: true,
    padding: 18,
    onClick: () => onOpen(p)
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 9
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 9,
      height: 9,
      borderRadius: "50%",
      background: p.dot
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 12,
      color: "var(--text-muted)"
    }
  }, p.lang)), /*#__PURE__*/React.createElement(Badge, {
    tone: st.tone,
    dot: p.status === "live"
  }, st.label)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: "var(--text-lg)",
      fontWeight: 600,
      color: "var(--text-strong)",
      letterSpacing: "-0.01em"
    }
  }, p.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-sm)",
      color: "var(--text-muted)",
      marginTop: 3,
      marginBottom: 16
    }
  }, p.desc), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex"
    }
  }, p.people.map((n, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      marginLeft: i ? -8 : 0
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: n,
    size: 26
  })))), /*#__PURE__*/React.createElement(Badge, {
    tone: "neutral"
  }, p.tag)));
}

/* ---------- Overview / Dashboard screen ---------- */
function OverviewScreen({
  onOpen
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 4,
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 12,
      color: "var(--ctp-mauve)"
    }
  }, "Boa noite, Leleu \uD83C\uDF19"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: "var(--text-2xl)",
      fontWeight: 700,
      color: "var(--text-strong)",
      letterSpacing: "-0.025em"
    }
  }, "Seus projetos")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 16,
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement(StatTile, {
    label: "Projetos ativos",
    value: "12",
    delta: "+2",
    tone: "success"
  }), /*#__PURE__*/React.createElement(StatTile, {
    label: "Dispositivos",
    value: "3",
    delta: "online",
    tone: "info"
  }), /*#__PURE__*/React.createElement(StatTile, {
    label: "Deploys (semana)",
    value: "48",
    delta: "+9%",
    tone: "accent"
  }), /*#__PURE__*/React.createElement(StatTile, {
    label: "Builds falhas",
    value: "1",
    delta: "aten\xE7\xE3o",
    tone: "warning"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
      gap: 16
    }
  }, PROJECTS.map(p => /*#__PURE__*/React.createElement(ProjectCard, {
    key: p.name,
    p: p,
    onOpen: onOpen
  }))));
}

/* ---------- Project detail (device focus) ---------- */
function ProjectScreen({
  p,
  onBack
}) {
  const [wifi, setWifi] = React.useState(true);
  const [refresh, setRefresh] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 28,
      overflow: "auto"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      background: "none",
      border: "none",
      color: "var(--text-muted)",
      cursor: "pointer",
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-sm)",
      marginBottom: 18,
      padding: 0
    }
  }, /*#__PURE__*/React.createElement(IconBack, {
    size: 16
  }), " Voltar"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14,
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 12,
      height: 12,
      borderRadius: "50%",
      background: p.dot
    }
  }), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontSize: "var(--text-2xl)",
      fontWeight: 700,
      color: "var(--text-strong)",
      letterSpacing: "-0.025em"
    }
  }, p.name), /*#__PURE__*/React.createElement(Badge, {
    tone: STATUS[p.status].tone,
    dot: p.status === "live"
  }, STATUS[p.status].label), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary"
  }, "Logs"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    iconLeft: /*#__PURE__*/React.createElement(IconBolt, null)
  }, "Deploy")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.4fr 1fr",
      gap: 18
    }
  }, /*#__PURE__*/React.createElement(Card, {
    padding: 0,
    style: {
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "16px 20px",
      borderBottom: "1px solid var(--border-subtle)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      color: "var(--text-strong)"
    }
  }, "Preview do dispositivo"), /*#__PURE__*/React.createElement(Badge, {
    tone: "info"
  }, "e-ink \xB7 2.9\"")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 26,
      display: "flex",
      justifyContent: "center",
      background: "var(--surface-sunken)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 300,
      background: "#f4f1ea",
      borderRadius: 10,
      padding: 20,
      boxShadow: "var(--shadow-md)",
      color: "#1c1c1c",
      fontFamily: "var(--font-mono)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      fontSize: 12,
      opacity: .7
    }
  }, /*#__PURE__*/React.createElement("span", null, "moesp"), /*#__PURE__*/React.createElement("span", null, "21:48")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: 40,
      fontWeight: 700,
      margin: "10px 0 2px"
    }
  }, "22.4\xB0C"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      opacity: .8
    }
  }, "Umidade 58% \xB7 Quarto"), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: "#1c1c1c22",
      margin: "16px 0"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13
    }
  }, "\uD83D\uDC9C Bom dia, amor. 12 dias juntos.")))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Card, {
    padding: 18
  }, /*#__PURE__*/React.createElement(CardHeader, {
    title: "Controles",
    subtitle: "Estado em tempo real"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Switch, {
    checked: wifi,
    onChange: setWifi,
    label: "Conex\xE3o Wi-Fi"
  }), /*#__PURE__*/React.createElement(Switch, {
    checked: refresh,
    onChange: setRefresh,
    label: "Auto-refresh (60s)"
  }), /*#__PURE__*/React.createElement(Checkbox, {
    checked: true,
    label: "Notificar ao desconectar",
    onChange: () => {}
  }))), /*#__PURE__*/React.createElement(Callout, {
    tone: wifi ? "success" : "danger",
    title: wifi ? "Dispositivo conectado" : "Sem conexão"
  }, wifi ? "Último ping há 4s · firmware v1.3.2" : "Verifique a rede do ESP32."))));
}

/* ---------- Login ---------- */
function LoginScreen({
  onSignIn
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      height: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "var(--surface-app)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 380,
      display: "flex",
      flexDirection: "column",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/mark.svg",
    width: "56",
    height: "56",
    alt: "lv"
  }), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: "var(--text-xl)",
      fontWeight: 600,
      color: "var(--text-strong)",
      margin: "16px 0 4px",
      letterSpacing: "-0.02em"
    }
  }, "lv console"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-sm)",
      color: "var(--text-muted)",
      margin: "0 0 28px"
    }
  }, "Fa\xE7a login e comece a usar"), /*#__PURE__*/React.createElement(Card, {
    padding: 24,
    style: {
      width: "100%"
    }
  }, /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      onSignIn();
    },
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Endere\xE7o de e-mail",
    icon: /*#__PURE__*/React.createElement(IconMail, null),
    placeholder: "voce@exemplo.com",
    defaultValue: "leleu@vilela.dev"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Sua senha",
    type: "password",
    icon: /*#__PURE__*/React.createElement(IconLock, null),
    placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
    defaultValue: "catppuccin"
  }), /*#__PURE__*/React.createElement(Checkbox, {
    checked: true,
    label: "Lembrar de mim",
    onChange: () => {}
  }), /*#__PURE__*/React.createElement(Button, {
    type: "submit",
    variant: "primary",
    fullWidth: true,
    iconRight: /*#__PURE__*/React.createElement(IconArrow, null)
  }, "Entrar na plataforma"))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-sans)",
      fontSize: "var(--text-sm)",
      color: "var(--text-muted)",
      marginTop: 20
    }
  }, "N\xE3o possui conta? ", /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: "var(--ctp-mauve)",
      textDecoration: "none",
      fontWeight: 600
    }
  }, "Crie uma agora"))));
}

/* ---------- App shell / state machine ---------- */
function App() {
  const [authed, setAuthed] = React.useState(false);
  const [nav, setNav] = React.useState("overview");
  const [project, setProject] = React.useState(null);
  const [theme, setTheme] = React.useState("mocha");
  React.useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);
  if (!authed) return /*#__PURE__*/React.createElement(LoginScreen, {
    onSignIn: () => setAuthed(true)
  });
  const titles = {
    overview: "Visão geral",
    projects: "Projetos",
    devices: "Dispositivos",
    settings: "Configurações"
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      height: "100%",
      background: "var(--surface-app)"
    }
  }, /*#__PURE__*/React.createElement(Sidebar, {
    active: project ? "projects" : nav,
    onNav: id => {
      setProject(null);
      setNav(id);
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement(Topbar, {
    title: project ? project.name : titles[nav],
    theme: theme,
    onTheme: () => setTheme(t => t === "mocha" ? "latte" : "mocha")
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minHeight: 0,
      overflow: "auto"
    }
  }, project ? /*#__PURE__*/React.createElement(ProjectScreen, {
    p: project,
    onBack: () => setProject(null)
  }) : /*#__PURE__*/React.createElement(OverviewScreen, {
    onOpen: setProject
  }))));
}
Object.assign(window, {
  LVApp: App,
  LVLogin: LoginScreen,
  LVOverview: OverviewScreen,
  LVProject: ProjectScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/console/screens.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.CardHeader = __ds_scope.CardHeader;

__ds_ns.Callout = __ds_scope.Callout;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Switch = __ds_scope.Switch;

})();
