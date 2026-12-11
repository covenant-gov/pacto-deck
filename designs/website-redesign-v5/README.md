# PACTO website redesign: v5 visual reference (locked)

This folder is the **locked visual reference** for the landing-site redesign (see the Epic in `covenant-gov/pacto-app`, label `epic`, title "Epic: Website redesign"). It is a static, self-contained HTML/CSS mock produced in OpenDesign. It is **not** shipped code: it is what the Astro implementation in `landing/` must look like.

Live preview: [index.html](https://raw.githack.com/covenant-gov/pacto-deck/design/website-redesign-v5/designs/website-redesign-v5/index.html) · [how-it-works.html](https://raw.githack.com/covenant-gov/pacto-deck/design/website-redesign-v5/designs/website-redesign-v5/how-it-works.html). Or download the folder and open `index.html` locally. Fonts load from Google Fonts in the mock only.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | Home page (hero, problem, what is Pacto, three moves, features, values, trust, download, resources, FAQ, footer) |
| `how-it-works.html` | How it Works page (two networks, two keys, mutiny at 51%, Hats, free gas, closing CTA) |
| `assets/site.css` | The single stylesheet: tokens, bands, light + dark mode, app mocks, diagrams, responsive rules |
| `assets/img/` | Logo mark, favicon, Hats-tree figure (use `landing/public/assets/how-it-works-hats-tree.png` in the real site) |
| `screenshots/` | Rendered references: 1440 light/dark (home and how-it-works), 390 light/dark (home), nav light/dark, headline font crop |

## How the mock works (so you can read the source)

- `<html data-mode="light|dark">` is the colour mode. `<section data-theme="night|slate">` sets a section's band theme (Night Watch or Slate). Sections without `data-theme` are the light "paper" bands.
- Bilingual text in the mock is inline (`<span class="l-en">` / `<span class="l-es">`). **Do not copy that.** The real site uses the existing locale routes (`/` and `/es/`) and `landing/src/i18n/messages/{en,es}.ts`.
- Mode keys in the mock: `pacto-mode`, `pacto-lang`, `pacto-font`. **Do not copy those either.** Use the existing keys in `landing/src/scripts/theme.ts` (`pacto_landing_theme`) and `BaseLayout.astro` (`pacto_landing_lang`).

## Deltas: build this, not the literal mock

1. **Typography is locked.** Display/headlines: **Bricolage Grotesque** (sentence case, weight 800, letter-spacing `-0.035em`, line-height `1.0`, size scale factor `0.74`, i.e. the `html[data-font="bricolage"]` rule). Body/UI: **Manrope**. Micro-labels, eyebrows, pills: **DM Mono**.
   - Delete the `[data-type-switch]` pill (bottom-left "Type" review tool), its CSS, its JS, and the `data-font` / `pacto-font` logic.
   - Load only Bricolage Grotesque, Manrope and DM Mono. Remove League Gothic, Fraunces, Instrument Serif imports and the `fraunces` / `instrument` / `manrope` / `league` font rules.
2. **Trust section gets a blog callout (not in this mock).** At the bottom of "Trust is a structure, not a slogan." add a callout with a link: EN "Learn more at our blog", ES "Conoce más en nuestro blog", pointing to the locale-aware `/blog/` route.
3. **Demo video placeholder (not in this mock).** Inside **Features**, between the section heading and the feature grid, add a 16:9 placeholder with a centred play icon (the existing hosted site already has `.video-placeholder` with `featuresVideoAria`). Style it for light and dark so a real video or embed can drop in later without layout change.
4. **Downloads:** only **macOS (Apple Silicon)**, **Windows**, **Linux**. No macOS Intel anywhere (cards, "show all downloads" list, OS detection label). The mock's static `releases/latest` hrefs are placeholders: keep the real manifest-driven logic from `landing/src/scripts/platform.ts`.
5. **Wargame and Blog** are not in the top nav. They live in the footer "Elsewhere" column and the Resources section (and at the end of How it Works). Blog gets one extra link in Trust (item 2).
6. **App mocks** (hero, what-is-pacto, download) are illustrative HTML/CSS in the mock. Implement them as Astro components with text pulled from i18n (EN + Colombian ES), not images.

## Dark mode palette (locked)

| Band | Light mode | Dark mode |
| --- | --- | --- |
| Paper bands (Hero, What is Pacto, Features, FAQ) | `#EEF1F4` / `#DCE6E8` | lifted ink-blue `#222B37` |
| Night Watch bands (Problem, Values, Download, header, footer) | `#0E1418` / `#0A0E10` | same |
| Slate bands (Three moves, Trust, Resources) | `#1B1F24` / `#15181C` | `#151A20` / `#1B2128` |
| Accents | amber `#F2B45E`, Slate blue `#7AA3FF`, crimson `#DE3053` | crimson lightens to `#FF5A7A` / `#FF8BA0` for AA |

All text/background pairs must reach WCAG AA (4.5:1). `assets/site.css` (`html[data-mode="dark"]` block near the end) is the source of truth for exact values.
