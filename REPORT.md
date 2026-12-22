# Anti-Slop Era | Public Build Assessment

Date: 2026-12-22. Version: 1.3.0.

## Human user story
As a graphic designer, artist or independent creator, I want my AI agent to access a public design skill containing historical references, established design principles and a critical evaluation process, so that I can produce intentional, original graphic design while maintaining creative control and avoiding generic AI aesthetics.

## Agent user story
As an AI design agent, I want access to the design skill and a machine-readable index of historical collections, so I can research, justify original design decisions, respect user artwork and deliver an audited artifact.

## Critic findings and response

| Finding | Correction |
|---|---|
| Repository previously contained only a title README | Prepare public skill, registry, documentation and report |
| Skill did not explicitly load registry | Added relative registry link and fallback |
| Geographic fields differed | Aligned skill with country_or_region |
| Final human authority not explicit | Designer selects direction where needed and confirms final approval |
| Human-facing historical discovery needed | Added poster history and style guide |

## Acceptance evidence

Instruction-level coverage: public access requires publication verification; no installation; a shared human/agent collection index; original artwork preservation; verifiable object records; design rationale; human final authority. These requirements are documented. Actual quality, reduced prompting, revision count and creator satisfaction require testing.

## Validation plan
Give two independent agents the same artwork and fictional poster brief. Agent A receives the brief only; Agent B receives the brief and published skill/registry. Compare exact copy, hierarchy, originality, source provenance, visual fidelity, process and limitations. Treat a first draft as provisional until the human chooses/approves. A single comparison does not establish general performance or time savings.

Status at preparation: source and documentation review complete. No live collection API request tests or human-approved poster yet. Update this report with observed evidence after the comparison.

## First independent comparison (2026-12-22)

Public build commit: [0b4fb2b](https://github.com/docsurreal/anti-slop-era/commit/0b4fb2b37dd313cb841414434ec3019937fadbd7). All six files on main were fetched back and matched the prepared contents exactly. The skill agent independently retrieved the three core files and used the registry.

### Controlled brief

Fictional WAVE / FORM exhibition poster, 18 × 24 portrait screen preview. Supplied public-domain artwork: [Hokusai, Under the Wave off Kanagawa, Met object 36491](https://www.metmuseum.org/art/collection/search/36491). Exact supplied copy included a deliberate weekday/date inconsistency (SATURDAY 14 MARCH 2027, which falls on Sunday). Public-domain museum artwork was selected as a test fixture rather than publishing the creator's private work. Both agents received identical artwork record and copy; they independently chose image resolution and layout.

| Check | Agent A — ordinary brief | Agent B — published skill |
|---|---|---|
| HTML draft delivered | Yes | Yes |
| Supplied artwork embedded | Official 1200 × 828 Met rendition | Official 3863 × 2667 Met primary image |
| Original asset preserved | Agent verified byte equality | Agent verified byte equality |
| Required copy | Static check passed | Static check passed |
| 3:4 portrait layout | Source review passed | Source review passed |
| Weekday/date conflict | Flagged, retained supplied copy | Flagged, retained supplied copy |
| Historical object reference research | Supplied Met record | Supplied Met record and two additional MoMA object studies |
| Rationale | Warm paper, navy and rust, bold title and separate footer | Staggered type, movement expressed via spacing, restrained grid; alternative gallery direction |
| Human approval | Pending | Pending |
| Browser render and visual audit | Unavailable | Unavailable |

Artifact hashes (embedded official JPEGs):
- A: f6301cf4fa0a2d4a0d695583fb394799258a6004908d8dc46de2348df8757c57
- B: ec8d11a36d2383942313625c3f7846f4c03f60e57a2cc5c3741f5616579325e4

Agent B also reported inspecting [Shigeo Fukuda, Kyogen, 1981](https://www.moma.org/collection/works/7689) for concentrated color and negative space, and [On Children's Day, 1955](https://www.moma.org/collection/works/4976) for focal-point placement and typographic rhythm. Neither MoMA reference was reproduced. Both HTML files are self-contained drafts, saved privately for designer review. The skill-directed draft offered two distinct concepts in its rationale; neither agent obtained human direction or approval before creating its provisional comparison draft.

### Findings

The published skill was successfully discovered and used by an independent agent. Both agents preserved source artwork and raised the copy inconsistency. The skill-directed agent documented additional design references, rights and an alternative concept. The two independent image renditions and lack of a rendered evaluation mean visual superiority cannot be concluded. Neither live collection API integration across the registry nor print readiness was validated; the available Chromium launcher lacked its executable. The trial did not measure completion time or controlled revision counts. There is no demonstrated efficiency or creator-satisfaction benefit yet.

**Outcome:** Public access and first draft generation passed. Reference-grounded process demonstrated on this sample. Final visual quality and human acceptance remain pending. Next step: compare rendered drafts with the designer, select or revise a direction, correct the fictional date, and record feedback. Repeat with the creator's own artwork before making general quality claims.
