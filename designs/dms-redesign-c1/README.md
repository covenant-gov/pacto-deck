# DMs Redesign (Phase C1) — Reference Prototype (Hybrid sidebar)

This folder holds a self-contained HTML prototype from the OpenDesign project **Pacto DMs Redesign (Phase C1)** (project id `pacto-dms-redesign-c1`, workspace Pacto → Team Projects). It builds on the [rebrand + nav refactor](../rebrand-nav-refactor/) (layout C): top bar, squad rail, five themes (Slate default), fonts and tokens are unchanged.

## How to view

Download `index.html` and open it in a browser. It is a single file (fonts load from Google Fonts).

Open it in the browser via [this live preview](https://raw.githack.com/covenant-gov/pacto-deck/main/designs/dms-redesign-c1/index.html).

## How to read this file

This is a **reference**, not an exact specification of what to ship.

- The "Pacto" wordmark is a placeholder, not the final logo.
- Finer visual details, demo copy, names and balances can be ignored. Focus on structure, controls, states and the rules below.
- The left panel (theme list, screen list) is prototype chrome and is not part of the app.
- Demo data only. No real keys, seed phrases or addresses.

## Decisions (2026-12-09)

1. **Sidebar: the Hybrid.** Friends / Requests / Pending tabs, collapsible Pinned and Friends sections, a "Message requests" entry, and search that covers every bucket. Variants A (sectioned list), B (tabs), C (filter chips) and D (requests row) were explored and dropped.
2. **Who can message me:** Everyone. Strangers land in Requests (default). Other options stay in Settings → Privacy.
3. **Likely spam:** a collapsed tier inside Requests. Never badges, auto-deletes after 30 days.
4. **Accepting:** an Accept button, and replying also accepts.
5. **Top-bar DMs badge:** counts Friends unread, plus a muted dot when Known requests or squad invites wait. Unknown and spam never badge.
6. **Pins:** up to 5, synced across devices, friends only, with a real push-pin icon (lucide `pin` / `pin-off`).
7. **Tab names:** Friends / Requests / Pending.
8. **Report spam:** local only (block and hide). Nothing is published to Nostr.
9. **Repeated wallet requests:** no resend while one is pending; Remind after a cooldown.
10. Last-message preview and time on rows needs a new store and is a separate, late work item.

## Screens in the prototype

1. Friends (the Hybrid sidebar with a DM thread)
2. Request inbox (trust tiers, squad invites, bulk actions, preview pane)
3. Thread menu (pin, nickname, copy npub, wallet, profile, notifications, mute, block, delete)
4. Composer (attach, emoji / stickers / GIF, mentions, reply preview, message actions)
5. DM wallet (expanded money panel)
6. Wallet requests (sender and receiver, grouped ×N card, Remind)
7. Rationale (decisions, research with sources, what the rebrand cut and what is restored)

Related: pacto-app epic #594 (rebrand + nav refactor), #600 (DMs view), #606 (DM wallet).
