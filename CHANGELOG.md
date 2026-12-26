# Changelog

## 1.7.0 — 2026-12-26
- Added optional TypeScript declarations and six JSON Schema contracts, including an optional design brief and structured output records.
- Added developer documentation and positive/negative schema and compile-time fixtures.
- Tested structural validation against the existing registries and verified strict TypeScript compilation. No source registry changes or runtime dependency added.
- Validation: six schemas and six positive fixtures passed; nine invalid fixtures were rejected. Strict TypeScript compilation and independent @critic PASS were reported at reviewed head `0e1df8e79ad321328a47d46876e8c80235e1073e`.
- Merged PR [#1](https://github.com/docsurreal/anti-slop-era/pull/1) into `main` on 2026-12-26 (`e87cf26c8288e9de732bae8bbe7f99999071b474`).

## 1.6.0 — 2026-12-22
- Added WHAT-NOT-TO-DO.md, the human-facing negative-design and correction guide.
- Preserved the supplied Claude rubric as anti-slop-rubric.json, revision 2.0, with 17 categorized tells, weights, exceptions and structured critique output.
- Integrated evidence-based scoring with the design skill; added guidance on missing renders, duplicate defects, intentional exceptions and separate production checks.
- Linked both files from README and recorded validation limits.

## 1.5.0 — 2026-12-22
- Added Design Fundamentals for visual hierarchy, typographic weight, grids, spacing, padding, and icon selection.
- Linked six official icon libraries with license references and authoritative design-system and accessibility resources.
- Integrated the fundamentals into the agent's composition and audit instructions, and linked the guide from the human README.
- Documented scope and evidence limitations in the report.

## 1.4.0 — 2026-12-22
- Added print and social media production format registry and human-facing guide.
- Integrated format selection, artwork adaptation and placement-specific validation into the skill.
- Calculated trim pixels at 300 PPI from canonical print units and exact aspect ratios.
- Checked selected vendor guidance, preserved unverified presets with explicit status, and updated LinkedIn Page banner and YouTube safe-zone notes.
- Added verification evidence and limitations to REPORT.md.

## 1.3.0 — 2026-12-22
- Prepared initial public build with README, skill and machine-readable source registry.
- Connected the skill to the registry and aligned the geographic record field.
- Clarified designer direction selection and final approval.
- Added human-facing poster history and style guide for chronological and cultural reference discovery.
- Added user-story assessment, critic findings and validation plan.
- Recorded two independent first drafts, repository retrieval evidence, source integrity checks and remaining visual/human validation in REPORT.md.

## Earlier preparation (unpublished)
- 1.0.0: standalone poster skill and five reference collections.
- 1.2.0: expanded self-contained agent skill with nine collections, data access notes and research records.
