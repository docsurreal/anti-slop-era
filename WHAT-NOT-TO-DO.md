# What Not to Do

A negative-design critique guide for human designers and AI agents. The companion [anti-slop-rubric.json](./anti-slop-rubric.json) preserves the user-supplied Claude rubric (version 2.0), including its definitions, weights, exceptions, fixes and structured output. This guide explains how to apply it within Anti-Slop Era.

## Core test

Visual work where default output stands in for decisions. It looks finished at a glance, but on inspection nothing was chosen for this subject, this audience, or this message.

Swap in a different subject, brand, or event. If the piece still works unchanged, it is probably slop.

The test is a prompt for judgment, especially for posters and editorial work. Reusable UI conventions, brand systems, deliberate abstraction and functional templates may legitimately work across subjects. AI use, a particular style, a polished finish or a rough human aesthetic is not evidence of slop by itself.

## What to avoid

### All media

| Avoid | What to inspect | When it is intentional | Corrective action | Weight |
|---|---|---|---|---|
| Everything Shouts | Every area has the same detail, contrast, and saturation. Squint and no single element comes forward. | All-over pattern or deliberate density with a controlled rhythm. | Pick one dominant element. Make everything else smaller, quieter, or gone. | 3 |
| Detail Without Information | Particles, sparks, swirls, floating shapes, circuit lines, or ornament that could be deleted without losing meaning. | Ornament drawn from the subject, culture, or period being referenced. | Delete each element in turn. Restore only what is missed. | 3 |
| First-Idea Symbolism | Glowing brains, lightbulbs, robot handshakes, lone figures facing a huge glowing horizon, hands reaching toward light. | The cliche is being subverted or parodied. | Use an object, place, or moment that belongs only to this subject. | 2 |
| Unchosen Color | Teal and orange, purple-to-blue neon on near-black, or cream with sage or terracotta, with no link to the subject. | Existing brand colors, or a palette with a reason someone can state. | Sample color from real source material, then limit it and give each color a job. | 1 |
| Style Soup | Conflicting rendering styles, line weights, or eras in one piece, such as a photoreal face, vector icons, and a watercolor background. | Collage or mixed media where the clash is the concept. | Commit to one rendering language and redraw or remove whatever breaks it. | 2 |

### Art and image-making

| Avoid | What to inspect | When it is intentional | Corrective action | Weight |
|---|---|---|---|---|
| Light From Nowhere | Rim light, glow, or golden haze with no source, shadows that disagree, or objects that cast none. | Flat, graphic, or surreal work that sets its own lighting rules and keeps them. | Choose a light source and make every shadow answer to it. | 2 |
| Everything Is the Same Material | Skin, cloth, metal, and wood share one smooth, airbrushed finish. | Intentional vinyl, airbrush, or toy aesthetics. | Vary edge, grain, and reflectivity by material. Leave visible marks. | 2 |
| Broken Construction | Merged fingers, straps that go nowhere, jewelry fused to skin, architecture that cannot stand, patterns that melt at the edges. | Consistent, purposeful distortion, as in surrealism or cubism. | Zoom to 200 percent, trace every object from end to end, and redraw what fails. | 3 |
| Vacant Subject | A symmetrical, idealized face with a neutral stare, centered and posed, doing nothing in particular. | Iconic, devotional, or fashion portraiture where stillness is the point. | Give the subject an action, a flaw, a specific place, or a reason to be there. | 2 |

### Posters and print

| Avoid | What to inspect | When it is intentional | Corrective action | Weight |
|---|---|---|---|---|
| Almost-Text | Warped letters, misspellings, fake fine print, or invented logos, dates, and sponsors. | Asemic or abstract lettering that is clearly not meant to be read. | Set all copy as live type and proofread every word against the brief. | 3 |
| Fails at Distance | At thumbnail size, you cannot tell what it is for or find the title. | Work built to reward close viewing that still has a strong silhouette from afar. | Design at thumbnail size first. Order the information as what, when, where, then the rest. | 3 |
| Type Pasted on Picture | A headline dropped over a finished image and rescued with a glow, outline, or dark gradient. | A deliberate caption or overprint approach with solid contrast. | Reserve space for type from the first sketch, or let type become the image. | 2 |
| Default Display Type | Tall condensed sans or faux brush script with stock spacing and no connection to the subject. | Condensed type chosen for long words, narrow formats, or a real historical reference. | Choose type for its voice, then kern it, scale it hard, or draw it. | 1 |

### Graphic and interface design

| Avoid | What to inspect | When it is intentional | Corrective action | Weight |
|---|---|---|---|---|
| Template Skeleton | Centered headline, subline, three equal icon cards, divider, repeat, whatever the content is. | Familiar UI patterns that help people complete a task. | Rank the content first, then give the most important item visibly more space. | 2 |
| Badge and Icon Confetti | Pills, seals, sparkles, emoji bullets, or an icon beside every line, none of which adds meaning. | Icons that aid recognition, status, or navigation. | Keep a badge only if removing it loses a fact. | 2 |
| One Treatment for Everything | The same corner radius, shadow, padding, and card on every element. | A documented design system with clear hierarchy inside it. | Use spacing and scale to show relationships. Save containers for things that need containing. | 1 |
| Fake Substance | Invented statistics, testimonials, or charts with no data, plus slogans that fit any company. | Clearly labeled placeholder content in a draft. | Use real facts, or leave the space empty until you have them. | 3 |

## How to critique a piece

1. Identify its intended medium and purpose. Use shared tells plus one primary medium for scoring. For a hybrid artifact, explain the primary classification and discuss other issues qualitatively.
2. Inspect the actual work at full, thumbnail and intended delivery scale as appropriate. If the rendered work is unavailable, mark visual inspection unverified; do not give a clear verdict based on missing evidence.
3. Locate observable issues precisely. State the evidence, why it impairs the brief and whether a deliberate exception applies. Give zero points to justified exceptions. Count a tell once per assessed piece, and avoid scoring the same underlying defect twice.
4. Apply the supplied weights and verdict bands below. A score is a qualitative editing aid; it is not a validated AI detector or standalone certification of quality.
5. Identify the strongest design decision worth preserving and the most consequential first fix. When authorized to revise, apply the correction, then inspect again. Respect the human's artwork and approval.

| Weight | Points |
|---|---|
| Strong | 3 |
| Moderate | 2 |
| Weak | 1 |

| Total | Rubric verdict |
|---|---|
| 0–3 | clear |
| 4–7 | needs_editing |
| 8 or higher | slop |

Weak tells alone cannot produce a slop verdict; cap it at needs_editing. Do not invent findings or penalize justified stylistic choices. Print, factual accuracy, accessibility, licensing and other production failures are separate acceptance checks even if a numerical score is low.

## Agent output

Use the JSON rubric's output format for a requested critique when the actual piece can be inspected. Include an explicit inspection limitation alongside it whenever needed. If inspection is unavailable, return unverified rather than inventing a numerical result.

Example (fictional observation):

```json
{
  "medium": "poster",
  "score": 3,
  "verdict": "clear",
  "findings": [
    {
      "tell_id": "almost_text",
      "location": "bottom event information",
      "evidence": "Venue name includes a misspelling relative to the approved brief.",
      "fix": "Correct the copy and proofread against the brief."
    }
  ],
  "strongest_choice": "The focal illustration supports the event theme.",
  "first_fix": "Correct the venue name before delivery."
}
```

The example meets the supplied numerical clear band but still fails the separate copy-accuracy requirement until corrected. A low score does not authorize release of a defective design.

## Relationship to the skill

[DESIGN-FUNDAMENTALS.md](./DESIGN-FUNDAMENTALS.md) describes positive design practice. [SKILL.md](./SKILL.md) defines the workflow. This rubric helps the agent identify, explain and correct undesirable outcomes. User direction, purpose and evidence take precedence over stylistic assumptions.
