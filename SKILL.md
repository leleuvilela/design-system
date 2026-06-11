---
name: leleuvilela-design
description: Use this skill to generate well-branded interfaces and assets for Leleu Vilela's personal projects, either for production or throwaway prototypes/mocks/etc. A Catppuccin-based (Mocha default, Latte light) personal design system. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `readme.md` file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets
out and create static HTML files for the user to view. If working on production code,
you can copy assets and read the rules here to become an expert in designing with this
brand.

Quick start:
- **Tokens:** link `styles.css`. Default theme is Catppuccin **Mocha** (dark); add
  `data-theme="latte"` on `<html>` for light. Accent is **Mauve** (`--accent`).
- **Components:** load `_ds_bundle.js`, then read from
  `window.LeleuVilelaDesignSystem_a0cfc7` — `Button`, `Badge`, `Avatar`, `Card`,
  `CardHeader`, `Input`, `Switch`, `Checkbox`, `Callout`. See each component's
  `*.prompt.md` for usage.
- **UI kit:** `ui_kits/console/` is a full interactive reference (login → dashboard →
  device detail) that composes the primitives.
- **Voice:** Portuguese (pt-BR), sentence case, warm and concise, `você`. Emoji rare.
- **Fonts:** Space Grotesk (display), Hanken Grotesk (body), JetBrains Mono (code) —
  loaded from Google Fonts.

If the user invokes this skill without any other guidance, ask them what they want to
build or design, ask some questions, and act as an expert designer who outputs HTML
artifacts _or_ production code, depending on the need.
