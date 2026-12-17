# Commons tags redesign · v1 (design reference)

Approved design for replacing Pacto's hardcoded Commons topics with Nostr user-created `t` hashtags only.
Grounded in `covenant-gov/pacto-app` `main` @ `161adf3b`. Implementation is tracked by the Commons tags epic in `covenant-gov/pacto-app`.

## Locked: pill style Option B (plain `#tag`)

The user chose **Option B**: simple, normal hashtag pills. Option A (20px dither circle + `#` icon) is **rejected** and kept in the prototype only for comparison.

Option B pill:
- No dither circle and no icon on tag pills.
- One `#` prefix in **DM Mono**, weight 500, coloured `var(--brand-hover)`, then the lowercase slug in **Manrope**, `0.8125rem`, weight 600, `letter-spacing: .02em`.
- Pill: `border-radius: 999px`, `1px solid var(--border-subtle)`, background `var(--bg-elevated)`, hover `var(--bg-hover)`, padding `4px 12px`, `min-height: 30px`, label colour `var(--text-secondary)` (hover/followed/active: `var(--text-primary)`).
- `--brand-hover` is used for the `#` (instead of `--brand`) because `--brand` on the followed-tag tint drops below 4.5:1 in Slate, Harbor Fog and Brine. With `--brand-hover` every state passes WCAG AA in all five themes (`slate`, `fog`, `nightwatch`, `trench`, `brine`).
- Followed tags: `border-color: var(--brand-line)`, background `var(--brand-soft)`, label `var(--text-primary)`, plus a small filled bookmark icon (`var(--brand)`, 11px) after the slug.
- Selected filter: `border-color: var(--brand)` + `box-shadow: inset 0 0 0 1px var(--brand)`.
- Placeholder: `1.5px dashed var(--border)`, transparent background, `var(--text-muted)`, DM Mono 500; hover: border `var(--brand)`, background `var(--brand-soft)`.
- `TopicArt` dither art stays only on broadcast card covers and squad/personal avatars.

## Prototype chrome (do NOT implement)

- The dark **review controls bar** at the top (Theme / Lang / Pill / State / Reset) exists only to review the prototype.
- The **"Pill style · A vs B" comparison section** and the notes under it are review-only.
- The left rail and top nav are a simplified shell mock, not a spec.

## Locked behaviour

1. **No hardcoded tags.** Remove all 20 featured topics, ~102 child tags, category grouping and category filtering. Only Nostr `t` hashtags exist.
2. **Populated Commons Explorer tag bar.** Order: followed tags (kind 10015, list order) → Heating up (`commons_trending_tags`, rank order) → tags on active cached broadcasts (by number of broadcasts desc, then newest broadcast desc, then slug asc). Deduplicate by normalized slug; hide muted tags (kind 10000) and reserved `#new`. Cap 40 tags. Show at most two rows, then `Show all (N)` / `Show less` (`N` = total tags in the capped bar). No counts on pills. Legend under the bar when followed tags are present. Clicking a pill opens Broadcasts filtered by that tag.
3. **Empty state.** When the bar has zero visible tags (none exist, or all muted): one dashed `#tag` (EN) / `#etiqueta` (ES) pill with inline hint. Clicking the pill or the link opens the personal Broadcast composer with the tag input focused. The placeholder is replaced as soon as one visible tag exists.
4. **Keep:** Featured Broadcast, Events, Map, Squads recruiting tiles; Settings → Muted tags and Bundles; 1–5 author tags per broadcast.
5. **Remove:** Newcomers (picker + area), the `+` category browser in the tag picker (`CommonsTagMenu`), Settings → Hidden categories.
6. **Tag picker:** free typing with `Use #<slug>`, inline validation, suggestions only from Following and Heating up, `…` Follow/Mute menu on selected tags.

## Copy

| Key purpose | EN | ES (Colombian) |
|---|---|---|
| Placeholder pill | `#tag` | `#etiqueta` |
| Placeholder hint | `Placeholder · your first tag replaces it.` | `Marcador · tu primera etiqueta lo reemplaza.` |
| Placeholder link | `Create the first tag` | `Crea la primera etiqueta` |
| Placeholder tooltip | `Placeholder. Your first tag replaces it.` | `Marcador. Tu primera etiqueta lo reemplaza.` |
| Overflow toggle | `Show all ({n})` / `Show less` | `Ver todas ({n})` / `Ver menos` |
| Followed legend | `Following` · `Others are heating up or on live broadcasts` | `Siguiendo` · `Las demás están en auge o en transmisiones activas` |
| Picker groups | `Following` / `Heating up` | `Siguiendo` / `En auge` |
| Picker "use" | `Use #{tag}` · `new tag` | `Usar #{tag}` · `etiqueta nueva` |
| Picker empty | `No tags on your client yet. Type one to create it, e.g. #mutual_aid.` | `Aún no hay etiquetas en tu cliente. Escribe una para crearla, p. ej. #ayuda_mutua.` |
| Picker hint | `Tags are public Nostr hashtags. Anyone can create one by using it.` | `Las etiquetas son hashtags públicos de Nostr. Cualquiera puede crear una al usarla.` |
| Invalid tag | `Letters, numbers and _ only, up to 32 characters.` | `Solo letras, números y _, hasta 32 caracteres.` |

## Files

- `index.html`: interactive prototype (Option B default). Query params: `?theme=fog|slate|nightwatch&lang=en|es&pill=a|b&state=empty|populated&composer=1`.
- `screenshots/commons-tags-empty-harbor.png`, `commons-tags-empty-slate.png`: empty placeholder state.
- `screenshots/commons-tags-comparison-harbor.png`, `commons-tags-comparison-slate.png`: populated bar + A/B comparison (A rejected).
- `screenshots/commons-tags-composer-slate.png`: composer opened from the placeholder.
- `screenshots/extra-nightwatch-populated-es.png`: Night Watch, Spanish, Option B.
- `screenshots/extra-composer-populated-fog.png`: picker with selected tags and Following / Heating up suggestions, Harbor Fog, Option B.
