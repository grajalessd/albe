---
name: ALBE · La lámpara de ideas
---

# Design

## World
A lava lamp of ideas. Glossy pink bubbles rise, touch and fuse into one brand. Ivory lamp-light grounds, charcoal lamp base/cap bands, wax bubbles rendered live (WebGL metaballs, `js/lamp.js`). Hand-drawn crown and four-point sparkle are the only line ornaments. Organic blob contours; no cards, no pills.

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
- **Bubble button** (`.btn--wax`): malva radial gloss, organic radius that morphs on hover. `.btn--ink` charcoal variant for pink fields.
- **Nav bloom**: links and ES/EN show a rosa suave blob that blooms from 0.1 scale.
- **Wax panel** (`.svc__body`, `.step`): glossy organic blob with slow `wax` radius morph (14–16 s).
- **Process vessel**: sticky lamp; five stage bubbles join a central bubble as the visitor reads; crown + sparkle + "Tu marca, completa." on completion.
- **WhatsApp bubble** (`.wa-float`): fixed bottom-right, glossy malva, slow bob, tip bubble.

## Motion
Exponential ease-out `cubic-bezier(.16,1,.3,1)`. Bubbles rise slowly; merges are viscous. Reveals: headings rise with blur, orbs inflate, method steps drift in staggered. Language switch fades content. Intro only on first home entry per session. `prefers-reduced-motion` stops loops and renders lamps static.

## Spacing
Gutter `clamp(16px, 5vw, 72px)`, max width 1280px, section padding ~`clamp(5rem, 10vw, 8rem)`. Touch targets ≥48px.
