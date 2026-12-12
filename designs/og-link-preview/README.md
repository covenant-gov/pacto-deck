# Open Graph link preview (og-image) — Reference Prototype

This folder holds a self-contained HTML board from the OpenDesign project **Pacto OG Link Preview** (project id `pacto-og-link-preview`, workspace Pacto → Team Projects). It redesigns the 1200×630 social card (`og-image.jpg`) that Signal, X, Discord, Slack and others show when someone shares `https://covenant-gov.github.io/pacto-app/`. The live card is still the old purple "pacto / Private. Encrypted. Yours." image.

## How to view

Open it in the browser via [this live preview](https://raw.githack.com/covenant-gov/pacto-deck/main/designs/og-link-preview/index.html), or download `index.html` (single file; fonts load from Google Fonts).

Append `?card=a` (or `b`, `c`, `d`, `a-es`) to the URL to see one card at true 1200×630 with nothing else on the page.

## What is in it

1. Before / After against the live card, with the brand tokens.
2. Four 1200×630 variants (A Editorial Hero, B Product Split, C Minimal Emblem, D Pillar Grid) with toggleable safe-zone overlays.
3. Small-size legibility check at 270 / 150 / 90 px.
4. Realistic Signal (dark), X `summary_large_image`, Discord and Slack preview frames.
5. Spec and export notes, EN + ES, and cache busting.

**Recommended: A, Editorial Hero.** B, C and D stay as alternatives.

## Rendered candidates

`export/` has real 1200×630 JPG renders of each card (all under 110 KB): `og-a.jpg`, `og-b.jpg`, `og-c.jpg`, `og-d.jpg`, and `og-a-es.jpg` (Spanish version of A). They are rendered straight from the HTML with the site's fonts, so they can be used as the starting point for `landing/public/assets/og-image.jpg` and `og-image-es.jpg`. Re-render from `?card=` if copy changes.

## How to read this file

This is a **reference**, not a final asset spec.

- The hands mark is the vector from `static/symbol-pacto.svg` in pacto-app. The "Pacto" wordmark is set in Bricolage Grotesque, matching the site.
- The mock app shell in variant B is illustrative: demo names and numbers only.
- Messenger frames are mock-ups, not real screenshots.
