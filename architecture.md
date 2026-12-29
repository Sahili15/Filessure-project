# Architecture & design — FileSure Company Search

## Architecture
- **Application:** static React 19 + TypeScript + Vite app within the existing web-db-user project; no server/database/auth is needed for a self-contained assignment demo.
- **Data:** deterministic 600-record TypeScript dataset in `client/src/data/companies.ts`; curated seed records cover near-twins, former-name lookup, CIN/LLPIN lookup and key demo cases. The rest are generated from bounded name, sector and location lists. Synthetic identity numbers are clearly labeled as fictional.
- **Search:** pure typed search module with normalization (case, punctuation, accents/spacing), weighted exact/prefix/substring matches, token coverage and bounded Damerau–Levenshtein checks. Search runs client-side over 600 entries, sorted by relevance then name; malformed or unusually long input is capped safely. Filters are applied consistently with the query.
- **UI:** responsive single-page workbench. The input and filter controls form the command surface; results are readable records/cards, not a dense spreadsheet on phones. Empty, filtered-empty and populated states are distinct. CSV exports the complete dataset irrespective of active filters.
- **Verification:** Vitest covers fixed data invariants and observable search ranking/tolerance; `pnpm check`, `pnpm test` and `pnpm build:static` cover the frontend.
- **Routes:** only `/` is a product route. `client/public/manus-routes.json` supplies the preview route manifest.

## Design direction
This assignment has an approved feature Blueprint but no user-selected visual preset, so choose a focused editorial registry identity rather than a generic admin dashboard.

- Alternatives considered: **(0.07)** civic records desk with ink-blue structure and paper surfaces; **(0.06)** contemporary financial terminal with dark panels and dense metrics; **(0.05)** warm professional library with cream stock and restrained brass accents. The first was selected for clear trust cues and scanability.
- **Design movement:** modern civic information design, borrowing from well-typeset gazetteers and contemporary document-management software.
- **Core principles:** legibility before decoration; evidence next to names; progressive disclosure through short record cards; responsive controls that remain easy to reach.
- **Color philosophy:** deep ink/navy conveys stability; warm off-white makes long lists comfortable; a precise teal signals actions and links; amber is reserved for notices/sample status, never used as an error substitute.
- **Layout paradigm:** a compact top masthead and editorial search panel lead into a wide results workspace. Filters sit in a distinct, collapsible-on-small-screens rail; the primary column remains focused on a ranked record stream.
- **Signature elements:** a simple FileSure monogram/document mark; subtle ruled separators and miniature metadata labels; a visible, persistent “Fictional sample data” cue.
- **Interaction philosophy:** submit on Enter, immediate clear affordance, native selects, explicit reset, contextual examples, result cards that expose evidence without making rows look like official certificates.
- **Animation:** short 120–180 ms color/opacity changes for hover and focus only; respect `prefers-reduced-motion`; no distracting loading animation for local data.
- **Typography:** system sans for interface and compact labels, with a restrained serif display face for the main headline and selected company names. Use a fluid heading scale and tabular numerals for identifiers/counts.
- **Brand essence:** dependable synthetic-record finder for professionals who need to identify the right entity quickly; **clear, composed, meticulous**.
- **Brand voice:** direct and precise, with helpful guidance instead of legal claims. Examples: “A better starting point for company records.” “Try a former name or the first few characters of a CIN.”
- **Wordmark & logo:** a custom small “F” built from two document-rule strokes inside a rounded ink square, paired with the FileSure wordmark; do not imply government affiliation.
- **Signature brand color:** saturated teal, used sparingly for the search action, key links and focus accents.

## Trade-offs
All 600 records are bundled for a fast, simple free-host demo. This is easy to inspect and export but is not suitable for production-scale official records; a production version would use an authoritative source, server-side index and documented update/provenance flow.
