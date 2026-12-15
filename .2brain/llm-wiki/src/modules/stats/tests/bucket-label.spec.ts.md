---
source: src/modules/stats/tests/bucket-label.spec.ts
source_sha256: bf16b0bd0266b61b04403dd733ae56e6afb580196f1b2443d4b79afc75607417
context_sha256: 3a1c7c8c7055cb865e28cbbb90bb5d1efee0b1849a6df39d30902f8051897a27
generated_at: 2026-12-14T12:52:40.412409+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/tests/bucket-label.spec.ts

## Purpose
Vitest spec for `formatBucketStart`, which produces the chart-axis label of a stats bucket. It checks that the label is read in the shop's time zone rather than the browser's, that month buckets omit the day, and that unreadable input falls back to a placeholder.

## Key elements
- **`describe('formatBucketStart')`** contains three cases:
  - **Shop zone, not browser zone**: `2026-10-11T22:00:00.000Z` with `'day'` granularity contains `12` for `Europe/Rome` (UTC+2) and `11` for `UTC`.
  - **Month bucket**: `2026-09-30T22:00:00.000Z` is 1 Oct in Rome. With `'month'` granularity, the label contains `2026` and has no standalone `1` or `30`, so no day appears.
  - **Unreadable start**: an empty string and `'not a date'` both return `EMPTY_VALUE`.
- **`EMPTY_VALUE`**: the fallback constant, imported from `@/infrastructure/utils/formatters`.

## Relationships
- Tests `formatBucketStart` from `../bucket-label` (`src/modules/stats/bucket-label.ts`). The call signature is `(start, timeZone, granularity)`.
- Depends on `EMPTY_VALUE` from the shared formatters utility to define the expected fallback.

## Notes
- The assertions use `toContain` and a regex rather than exact strings, so they don't depend on a specific locale format.
- The test dates sit near midnight boundaries, 22:00 UTC. This makes a zone mix-up change the day or month.
