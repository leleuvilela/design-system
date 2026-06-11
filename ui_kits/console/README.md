# lv console — UI kit

A high-fidelity recreation of **Leleu Vilela's personal dev project console** — the
surface where the design system's primitives come together. Catppuccin Mocha by
default, with a live Mocha ↔ Latte toggle in the top bar.

## Flow (interactive)
1. **Login** — centered card, e-mail + password inputs, "Lembrar de mim", entrar.
2. **Visão geral** — greeting, stat tiles, and a responsive grid of project cards.
3. **Project detail** — click any card to open the device-focused view (moesp e-ink
   preview, real-time control switches, connection callout).

## Files
- `index.html` — bootstraps React + Babel, loads `_ds_bundle.js`, mounts `LVApp`.
- `screens.jsx` — all screens + chrome (`Sidebar`, `Topbar`, `OverviewScreen`,
  `ProjectScreen`, `LoginScreen`) plus mock data. Composes only design-system
  primitives (`Button`, `Badge`, `Card`, `Input`, `Switch`, `Checkbox`, `Avatar`,
  `Callout`) — no re-implemented components.

## Notes
- Icons are inline lucide-style SVG (2px stroke) for chrome only.
- Copy is Portuguese (pt-BR), matching the owner's voice.
- The e-ink preview is a stylized mock of the real `moesp` project (ESP32 + e-ink).
