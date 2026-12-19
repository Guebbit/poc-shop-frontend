---
source: src/modules/account/locale-preference.ts
generated_at: 2026-12-19T11:09:32.674620+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/locale-preference.ts

## Purpose
Saves a signed-in visitor's chosen language to their account so the preference outlives the browser tab. It is best-effort and fire-and-forget: guests are a no-op, and write failures are silently swallowed.

## Key elements
- `persistLocalePreference(locale: string): Promise<void>` is the only export.
  - If `useSessionStore().isAuth` is true, it calls `updateAccount({ locale })` from `@api` (imported as `apiUpdateAccount`). Any result or error is converted to `undefined`, so the promise never rejects.
  - If the visitor is a guest, it returns `Promise.resolve()` without making a request.

## Relationships
- `src/modules/account/module.ts` is its graph neighbor in the account module. The file content shows no code that links the two, so how that module uses this function is not documented here.

## Notes
- The `isAuth` check lives in this function, not at the call site. It is a rule about the preference, so a caller can't send an anonymous `PATCH /account` and get a 401.
- It reads `isAuth` from `useSessionStore` (`@/infrastructure/session.ts`) and uses no other session field.
- A guest's choice lives only in the URL (`/:locale/...`) and is lost with the tab.
- Callers are expected to fire it without awaiting. A failed write leaves the stored preference stale until the next switch, and no toast or error is shown.
- It sends `{ locale }` alone. The comment calls this a PATCH, since a PUT would clear every omitted field. The HTTP method itself is set inside `updateAccount`, not in this file.
