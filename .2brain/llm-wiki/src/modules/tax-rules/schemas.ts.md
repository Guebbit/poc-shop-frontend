---
source: src/modules/tax-rules/schemas.ts
source_sha256: 9a7217d7ee561f5a5cc6db02f93a8a75b178a1d26adc41e1cfa308ce798ee2a3
context_sha256: 0572528eb08a48e5edf263be37587fa14676deaab7f5bb2ad657dd084fd57cf1
generated_at: 2026-12-19T11:51:02.885604+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tax-rules/schemas.ts

## Purpose
Zod validation schemas for the three "add" forms in the tax-rules module (tax rate, exemption reason, country setting). Error messages are i18n thunks (`translate(...)`) resolved at parse time. Length and pattern bounds come from the API contract (`@api/schemas`) rather than being restated here. The `validFrom` date check uses the browser's calendar day. The server, on the shop's own calendar, makes the final decision and answers with a 422 on the field.

## Key elements
- `todayInput()`: returns today's date as `YYYY-MM-DD` in the browser's local zone. This is the earliest day a form offers.
- `percentOf(text)`: converts a typed percent string to a number, accepting a comma as the decimal mark (`7,5` → `7.5`).
- `naturaCodesOf(text)`: splits a comma-separated field into trimmed Natura codes and drops empty entries.
- `taxRateFormSchema`: fields are `taxClass` (required), `ratePercent` (a non-negative decimal below 100, with `.` or `,`), and `validFrom`. The rate is typed in percent, and the request carries the fraction.
- `exemptionReasonFormSchema`: fields are `key` (contract max length and regexp), `vatex` (optional, trimmed, max length), `text`, `naturaCode` and `legalReference` (all required, trimmed, with contract max lengths), and `validFrom`.
- `countrySettingFormSchema`: fields are `allowedCategories` (array, at least 1 item, contract max), `stampThreshold`, `stampAmount`, `stampNaturaCodes` (trimmed strings), and `validFrom`. A `superRefine` makes the stamp all or nothing. If any stamp field is filled, the threshold and amount must match the contract regexps and the codes must satisfy the contract count and item-length limits. Issues are attached to the individual field paths.
- Private helpers: `validFromSchema` (required, `YYYY-MM-DD` format, not before today) and `requiredText(max)` (trimmed, non-empty, max length).

## Relationships
- `src/modules/tax-rules/components/TaxRateForm.vue`, `src/modules/tax-rules/components/ExemptionReasonForm.vue` and `src/modules/tax-rules/components/CountrySettingForm.vue` are the forms these schemas correspond to, one per schema. `todayInput`, `percentOf` and `naturaCodesOf` are exported for form and request-building code to use.
- `src/modules/tax-rules/tests/schemas-i18n.spec.ts` tests the schemas, in particular that the i18n messages are resolved at parse time.
- Imports `translate` from `@/i18n` and the contract bounds from `@api/schemas`.

## Notes
- The `validFrom` "not before today" check runs against the browser's local date and is not authoritative.
- The stamp amount and threshold failures both use the `tax-rules-form.stamp-amount-invalid` message key.
- In the stamp `superRefine`, messages are resolved with `translate(key)` when the check runs. Elsewhere they are `error` thunks.
- `vatex` reuses the `text-too-long` message and has no required check.
- `allowedCategories` has a `.max(...)` bound but no custom message for it.
- `naturaCodesOf` is declared after `countrySettingFormSchema` as a `const`. The schema only calls it inside the `superRefine` callback at parse time, so the order is safe.
