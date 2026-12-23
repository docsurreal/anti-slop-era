# ANTI-SLOP ERA

**Intentional poster design for humans and AI agents.** Developed by Doc Surreal.

Anti-Slop Era is a portable design skill for creating posters, flyers and print pieces with a clear purpose, historical literacy, original composition and human creative authority. No software installation is required; an agent needs appropriate research and design capabilities.

## For designers

1. Browse the [historical poster and print guide](./POSTER-HISTORY.md) by era, movement, medium and cultural tradition.
2. Collect artwork and references, clarify the audience, exact copy, format and desired output.
3. Give the agent the repository and brief using the prompt below.
4. Review the proposed direction and final artwork. Request changes as needed.

```text
Read https://github.com/docsurreal/anti-slop-era/blob/main/SKILL.md and its reference-collections.json. Apply the methodology to my brief and artwork. Research relevant historical objects, preserve my supplied assets, explain the design direction, and audit the result. Ask for my direction when material choices are unresolved. I retain final approval.
```

## For agents

Read [SKILL.md](./SKILL.md) and the [machine-readable reference registry](./reference-collections.json). Use official object records and the documented access paths. If APIs or images are unavailable, report limitations and use accessible collection records or supplied references. No API credentials are required to use the skill itself.

## Research library

[Poster History & Style Guide](./POSTER-HISTORY.md) provides human-facing discovery paths from historical lithography and Art Nouveau to modernism, community print, counterculture and contemporary design. Use source records to build a reference set; check item-level rights before reproducing imagery.

## What not to do

[What Not to Do](./WHAT-NOT-TO-DO.md) provides an evidence-based critique guide covering art, posters and graphic design, with specific visual failure patterns, exceptions and corrective actions. Agents can load the [machine-readable critique rubric](./anti-slop-rubric.json). The scoring is a design editing heuristic, not proof of AI use.

## Visual design fundamentals

[Design Fundamentals](./DESIGN-FUNDAMENTALS.md) provides human and agent guidance for visual hierarchy, typography, visual weight, grids, spacing, padding, margins, icon selection and accessibility. It includes official links to icon libraries and design learning resources. Apply these principles to the subject and medium.

## Production formats

Use the [production format guide](./FORMAT-GUIDE.md) to choose print trim sizes, social canvases and safe-zone practices. Agents can read [format-registry.json](./format-registry.json) for structured dimensions and source status. Confirm current printer and platform requirements for the intended output.

## Optional typed contracts

Developers can use [JSON Schema and TypeScript contracts](./CONTRACTS.md) for the existing registries, critique outputs, research records and optional creative briefs. The core Markdown skill remains installation-free.

## Project files

- [SKILL.md](./SKILL.md) — reusable design and audit instructions.
- [reference-collections.json](./reference-collections.json) — source registry for research.
- [POSTER-HISTORY.md](./POSTER-HISTORY.md) — chronological, human-facing style guide.
- [WHAT-NOT-TO-DO.md](./WHAT-NOT-TO-DO.md) — negative-design critique and corrections.
- [anti-slop-rubric.json](./anti-slop-rubric.json) — supplied structured inspection rubric.
- [DESIGN-FUNDAMENTALS.md](./DESIGN-FUNDAMENTALS.md) — design principles, spacing, type and icon resources.
- [FORMAT-GUIDE.md](./FORMAT-GUIDE.md) — human-readable print and social media dimensions.
- [format-registry.json](./format-registry.json) — machine-readable production presets.
- [CONTRACTS.md](./CONTRACTS.md) — optional machine-validation and TypeScript documentation.
- [types/index.ts](./types/index.ts) — compile-time types.
- [schemas/](./schemas/) — runtime JSON validation schemas.
- [REPORT.md](./REPORT.md) — user stories, critique, evidence and validation status.
- [CHANGELOG.md](./CHANGELOG.md) — documented changes.

## Status

Public build v1.7.0. The instructions and source registry are provided for evaluation. Review the report for what has been tested. Rights to referenced third-party artwork remain governed by their respective terms; reference links are not reproduction licenses. No project-wide license has been declared.
