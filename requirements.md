# Requirements — FileSure Company Search

## Product goal
Build a self-explanatory, responsive company-search page for the Indian company records in the CSV supplied by the user. Preserve the supplied records and fields; make clear that the data has not been independently verified or confirmed as an official MCA extract.

## Search and discovery
- Search current company name, previous/old name, and company number from one input.
- Tolerate case, punctuation, spacing and common spelling errors; rank exact identifiers and close name matches above weaker matches.
- Handle empty input with an inviting default list and examples; handle no matches with a clear explanation and practical suggestions; safely handle very long input.
- Let a first-time visitor immediately understand how to search and inspect records.

## Results and filtering
- Load all 600 rows from the supplied `companies.csv`; retain the original names, identifiers, states, dates, statuses, former names and paid-up capital.
- Each result should distinguish similar names with company number, state, status, derived entity type, former name where present, incorporation date and paid-up capital.
- Filter the visible result set by the states and statuses present in the supplied CSV; filters combine with text search and each other.
- Display an accurate visible-result count and useful active-filter/reset behavior.

## Export
- Download the full 600-row dataset as CSV with the original seven columns and headers (`company_number`, `name`, `old_name`, `state`, `incorporated`, `status`, `paid_up_capital_inr`); quote/escape correctly and include a UTF-8 BOM for spreadsheet compatibility.

## Experience and quality
- Calm, professional registry/data-workbench visual language suitable for CAs, lawyers and business owners.
- Responsive laptop and mobile layouts, accessible labels/focus states, keyboard-operable search and controls, and clear contrast.
- No backend, authentication or persistence is required for this static CSV-backed prototype.
- Keep stable route `/`, provide application metadata, and include a route manifest for preview tooling.
- Add targeted automated tests for record count/identifier uniqueness and typo-tolerant search, then run type checks, tests and a production static build.

## Explicit limitations
- The supplied CSV is not independently verified and must not be represented as official or relied upon as a substitute for current MCA records or legal due diligence.
- The app/site implementation does not fabricate a user's AI chat export or a self-presented interview video. Those submission materials, if required, must be supplied by the applicant in their own words/recording.
