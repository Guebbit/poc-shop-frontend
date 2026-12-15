---
source: src/modules/stats/domain/csv.ts
source_sha256: e6011bcdf6e16ce0e169ab0d2ac5ed431074bf374a450d11e2ba11beee599cd3
context_sha256: 5c6e21625c9e2c8c9fce1162f2a065c668d519927859f4015a8cf54f96ddb72b
generated_at: 2026-12-14T12:51:01.925914+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/domain/csv.ts

## Purpose
Builds CSV text client-side from the rows already shown in the stats tables. It neutralises cells that a spreadsheet could interpret as formulas, because product and category titles are shop-owner-typed text that ends up in files opened in Excel (OWASP "CSV Injection").

## Key elements
- `CsvCell`: type `string | number | undefined`; one cell.
- `escapeCsvCell(cell)`: escapes a single cell:
  - `undefined` becomes `''`.
  - A number becomes `String(n)`, or `''` if it is not finite.
  - A string that is a plain decimal (`AMOUNT`, e.g. `"-5.00"`) is returned unchanged.
  - Any other string that starts with a tab, CR, `+`, `=`, `@` or `-` (`FORMULA_START`) is prefixed with `'`.
  - A string containing a comma, quote or line break is wrapped in double quotes, with inner quotes doubled.
- `toCsv(header, rows)`: escapes every cell, joins cells with `,` and rows with `\r\n` (RFC 4180), and treats the header as the first row. It adds no trailing newline.

## Relationships
The neighbor files are not shown, so this page only records what the file itself implies:
- `src/modules/stats/domain/index.ts` is the domain module's index and likely re-exports these helpers.
- `src/modules/stats/components/ChartWithTable.vue` and `src/modules/stats/components/SalesSection.vue` sit alongside it in the stats module and are probable consumers for table export.
- `src/modules/stats/tests/domain.spec.ts` is the domain test suite.
- `src/modules/stats/domain/chart.ts` is a sibling domain file. This file has no imports and does not depend on it.

## Notes
- Numbers are never prefixed, so negative numbers stay numeric. Amount strings such as `"-5.00"` are exempt from the formula check for the same reason.
- The `AMOUNT` regex allows only an optional `-`, digits and an optional decimal part. Strings like `"+5"` or `"1e5"` are prefixed with `'`.
- Formula neutralisation runs before quoting, so the added `'` stays inside the quotes when a cell is quoted.
