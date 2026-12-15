---
source: src/i18n/country-label.ts
source_sha256: e44f00d6f8bea37ca89ec9b715feb95cabb1ab90b00f83a65c672afca48cd001
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T09:55:07.068902+00:00
model: claude-code:claude-sonnet-5-5
---

# src/i18n/country-label.ts

## Purpose
Provides a single helper that returns a country's display name localized in the current viewing language. It is the country counterpart of `languageLabel`, and it labels the country pickers' options and, through `formatCountry`, printed addresses.

## Key elements
- `countryLabel(code, viewingLocale)` — the only export.
  - Takes an ISO 3166-1 alpha-2 code (e.g. `IT`) and the locale the label should read in.
  - Uses the browser's built-in `Intl.DisplayNames` with `type: 'region'`.
  - Returns the localized name, or the bare `code` if the lookup yields nothing or throws.

## Relationships
No graph neighbors. The file has no imports and no dependency-graph connections.

## Notes
- It uses the native `Intl.DisplayNames` and adds no dependency. `i18n-iso-countries` was rejected because it failed the repo's 12-month maintenance window for dependencies.
- `Intl.DisplayNames` throws on a malformed BCP-47 tag or on an engine that lacks support, and there is no non-throwing way to check either beforehand. The function therefore wraps the call in `try`/`catch`, which is why it carries an `eslint-disable-next-line no-restricted-syntax` comment. This is the same reasoning as in `languageLabel`.
- The fallback is the raw code, so callers always get a string.
