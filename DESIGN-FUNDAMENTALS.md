# Design Fundamentals

A practical study and execution guide for designers and AI agents. Use these principles alongside the brief, [SKILL.md](./SKILL.md), [poster history](./POSTER-HISTORY.md), and [production formats](./FORMAT-GUIDE.md).

## 1. Visual hierarchy

Hierarchy establishes what a viewer notices first, second and third. Begin with communication priorities, then assign form.

| Level | Example role | Design treatment |
|---|---|---|
| Primary | Main message, title or artwork | Strongest relevant scale, contrast, placement or visual weight |
| Secondary | Supporting title, date or key detail | Clearly separated size, weight or space |
| Tertiary | Venue, credits, instructions or legal copy | Readable, subordinate information |
| Action | Registration, download, visit or contact | Distinct placement and a clear call to action when required |

- Rank content before choosing type sizes. Test the reading order at thumbnail size and intended viewing distance.
- Use size, weight, color, contrast, position, isolation and negative space as complementary hierarchy tools.
- A large illustration can be the primary visual while a smaller headline provides the message. Avoid competing focal points unless the concept calls for them.
- Proximity establishes relationships. Repeated alignment establishes structure. Use dividers only when separation is needed.
- Apply critical details at the actual platform crop or print trim. Avoid generic filler.

## 2. Typography and visual weight

Visual weight is perceived prominence. It depends on size, density, contrast, shape, typeface, position and surrounding space. Font weight is only one contributing factor.

| CSS weight | Conventional name | Possible role |
|---|---|---|
| 300 | Light | Large display or quiet supporting text where legible |
| 400 | Regular | Body text and captions |
| 500 | Medium | Labels and supporting information |
| 600 | Semibold | Secondary emphasis or headings |
| 700 | Bold | Titles and important messages |
| 800–900 | Extra bold / black | Deliberate display emphasis |

Names and supported weights vary by typeface. Choose available font styles and confirm licensing; avoid synthetic weight when it harms typography. Default to one or two compatible families.

- Define type roles before selecting a scale. A suggested digital scale is 12, 14, 16, 20, 24, 32, 48 and 64 px; choose only the levels that serve the brief. Print type is sized in points at final dimensions and should be tested at reading distance.
- For body copy, start near 1.4–1.6 line-height, then adjust for typeface, measure and medium. Display titles may use closer leading if glyphs remain clear. Treat these as working starting points.
- Adjust tracking (overall letter spacing), kerning (individual letter pairs), leading (line spacing) and line length to improve readability. Do not overtrack paragraphs or force all caps into dense text.
- Balance letterforms visually; geometric alignment may require optical adjustment. Respect typeface personality and the historical context of the subject.
- Check font availability and actual output. Do not substitute a typeface silently if it is essential to a brand.

## 3. Grid, spacing, margin and padding

| Term | Meaning |
|---|---|
| Grid | Shared columns, guides or baseline relationships |
| Margin | Space around a layout or outside an element |
| Padding | Space inside an element between its content and edge |
| Gap / gutter | Space between adjacent elements or grid columns |
| Leading | Distance between lines of text |
| Negative space | Unoccupied area that supports balance, clarity and focus |
| Safe margin | Inset that protects critical content from trim or platform overlays |

- Choose a grid suited to purpose and medium. Align content to intentional guides while allowing deliberate asymmetry, overlap and optical correction.
- Establish a small spacing scale for consistency. Example digital scale (px): 4, 8, 12, 16, 24, 32, 48, 64, 96. These example values are flexible; use proportional or physical units for print. Keep related items closer than separate groups unless there is a deliberate visual reason.
- Suggested digital starting points: 8 px between closely related labels, 16 px inner padding for compact elements, 24–32 px between groups and 48–64 px between sections. Adjust for density, screen size, typography and composition.
- A print poster needs intentional outer margins and safe text placement. Verify trim, bleed and safe area with the printer using [FORMAT-GUIDE.md](./FORMAT-GUIDE.md).
- Avoid using identical gaps everywhere. Evaluate whitespace at final scale. Avoid adding containers solely to fill space.

## 4. Icon libraries

Use icons because they clarify navigation, communicate a meaningful category or support a concept. Posters and print may need custom pictograms, symbols or no icons at all. The following libraries provide reusable vector resources.

| Library | Best suited for | Asset license / source |
|---|---|---|
| [Lucide](https://lucide.dev/icons/) | Consistent outline UI and informational symbols | [ISC](https://lucide.dev/license/) |
| [Phosphor Icons](https://phosphoricons.com/) | Flexible icon weights for interfaces, diagrams and editorial uses | [MIT, core](https://github.com/phosphor-icons/core/blob/main/LICENSE) |
| [Heroicons](https://heroicons.com/) | Outline and solid interface icons | [MIT](https://heroicons.com/) |
| [Tabler Icons](https://tabler.io/icons) | Technical, dashboard and line icon work | [MIT, open-source icons](https://tabler.io/license) |
| [Material Symbols](https://fonts.google.com/icons) | Broad familiar interface symbols and variable icon styles | [Apache 2.0](https://developers.google.com/fonts/docs/material_symbols) |
| [Bootstrap Icons](https://icons.getbootstrap.com/) | General web and application symbols | [Project and license](https://icons.getbootstrap.com/) |

When using icons:
- Choose one coherent family unless a deliberate concept requires another approach. Match stroke weight, visual size, shape language, corner treatment and fill.
- Use actual named assets from an official library or approved source. Do not invent an icon identifier or embed an unknown remote icon.
- Prefer vector assets where suitable for sharp print and resizing. Retain source, asset name, library/version and license notice as required for the selected usage.
- Use accessible text labels for unfamiliar or functional symbols; give icon-only interactive controls accessible names. Decorative icons can be hidden from assistive technology.
- For digital interfaces, check WCAG contrast where applicable: essential icons and other required non-text graphics generally need 3:1 contrast with adjacent colors, and normal text generally needs 4.5:1 (large text 3:1). Follow the applicable exceptions and test actual colors. These web accessibility criteria are useful guidance for digital design, not a substitute for physical print legibility testing.
- Brand marks and trademark restrictions are distinct from library licenses. Verify rights before incorporating marks. Do not copy a distinctive pictogram system or an identifiable original poster arrangement.

## 5. Agent execution and audit

When applying these fundamentals:

1. Establish the communication priority and declare the intended focal point.
2. Define type roles, meaningful weights, grid, spacing and margins appropriate to the format.
3. Choose icons only if they serve the communication task; identify the source and license if used.
4. Create the requested composition. Preserve supplied artwork, exact approved content and brand assets.
5. Inspect the rendered result where possible, at thumbnail and delivery scale. Confirm hierarchy, readable contrast, coherent spacing, alignment, margins and icon consistency. Revise issues before delivery.
6. Provide a concise rationale, relevant sources, licensing notes and any inspection or production checks that remain unverified. The human selects the direction where needed and retains final approval.

## 6. Design learning and reference links

These established systems offer practical examples of foundations; adapt their principles to the subject rather than importing their visual identity into a poster.

| Topic | Resource |
|---|---|
| Typography, font roles and hierarchy | [Carbon typography type sets](https://www.carbondesignsystem.com/building-blocks/foundations/typography/type-sets) |
| Spacing scales and layout relationships | [Carbon spacing](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview) |
| Consistent spacing | [USWDS spacing units](https://designsystem.digital.gov/design-tokens/spacing-units/) |
| Typography, color and system consistency | [USWDS design tokens](https://designsystem.digital.gov/design-tokens/) |
| Clear communication and typographic identity | [GOV.UK typography](https://brand.design-system.service.gov.uk/typography/) · [GOV.UK Design System](https://design-system.service.gov.uk/) |
| Text contrast | [WCAG 2.2 contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum) |
| Icon contrast | [W3C icon contrast technique G207](https://www.w3.org/WAI/WCAG21/Techniques/general/G207) |
| Icon variants and variable weights | [Google Material Symbols guide](https://developers.google.com/fonts/docs/material_symbols) |

Sources reviewed 2026-12-22. The suggested hierarchy, weights and numerical scales in this guide are design starting points, not mandatory settings. Adjust with evidence and human direction. Icon sources are linked, not bundled. No rendered asset or licensing compliance is claimed merely from reading these links.
