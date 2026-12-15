---
source: src/vite-env.d.ts
source_sha256: 332beee72f8e86ac5c78a8bda15dac984d4711748ef44dc99948dfffc30a0bd1
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:34:01.662694+00:00
model: claude-code:claude-sonnet-5-5
---

# src/vite-env.d.ts

## Purpose
Ambient TypeScript declarations that type every `import.meta.env.VITE_*` variable the app reads. It makes reading an undeclared `VITE_*` key a compile error instead of an implicit `any`.

## Key elements
- `ViteTypeOptions` with `strictImportMetaEnv: unknown`: this opts into Vite's strict env typing. Without it, `ImportMetaEnv` falls back to `Record<string, any>` for undeclared keys.
- `ImportMetaEnv` augmentation: it declares each env key as `readonly` and optional (`?: string`). The keys fall into these groups:
  - API: `VITE_API_URL`, `VITE_API_SSE`, `VITE_AXIOS_TIMEOUT`
  - App and branding: `VITE_APP_NAME`, `VITE_APP_LOGO`, `VITE_APP_EMPTY_VALUE`
  - Locale and i18n: `VITE_APP_DEFAULT_LOCALE`, `VITE_APP_FALLBACK_LOCALE`, `VITE_LOCALE_APP`, `VITE_I18N_PSEUDO`
  - Logging: `VITE_APP_LOG_LEVEL`, `VITE_APP_LOG_SCOPES`
  - Faro: `VITE_FARO_APP_NAME`, `VITE_FARO_APP_VERSION`, `VITE_FARO_ENVIRONMENT`, `VITE_FARO_URL`
  - Umami: `VITE_UMAMI_SRC`, `VITE_UMAMI_WEBSITE_ID`, `VITE_UMAMI_REQUIRE_CONSENT`
  - Validation and contracts: `VITE_VALIDATE_REQUESTS`, `VITE_VALIDATE_RESPONSES`, `VITE_CONTRACT_THROW`
  - Other: `VITE_MAX_UPLOAD_BYTES`, `VITE_TOURS_ENABLED`

## Relationships
This file has no dependency-graph neighbors. It is a global declaration file that the TypeScript compiler picks up ambiently, and nothing imports it. Per its comments, `.env-example` documents what each variable means and what it defaults to. Vite's own `ImportMetaEnv` still supplies `BASE_URL`, `MODE`, `DEV`, `PROD` and `SSR`, and this file extends that interface.

## Notes
- All values are typed `string | undefined`. Vite only supplies strings, and an unset variable is `undefined` at runtime. Code that reads these variables therefore needs a fallback, for example `?? '10000'`. Parse numeric and boolean values yourself.
- A new `VITE_*` variable must be added here, or reading it will not compile.
- This file only declares types, and `.env-example` is the source of truth for meaning and defaults.
