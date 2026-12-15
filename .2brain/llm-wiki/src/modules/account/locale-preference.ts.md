---
source: src/modules/account/locale-preference.ts
generated_at: 2026-12-14T10:14:17.256336+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/locale-preference.ts

## Purpose
Saves a signed-in visitor's chosen language to their account so the preference outlives the browser tab. It is best-effort and fire-and-forget: for a guest it does nothing, and a failed write is silently swallowed. A guest's locale lives only in the URL (`/:locale/...`).

## Key elements
- `persistLocalePreference(locale: string): Promise<void>` is the only export.
  - Reads `isAuth` from `useSessionStore()`.
  - If authenticated, calls `updateAccount({ locale })` (imported from `@api` as `apiUpdateAccount`). The result is discarded, and any error is caught and swallowed.
  - If not authenticated, returns `Promise.resolve()` without making a request.
  - The returned promise never rejects.

## Relationships
- `src/modules/account/module.ts` is the listed graph neighbor. The file itself shows no code that references it.

## Notes
- It uses `useSessionStore` from `@/infrastructure/session.ts` (only its `isAuth` flag) and `updateAccount` from `@api` to send the `PATCH /account` request.
- The `isAuth` guard lives here, not at call sites, because it is a rule about the preference. Without it, an anonymous caller would send a `PATCH /account` and get a 401.
- Callers are expected to call it without awaiting. A failed write leaves the stored preference stale until the next language switch, and no toast or error is shown.
- The request sends only `{ locale }`. The comment says PATCH semantics are intended, since a PUT would clear every omitted field (RFC 9110 §9.3.4).
