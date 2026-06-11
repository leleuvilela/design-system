# Leleu Vilela Design System

![Theme: Catppuccin](https://img.shields.io/badge/theme-Catppuccin-cba6f7?style=flat-square)
![Default: Mocha](https://img.shields.io/badge/default-Mocha-1e1e2e?style=flat-square)
![Light: Latte](https://img.shields.io/badge/light-Latte-eff1f5?style=flat-square&labelColor=ccd0da&color=8839ef)
![Components: 9](https://img.shields.io/badge/components-9-a6e3a1?style=flat-square)
![Tokens: 142](https://img.shields.io/badge/tokens-142-89b4fa?style=flat-square)

A personal design system for **Leleu Vilela** — a programmer working across web, hardware (ESP32), bots, and SaaS side-projects. The whole system is built on the **[Catppuccin](https://github.com/catppuccin/catppuccin)** palette: soft, pastel, cozy, and dark-by-default, with **Mauve** as the signature accent. It exists to make every personal project — dashboards, tools, decks, throwaway prototypes — look like it belongs to the same hand.

> Vibe: a late-night coding session. Calm, rounded, pillowy. Pastel accents on deep indigo-charcoal surfaces. Friendly, never corporate.

<p align="center">
  <img src="assets/screenshots/brand.png" alt="Logo & mark — terminal tile across Mocha, Latte and mono variants" width="100%">
  <br>
  <img src="assets/screenshots/colors.png" alt="Catppuccin Mocha accent palette" width="100%">
</p>

## Quick start

```html
<!-- 1. Tokens — one file, all custom properties. Default theme is Mocha (dark). -->
<link rel="stylesheet" href="styles.css">
<!-- Light theme: set on <html> -->
<html data-theme="latte"> … </html>

<!-- 2. Components — load the generated bundle, read from the namespace. -->
<script src="_ds_bundle.js"></script>
<script>
  const { Button, Badge, Card, Input, Switch, Checkbox, Avatar, Callout } =
    window.LeleuVilelaDesignSystem_a0cfc7;
</script>
```

- **Brand accent:** Mauve `#cba6f7` (`--accent`).
- **Fonts:** Space Grotesk (display) · Hanken Grotesk (body) · JetBrains Mono (code), via Google Fonts.
- **Live reference:** open `ui_kits/console/index.html` — an interactive dashboard (login → projects → device) that composes the primitives. Specimen cards live in `guidelines/`.

---

## Sources

This system was informed by the owner's own repositories. Explore them to design more faithfully:

- **leleuvilela/design-system** — `https://github.com/leleuvilela/design-system` (the attached repo; currently empty — this project is its first real content).
- **Theme inspiration:** Catppuccin — `https://github.com/catppuccin/catppuccin`

---

## Content Fundamentals

How copy is written across Leleu Vilela surfaces.

- **Language:** Portuguese (pt-BR) for product UI; English is fine for code, token names, and developer docs. Example: *"Faça login e comece a usar"*, *"Novo projeto"*, *"Suas alterações ainda não foram salvas."*
- **Person:** Speak directly to the user with *você* ("Buscar projetos…", "Lembrar de mim"). The system addresses **one developer — the owner — at a time.**
- **Casing:** Sentence case everywhere — buttons, headings, labels. No Title Case, no ALL-CAPS except tiny mono eyebrows/labels (`VISÃO GERAL`, token names).
- **Tone:** Warm, concise, a little playful. Greetings are personal ("Boa noite, Leleu 🌙"). Never salesy, never enterprise.
- **Emoji:** Used *sparingly* and only where it adds warmth — a moon on a greeting, a purple heart in the moesp device message. Never as iconography or bullet points.
- **Microcopy:** Short, action-first verbs ("Salvar", "Deploy", "Entrar na plataforma"). Errors are plain and kind ("Não foi possível conectar ao servidor.").
- **Numbers & code:** Always in `JetBrains Mono` — counts, langs, timestamps, hex, `@handles`.

---

## Visual Foundations

- **Palette:** Catppuccin, full stop. Default theme is **Mocha** (dark); **Latte** ships as the light alternative via `[data-theme="latte"]`. The monochrome ramp runs `crust → mantle → base → surface0/1/2 → overlay0/1/2 → subtext0/1 → text`. 14 pastel accents (rosewater → lavender). **Mauve (`#cba6f7`)** is the brand accent; it drives primary buttons, focus rings, links, selected nav, and accent edges.
- **Surfaces:** Layered, not flat. Page sits on `base`, cards on `mantle`, inputs and hover rows on `surface0`, pressed/selected on `surface2`. Borders are one step up from the surface they sit on (`surface0`/`surface1`).
- **Type:** Three families — **Space Grotesk** (display: headings, hero, titles, numbers), **Hanken Grotesk** (body & UI), **JetBrains Mono** (code, tokens, chips, metadata). Display tracks tight (`-0.015em`); body is relaxed (`1.65` leading).
- **Spacing:** 4/8px base with a half-step; generous padding. Cards breathe at 18–24px.
- **Corner radii:** Soft and pillowy — inputs/buttons `12px` (md), cards `16px` (lg), pills for badges/avatars. Nothing sharp; nothing fully square.
- **Cards:** `mantle` fill, 1px `surface0` border, `16px` radius, soft shadow (`shadow-xs`). Optional 2px colored **top edge** (accent) for category. Interactive cards lift `-2px` with `shadow-md` on hover.
- **Shadows:** Soft, low-contrast, tinted from `crust` (the deepest tone) so they read as depth on dark surfaces rather than gray haze. Five steps `xs → xl`, plus a mauve **glow** for focus/emphasis moments.
- **Borders:** Hairline `1px`, low-contrast. Used to separate layers, not to box everything. Dividers are `surface0`.
- **Backgrounds:** Solid Catppuccin tones — **no gradients**, no textures, no hand-drawn illustration. Depth comes from layering surfaces + soft shadow. Imagery (when present) is warm and soft; the e-ink mock uses a cream paper tone.
- **Animation:** Quick and gently eased — `120–280ms`, `cubic-bezier(.22,1,.36,1)`. Hover = lighten/lift; press = nudge down `1px` (buttons) or color shift. **No bounce, no spring, no infinite loops.** Catppuccin feels calm.
- **Hover states:** Primary buttons lighten Mauve → Lavender; surfaces step up one tone (`surface0 → surface1`); ghost elements gain a faint raised background.
- **Focus:** 1px accent border + 3px `accent-ring` halo (`mauve @ 45%`). Danger fields swap to red border + red ring.
- **Transparency/blur:** Used lightly — the top bar uses a translucent base (`color-mix … 80%`); subtle tints (`accent-subtle`, `*-subtle` at \~16%) back badges and callouts.

---

## Iconography

- **Approach:** Line icons, **2px stroke**, rounded caps & joins, \~18px in UI — the [Lucide](https://lucide.dev) / Phosphor visual language. The owner's `react-design-system` uses **`phosphor-react`**; this system matches that weight and feel with inline Lucide-style SVGs for kit chrome (search, bell, cog, cpu, folder…).
- **In production:** prefer [`phosphor-react`](https://github.com/phosphor-icons/react) or [`lucide-react`](https://lucide.dev) — both match the stroke weight here. Lucide is also available from CDN for quick mocks.
- **Color:** Icons inherit text color (`text-muted` / `text-faint` at rest, accent or status color when active). Never multicolor.
- **Emoji:** Decorative only and rare (greeting moon, a heart) — never as functional icons or list markers.
- **Logo:** A **terminal-prompt tile** — a crust rounded square holding a mauve `❯` chevron, path-drawn `lv` strokes, and a green cursor block. All colors are `var(--ctp-*, fallback)` driven, so the same SVG re-themes automatically when inlined in a Mocha or Latte page (Mocha fallbacks apply via `<img>`). Assets in `assets/` — `mark.svg` (token-driven icon), `mark-mono.svg` (one-color mauve stamp), `wordmark.svg` (tile + `leleuvilela` mono lockup). The cursor rect carries `class="lv-cursor"` — when the SVG is **inlined**, blink it with `animation: lv-blink 1.2s steps(1) infinite` (`@keyframes lv-blink { 0%,55% {opacity:1} 56%,100% {opacity:0} }`), always gated behind `@media (prefers-reduced-motion: no-preference)`. Keep it static in `<img>` usage, print, and exports.

> ⚠️ **Substitution flags:** Fonts (Space Grotesk, Hanken Grotesk, JetBrains Mono) load from **Google Fonts CDN** rather than self-hosted binaries — if you need offline / self-hosted webfonts, drop the `.woff2` files into `assets/fonts/` and replace the `@import` in `tokens/typography.css` with local `@font-face` rules. The **wordmark** uses SVG `<text>` (JetBrains Mono) — inline it in pages that load the fonts; as a standalone `<img>` it falls back to system monospace.

---

## Index / Manifest

**Foundations**

- `styles.css` — root entry; `@import`s only.
- `tokens/colors.css` — Catppuccin Mocha + Latte ramps, accents, semantic aliases.
- `tokens/typography.css` — font families, type scale, weights, tracking (+ Google Fonts import).
- `tokens/spacing.css` — spacing, radii, borders, shadows, glow, motion, layout.
- `guidelines/*.html` — specimen cards (Colors, Type, Spacing, Brand) shown in the Design System tab.

**Components** (`window.LeleuVilelaDesignSystem_a0cfc7`)

- `components/core/` — `Button`, `Badge`, `Avatar`, `Card` + `CardHeader`.
- `components/forms/` — `Input`, `Switch`, `Checkbox`.
- `components/feedback/` — `Callout`.

**UI kits**

- `ui_kits/console/` — "lv console", an interactive personal dev project dashboard (login → projects → device detail). See its `README.md`.

**Assets**

- `assets/mark.svg`, `assets/mark-mono.svg`, `assets/wordmark.svg` — logo (token-driven colors).

**Meta**

- `SKILL.md` — makes this folder usable as a downloadable Claude Agent Skill.
- `_ds_bundle.js`, `_ds_manifest.json` — generated; do not edit.
