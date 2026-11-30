---
name: ALBE · Una idea que se expande
---

# Design

## World
Serious editorial portfolio read by scrolling. The brand bubble is the only living element: translucent glass bubbles drift in the hero (canvas, they move away from the pointer and pop on tap), a single bubble grows through the five process stages and is crowned at the manual, and a few fuller bubbles float behind the contact close. Hand-drawn crown and four-point spark are the only line ornaments. Replaced the "flight over pink clouds" world on 30-nov-2026 because the client found it childish.

## Color
| Token | Hex | Role |
|---|---|---|
| `--carbon` | #383338 | Dominant ground: hero, ribbon, process, top bar |
| `--carbon-deep` | #2C282C | Footer |
| `--marfil` | #F5EFE8 | Reading fields (manifesto, about), text on dark, light button |
| `--suave` | #E9B9C8 | Services field |
| `--salvia` | #A6A38D | Method field |
| `--malva` | #D88FA9 | Contact drench, brush underline, bubbles, active marks. Never small text |
| `--malva-deep` | #B76D88 | Bubble shading, link underline, spark |
| `--ink-2` | #4C444A | Secondary text on marfil/suave |
| `--on-dark-2` | marfil 74% | Secondary text on carbón |

Field rhythm: carbón hero → suave services (rounded top lip over the hero) → marfil short manifesto → carbón ribbon + process → salvia method → marfil about → malva contact → carbón-deep footer.

## Type
- Display: Recoleta (brand), served with Fraunces `SOFT 100, WONK 0` until Recoleta is licensed. h2 `clamp(2.5rem, 6.4vw, 5.6rem)` weight ~620, tracking −0.028em, line-height 1.02, `padding-block: .06em` so descenders never clip.
- Text: Poppins 300–600, 1rem/1.65.
- Emphasis: never colored italic; brush underline (`em` with a malva strip; marfil strip on the malva contact).

## Components
- **Top bar** (`.top`): transparent over hero, carbón 90% + blur once scrolled, hides on scroll down. Desktop links with malva underline for the active section; phone: burger → full-screen carbón menu revealed with a circular clip.
- **Hero** (`.hero`): canvas bubbles (`js/bubbles.js`), centered light wordmark, promise "de la idea → a la identidad", light pill + outline pill.
- **Manifesto** (`.manifest__text`): words light up with scroll.
- **Services** (`.paths`): 2×2 blocks (1 column on phone), all closed at load. Tapping a block expands its glossy bubble (`clip-path` circle from the bubble) into a carbón panel with the description, a service-specific WhatsApp link and a close button.
- **Ribbon** (`.ribbon`): slow marquee of deliverables with tiny glossy bubbles.
- **Process** (`.orb` + `.stage`): sticky glass bubble scaling .42→.96 per stage, satellites appear, crown at stage 5. Phone: sticky strip at the top edge (top bar hides while reading it).
- **Method** (`.steps`): five steps on a line that draws in; last node is the crown.
- **About**: 3:4 photo (img/albe-photo*.webp, 768 px source, never upscaled), training line, bio, tone words with bubble bullets.
- **Contact**: big title, carbón WhatsApp pill, Instagram, email with copy button, live Colombia time.
- **WhatsApp bubble** (`.wa-float`): fixed bottom-right, hides when contact is on screen.

## Motion
Intro ≈1.3 s (wordmark + rising bubbles, first home visit per session). Hero sequence: wordmark, lead, "de la idea", arrow draws, "identidad", underline, buttons (~1.6 s). Sections rise 28 px with exponential ease-out. `prefers-reduced-motion`: everything static and visible, bubbles drawn once.

## Spacing
Gutter `clamp(16px, 5vw, 72px)`, max width 1240px, section padding `clamp(5.5rem, 12vw, 10rem)`. Touch targets ≥44px.
