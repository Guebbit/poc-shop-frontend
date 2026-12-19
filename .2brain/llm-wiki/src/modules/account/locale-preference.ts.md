---
source: src/modules/account/locale-preference.ts
<<<<<<< HEAD
generated_at: 2026-12-14T10:14:17.256336+00:00
=======
generated_at: 2026-12-19T06:12:06.442299+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/locale-preference.ts

## Purpose
<<<<<<< HEAD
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
=======
Saves a signed-in visitor's chosen language to their account so the preference outlives the browser tab. It is best-effort and fire-and-forget. Guests are a no-op, since their choice lives only in the URL (`/:locale/...`), and write failures are silently swallowed.

## Key elements
- `persistLocalePreference(locale: string): Promise<void>` is the only export.
  - If `useSessionStore().isAuth` is true, it calls `updateAccount({ locale })` from `@api` (aliased `apiUpdateAccount`). It then discards the result and swallows any error.
  - For a guest, it returns `Promise.resolve()` and makes no request.
  - The returned promise never rejects.

## Relationships
- Neighbor `src/modules/account/module.ts` belongs to the same account module. The file content doesn't show how the two interact.
- Outside the graph neighbors, it depends on `updateAccount` from `@api` (the code comments call this a `PATCH /account`) and on `useSessionStore` from `@/infrastructure/session.ts`, of which it reads only `isAuth`.

## Notes
- The `isAuth` check lives here, not at the call site, because it is a rule about the preference. Without it, an anonymous caller would send a request and get a 401.
- Callers are expected to fire it without awaiting. A failed write leaves the stored preference stale until the next language switch. No toast or error is shown, by design.
- The update sends only `{ locale }`. The inline comment says this is why it uses PATCH rather than PUT: a PUT would clear every omitted field (RFC 9110 §9.3.4).
>>>>>>> core
