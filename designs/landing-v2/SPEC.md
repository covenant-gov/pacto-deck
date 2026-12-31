# Pacto Landing v2 — Design & Interaction Specification

Reference prototype: [`index.html`](./index.html) · [`assets/v4.css`](./assets/v4.css) · [`assets/v4.js`](./assets/v4.js)
OpenDesign preview: https://open-design.app/artifact/pacto-landing-militant/712dcd42-5c45-4323-9bdb-67bb264f49bd

---

## 1. Design Tokens

All theming is driven by CSS custom properties on `:root[data-theme="dark"]` and `:root[data-theme="light"]`. No markup is duplicated across themes.

### Dark mode (`data-theme="dark"`, default when `prefers-color-scheme: dark`)
| Token | Value | Usage |
|---|---|---|
| `--bg` | `#0B0F17` | Primary navy-black canvas (Hero, Features, Use Cases, Partners, Footer) |
| `--surface` / `--card` | `#0E1422` | Primary elevated card surface |
| `--surface-2` / `--card-2` | `#141C2D` | Secondary card / table header / inset surface |
| `.band--alt`, `.band--sig`, `.band--compare`, `.band--verify` | `#121927` | Alternating slate band |
| `.layers` | `#0B0F17` | Deep navy-black stage for the isometric stack |
| `--text` | `#E8ECF2` | Primary ink |
| `--text-2` | `#B4BDCA` | Secondary body copy |
| `--muted` | `#8590A1` | Labels, metadata, nav links |
| `--line` | `rgba(214, 222, 236, 0.14)` | 1px hairlines & section borders |
| `--line-strong` | `rgba(214, 222, 236, 0.28)` | Interactive borders |
| `--head` | `rgba(11, 15, 23, 0.92)` | Sticky header with `backdrop-filter: blur(10px)` |
| `--yellow` | `#F2C230` | Primary button fill, active step fill, active stack highlight |
| `--yellow-hover` | `#F7D15C` | Primary button hover |
| `--yellow-ink` | `#0B0F17` | Ink on yellow fills (contrast > 11:1) |
| `--accent-text` | `#F2C230` | Kickers, display highlight, active labels |
| `--accent-soft` | `rgba(242, 194, 48, 0.13)` | Subtle yellow tint (Pacto column, active motion) |
| `--accent-border` | `rgba(242, 194, 48, 0.42)` | Highlighted borders |
| `--red` | `#E5484D` | Warnings, honest limits kicker, revoked diff values ONLY |
| `--ok` | `#3DD68C` | Granted diff values, "Yes" capability cells, verified badges |
| `--dl-bg` / `--dl-text` | `#EEF0F3` / `#11151C` | High-contrast final CTA band (`--dl-kicker: #8A5E00`) |

### Light mode (`data-theme="light"`, default when `prefers-color-scheme: light`)
| Token | Value | Usage |
|---|---|---|
| `--bg` | `#F2F3F5` | Primary cool-grey canvas (Hero, Features, Compare, Partners, Verify, Footer) |
| `--surface` / `--card` | `#FFFFFF` | Crisp card surface |
| `--surface-2` / `--card-2` | `#E6E9EF` / `#EEF0F3` | Inset / table header surface |
| `.band--sig` | `#E8EBF0` | Subtle cool-grey band for Section 4 (separating Features from Navy Layers) |
| `.band--alt`, `.band--usecases`, `.layers` | `#0E1422` / `#0B0F17` | Alternating navy bands with dark-mode ink tokens |
| `--text` | `#11151C` | Primary ink |
| `--text-2` | `#3D4654` | Secondary body copy |
| `--muted` | `#5A6475` | Labels, metadata, nav links |
| `--line` | `rgba(17, 21, 28, 0.14)` | 1px hairlines & section borders |
| `--line-strong` | `rgba(17, 21, 28, 0.28)` | Interactive borders |
| `--head` | `rgba(242, 243, 245, 0.94)` | Sticky header |
| `--yellow` / `--yellow-hover` | `#F2C230` / `#E3B21F` | Primary button & active step fills with `#0B0F17` ink |
| `--accent-text` | `#8A5E00` | WCAG AA dark amber for kickers & small accent text on light grey (> 5.4:1) |
| Hero H1 line 2 on light | `#9A6A00` | WCAG AA large display amber on `#F2F3F5` |
| `--red` | `#C0262D` | Warnings, honest limits, revoked diff values ONLY |
| `--ok` | `#12784A` | Granted diff values, "Yes" capability cells |
| `--dl-bg` / `--dl-text` | `#0B0F17` / `#E8ECF2` | High-contrast navy final CTA band (`--dl-kicker: #F2C230`) |

### Isometric Layer Slab Tokens (always rendered on `#0B0F17` stage)
| Layer | Top Fill | Top Stroke | Front Bevel | Left Bevel |
|---|---|---|---|---|
| `01 APP` | `#5C4B1E` | `rgba(242, 194, 48, 0.42)` | `#3F3314` | `#2C240D` |
| `02 YOUR DEVICE` | `#2D3E5E` | `rgba(140, 174, 228, 0.34)` | `#1F2B42` | `#161F30` |
| `03 NOSTR` | `#1E3154` | `rgba(114, 160, 235, 0.38)` | `#15233D` | `#0F192C` |
| `04 DISTRIBUTED LEDGER` | `#2C314D` | `rgba(168, 176, 222, 0.30)` | `#1E2236` | `#151828` |

---

## 2. Typography & Self-Hosted Fonts

Zero third-party font requests. All 7 `.woff2` files live under `landing/public/fonts/` (copied from `assets/fonts/` with `OFL-1.1.txt`):
- **Display & headings:** `"Space Mono", monospace` (weights 400, 700)
- **Body prose:** `"Inter", Arial, sans-serif` (weights 400, 600, 700)
- **Kickers, mono metadata, nav, buttons, table headers:** `"IBM Plex Mono", monospace` (weights 400, 500)

### Type Scale
- **Hero H1 (desktop `>= 981px`):** `clamp(2.2rem, 4.3vw, 3.8rem)`, line-height `1.06`, letter-spacing `-0.045em`. Spans full hero grid width so both lines stay intact.
- **Hero H1 (mobile `<= 480px`):** `clamp(1.5rem, 7.6vw, 2rem)`, `text-wrap: balance`.
- **Section H2:** `clamp(1.5rem, 3vw, 2.25rem)`, line-height `1.15`, letter-spacing `-0.035em`.
- **Feature H3:** `clamp(1.28rem, 2.2vw, 1.72rem)`, line-height `1.18`.
- **Card H3:** `1.04rem–1.06rem`, line-height `1.3`.
- **Body:** `16px` base, line-height `1.6`; `.lede` `clamp(1rem, 1.3vw, 1.12rem)`, `max-width: 58ch`.
- **Kickers / mono labels:** `0.68rem–0.72rem`, uppercase, `letter-spacing: 0.12em–0.16em`.

---

## 3. Layout, Container, Gutters & Breakpoints

- **Standard container (`.wrap`):** `width: min(100%, 1180px); margin-inline: auto; padding-inline: clamp(20px, 4vw, 48px);`. At `1440px`, every section aligns cleanly at `178px` left and right gutters; at `390px`, `20px` left and right gutters.
- **Section vertical rhythm:** `padding-block: clamp(68px, 8vw, 112px)` (Partners band is compact: `clamp(36px, 4vw, 52px)`).
- **Anchor scroll offset:** `section[id] { scroll-margin-top: 72px; }` to clear the `64px` sticky header.
- **Overflow guard:** `html, body { overflow-x: clip; }` — zero horizontal overflow at `390px` and `1440px`.
- **Breakpoints:**
  - `<= 980px`: Hero, Problem, Feature Tour, Layers, Comparison Notes, Use Cases, Verify split collapse to 1 column; Isometric SVG stack hides and `.flat-stack` 2-column mobile grid displays; Governance 4B arrow rotates `90deg` between stacked panes.
  - `<= 720px`: Header nav collapses into hamburger drawer (`.nav-toggle`); Hero mockup hides channel sidebar; Verification ledger stacks to 1 column; Honest Limits stacks to 1 column; Partners stacks with top divider.
  - `<= 480px`: Hero H1 scales down to `clamp(1.5rem, 7.6vw, 2rem)`; diff table font `0.76rem`.

---

## 4. Interactions & Accessibility

1. **Theme toggle (`landing/src/scripts/theme.ts`):**
   - Inline head script applies `data-theme="light" | "dark"` before first paint using `localStorage.getItem('pacto_landing_theme')` (falling back to `prefers-color-scheme`).
   - Header toggle button updates `data-theme`, persists to `localStorage`, updates `meta[name="theme-color"]`, and toggles `aria-pressed` + `aria-label`.
2. **Platform-detecting downloads (`landing/src/scripts/platform.ts`):**
   - Preserve existing OS detection (macOS, Windows, Linux) and release-asset link binding on both Hero CTA and Final CTA (`#download`).
3. **Governance Bylaws ↔ Permissions Diff (Section 4):**
   - Three step buttons (`1. Proposed`, `2. Passed`, `3. Enforced`) with `aria-pressed`, defaulting to `3. Enforced` so the payoff is readable without clicking.
   - `Play walkthrough` / `Pause` button cycles `0 → 1 → 2` every `1800ms` (`2600ms` under `prefers-reduced-motion: reduce`). Never auto-plays on load. Clicking any step stops playback.
   - Live region uses `aria-live="polite"`.
4. **Four-Layer Interactive Stack (Section 5):**
   - Desktop: inline isometric SVG (`W=640, D=280, T=30, STEP=176`). Cell hit polygons are inset (`u0+2..u1-2`, `v=4..D-2`) and slab bevel labels (`01 APP` .. `04 DISTRIBUTED LEDGER`) render inside the front bevel (`z = -T + 10`) after cells so active yellow outlines never cross labels.
   - Each cell has `role="button"`, `tabindex="0"`, `aria-pressed`, `aria-label`, and responds to `click`, `Enter`, and `Space`.
   - Mobile (`<= 980px`): renders `.flat-stack` native `<button>` cards grouped by layer; clicking updates the same `aria-live="polite"` detail panel.
   - Default active cell: `safe` (`04 / DISTRIBUTED LEDGER — Finance`).
5. **Comparison Grid (Section 6):**
   - On narrow screens, `.cmp-wrap` scrolls horizontally inside its own bordered box (`overflow-x: auto`) with `min-width: 720px` on the table so the page itself never overflows horizontally.
6. **Reduced motion:**
   - `@media (prefers-reduced-motion: reduce)` disables transitions, animations, and smooth scrolling.
7. **UI Mockups:**
   - Built in semantic HTML/CSS (dark desktop app chrome `#0D121D` in both light and dark modes so the app stays recognizable), wrapped in `role="img"` with descriptive `aria-label`s.
