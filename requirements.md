# Requirements — FileSure Company Search

## Product goal
Build a self-explanatory, responsive company-search page for Indian company and LLP records. The page is an assignment prototype using an explicitly fictional sample dataset; it must never imply that its sample records are official MCA data.

## Search and discovery
- Search current company name, previous/old name, and company number from one input.
- Tolerate case, punctuation, spacing and common spelling errors; rank exact identifiers and close name matches above weaker matches.
- Handle empty input with an inviting default list and examples; handle no matches with a clear explanation and practical suggestions; safely handle very long input.
- Let a first-time visitor immediately understand how to search and inspect records.

## Results and filtering
- Provide exactly 600 deterministic fictional sample records.
- Each result should distinguish similarly named entities with the registered city/state, company number, active/status label, legal entity form, previous name where present, sector and incorporation date.
- Filter the visible result set by Indian state/UT and company status; filters combine with text search and each other.
- Display an accurate visible-result count and useful active-filter/reset behavior.

## Export
- Download the full 600-record dataset as a standards-friendly CSV, including column headers and previous names; quote/escape commas, quotes and newlines correctly and use a UTF-8 BOM for spreadsheet compatibility.

## Experience and quality
- Calm, professional registry/data-workbench visual language suitable for CAs, lawyers and business owners.
- Responsive laptop and mobile layouts, accessible labels/focus states, keyboard-operable search and controls, and clear contrast.
- No backend, authentication or persistence is required for this static sample-data prototype.
- Keep stable route `/`, provide application metadata, and include a route manifest for preview tooling.
- Add targeted automated tests for record count/identifier uniqueness and typo-tolerant search, then run type checks, tests and a production static build.

## Explicit limitations
- Dataset and record numbers are synthetic and for demonstration only. No official MCA data is present, and the prototype is not a legal due-diligence source.
- The app/site implementation does not fabricate a user's AI chat export or a self-presented interview video. Those submission materials, if required, must be supplied by the applicant in their own words/recording.
