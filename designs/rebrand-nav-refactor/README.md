# Pacto Rebrand + Nav Refactor — Reference Prototype (layout C)

This folder holds a self-contained HTML prototype from the OpenDesign project **Pacto Rebrand + Nav Refactor** (project id `pacto-rebrand-nav-refactor-b763`, workspace Pacto → Team Projects).

## How to view

Download `index.html` and open it in a browser. It is a single file (fonts load from Google Fonts).

Open it in the browser via [this live preview](https://raw.githack.com/covenant-gov/pacto-deck/main/designs/rebrand-nav-refactor/index.html).

## How to read this file

This is a **reference**, not an exact specification of what to ship.

- The prototype is the agreed **layout C**. Earlier layout variants (A, B, D, E) were removed; they are summarized under "Alternatives considered" on the *Nav rationale* screen.
- The "Pacto" wordmark at the top of the rail is a placeholder, not the final logo.
- Finer visual details (exact spacing, demo copy, icons) can be ignored. Focus on structure, navigation, features and the tokens.
- The left panel (theme list, screen list) is prototype chrome and is not part of the app.

## Decisions captured in the prototype

- **Layout C — icons on top, squads everywhere.** DMs (bubble), Squads (two silhouettes) and Commons (globe) are icon-only buttons at the left of the top bar, in that order, with tooltips and ⌘1 / ⌘2 / ⌘3.
- **Squad rail in every space.** Squad avatars plus a single "+" (new or join squad). Nothing else lives in the rail.
- **Top bar:** space icons, breadcrumb, Wargame chip, ⌘K search, Catch up bell, avatar menu.
- **Inbox, search and history** move into ⌘K and the Catch up drawer. **Settings and Lock** live in the avatar menu. **No balance pill.**
- **Squad sidebar** has a Govern section (Overview, Proposals, Treasury, Crew). **Live / Wargame** sits in the squad header.
- **Catch up** is a right-side drawer with actions in place.
- **Five themes** on shared `--p-*` tokens, **Slate is the default**. Type is Manrope + DM Mono.
- **Wallet rules:** fiat next to ETH, Sepolia visible, Anvil hidden in release builds, exports only in Security & Backup, simple DM wallet.
- The old "P" tile in the rail (which clashed with the Pacto Core "P" squad avatar) is replaced by a wordmark.

## Screens in the prototype

1. DMs
2. Squads (channel view)
3. Squads (governance: Overview / Proposals / Treasury / Crew)
4. Commons
5. Catch up drawer
6. Profile
7. Wallet
8. Send
9. Receive
10. DM wallet
11. Security & Backup
12. Nav rationale

Demo balances, addresses, QR codes and fiat values are placeholders. The prototype does not contain real seed phrases or private keys.
