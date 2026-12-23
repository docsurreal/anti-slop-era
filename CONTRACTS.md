# Optional typed contracts

Anti-Slop Era remains a standalone, human- and agent-readable skill. These optional TypeScript declarations and JSON Schemas support developers who consume the existing registries programmatically; no installation is needed for normal design use.

## Contracts

| Data | JSON Schema | TypeScript export |
|---|---|---|
| Historical references | [reference-collections.schema.json](./schemas/reference-collections.schema.json) | `ReferenceRegistry`, `ReferenceCollection` |
| Production dimensions | [format-registry.schema.json](./schemas/format-registry.schema.json) | `FormatRegistry`, `PrintFormat`, `SocialFormat` |
| Visual critique rubric | [anti-slop-rubric.schema.json](./schemas/anti-slop-rubric.schema.json) | `CritiqueRubric`, `DesignTell` |
| Scored critique result | [critique-result.schema.json](./schemas/critique-result.schema.json) | `CritiqueResult`, `CritiqueFinding` |
| Research evidence | [research-record.schema.json](./schemas/research-record.schema.json) | `ResearchRecord` |
| Creative brief (optional new shape) | [design-brief.schema.json](./schemas/design-brief.schema.json) | `DesignBrief` |

## Use

```ts
import type { DesignBrief, CritiqueResult } from "./types/index";

const brief: DesignBrief = {
  purpose: "Exhibition poster",
  audience: "Gallery visitors",
  required_copy: ["WAVE / FORM"],
  format: { width: 18, height: 24, unit: "in" },
  output: "Editable HTML",
};
```

TypeScript declarations are compile-time assistance. JSON data entering an application must be validated at runtime using an appropriate Draft 2020-12 validator; a type assertion alone does not validate data. Use `CritiqueResult` only after actual inspection supports a scored verdict. If inspection is unavailable, follow the existing skill's unverified response guidance without fabricating a score. The brief is an optional interoperability shape, not a replacement for the human's actual brief.

Schemas enforce structural requirements and selected constraints (e.g. positive dimensions, enumerated statuses, nonempty finding fields, nonnegative score). They do not validate source authenticity, rights, safe-area correctness, print specifications, mathematical ratio equivalence, score totals or verdict correspondence, visual quality or human approval. Those checks remain in the appropriate skill or consumer. URL format checking depends on validator support; a simple absolute URI pattern also rejects obvious malformed values. Keep schemas and TypeScript exports aligned when evolving the source data.

## Development checks

The repository does not vendor or require dependencies for readers. Developers can run these optional checks with their own tooling:

```sh
python -m pip install jsonschema
python tests/validate_contracts.py
npx --package=typescript tsc --noEmit --strict --target ES2022 --module commonjs tests/typecheck.ts
```

The validation script checks the three original registry documents, positive examples for the three optional output/input shapes and nine intentionally invalid examples. TypeScript fixtures include expected compile-time errors. No API, runtime application, MCP server or publishing mechanism has been introduced.
