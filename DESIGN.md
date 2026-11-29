---
name: ALBE · Vuelo sobre nubes rosadas
---

# Design

## World
A flight over a pink cloud sea, seen from the nose of a plane (the plane never shows). The home is a map of the sky: the brand, the WhatsApp bubble button and five small title clouds (one per section). Choosing a cloud (or a nav/rail link) flies forward in ~0.5 s: a big canvas cloud parts while the panel blooms from the chosen cloud. Each section panel has 'Volver al cielo' and 'Siguiente'; hash routing keeps the browser back button working. Standing still hovers with a gentle bob. Live canvas sky (`js/sky.js`): rosa malva zenith, glow horizon, perspective deck of soft pink puffs, high side clouds and glossy brand bubbles. Hand-drawn crown and four-point sparkle are the only line ornaments.

## Color
| Token | Hex | Role |
|---|---|---|
| `--marfil` | #F5EFE8 | Page ground, lamp glass |
| `--suave` | #E9B9C8 | Committed field (services, contact), nav bloom |
| `--malva` | #D88FA9 | Wax bubbles, primary button, brush underline. Never small text |
| `--salvia` | #A6A38D | Second wax (≤20% of bubbles), method section field |
| `--carbon` | #383338 | Text, lamp base bands, ink button |
| `--carbon-soft` | #5B5259 | Secondary text on light grounds |
| `--glow` | #FFF8F5 | Lamp light center |

Strategy: committed. Rhythm of fields: ivory hero → charcoal base → ivory → rosa suave → ivory vessel → salvia → rosa suave → charcoal footer. Wavy SVG edges between fields (lamp glass contour).

## Type
- Display: Recoleta (brand), served with Fraunces `SOFT 100, WONK 0` as the free stand-in until Recoleta files are licensed and added as `@font-face` (the stack already lists "Recoleta" first). Weights 600–700, tracking −0.02 to −0.03em.
- Text: Poppins 400/500/600, 1rem/1.68.
- Emphasis: never colored italic; use the malva brush underline (`em` inside `.base__line`, `.contact__title`, or `.swoosh`).

## Components
- **Cloud panel** (`.cloud`): marfil-to-rosa vertical gradient, organic radius, puffy crest from layered `closest-side` radial gradients (`::before`), soft malva shadow below. Variants: `--quote`, `--about`, `--wide`, `--contact`.
- **Flight rail** (`.rail`): fixed right edge; track + fill, glossy bubble marker with spinning sparkle, one dot per stop (links). Active label always on desktop; on touch it appears for 1.7 s when the section changes.
- **Pick bubbles** (`.orb` + `.pick__item`): services and the five stages; tapping a bubble crossfades its detail. Pressed state = wax gloss.
- **Bubble button** (`.btn--wax`, `.btn--ink`), **nav bloom**, **WhatsApp bubble** (`.wa-float`): unchanged from the lamp era.

## Motion
Views swap with CSS classes (`is-in` blooms from scale .62 + blur with .16 s delay; `is-out` scales to 1.4 and fades in .3 s); the sky camera advances 5.5 units over 520 ms with a parting cloud. Panel children rise staggered. Escape returns to the map. Intro ≈1.2 s, first home entry per session. `prefers-reduced-motion`: no `fly` class, sections in normal flow, static sky.

## Spacing
Gutter `clamp(16px, 5vw, 72px)`, max width 1280px, section padding ~`clamp(5rem, 10vw, 8rem)`. Touch targets ≥48px.
