---
source: src/infrastructure/http/reauth-prompt.ts
source_sha256: 65bf5e3598f579c3103279ca4a9080643d56ab036bbba70daf64e5cef0924c6e
context_sha256: 9b34c4341bd85f2d53ac9fafea5593b10bb488fe50604a69cdca698a88f4c798
generated_at: 2026-12-14T09:59:09.411559+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/reauth-prompt.ts

## Purpose
Pinia store holding the open/closed state of the step-up (re-authentication) prompt. It uses the same queued-promise approach as `src/ui/dialog.ts`, but its promise resolves `void` because a step-up answers "a fresh session now exists" rather than yes/no. It lives in `infrastructure/` rather than `ui/` because `step-up.ts` reads it directly and the infrastructure tier may not import `ui` (see `eslint.config.ts` tier rules).

## Key elements
- `useReauthPromptStore` — Pinia store (`'reauth-prompt'`) that holds at most one pending step-up request.
- `isOpen` — computed. True while a request is pending. `ReauthDialog.vue` uses it to decide whether to show.
- `requiredMethods` — computed. The methods the open prompt must collect beyond the first proof (the 401's `details.methods`, e.g. `['otp']`). Empty while closed or when only recency is required.
- `requestStepUp(requiredMethods = [])` — opens the prompt and returns a `Promise<void>`. It is meant to be called by the step-up interceptor, not by components.
- `resolveStepUp()` — resolves the pending promise (a fresh session exists) and clears the pending state.
- `rejectStepUp(reason)` — rejects the pending promise with `reason` and clears the pending state. The reason is forwarded to the interceptor and never shown to the visitor.
- `PendingStepUp` (internal interface) — the `{ requiredMethods, resolve, reject }` shape of one pending request.

## Relationships
- `step-up.ts` — calls `requestStepUp` and reads the store. It is single-flight, so it never requests a second prompt while one is outstanding.
- `interceptors.ts` — no direct interaction is visible in this file. The doc comments refer to "the step-up interceptor" as the caller and to parked requests receiving their own 401 on rejection.

## Notes
- The store holds a single `pending` entry, unlike `src/ui/dialog.ts`'s queue. Calling `requestStepUp` again while one is pending would overwrite the first entry without settling it, so this relies on `step-up.ts` staying single-flight.
- `ReauthDialog.vue` (in `modules/account/components/`) is the only renderer. It does the `POST /account/reauth` call and token adoption itself through `useReauthStore().reauth()`, then settles the prompt.
- On a viewer change or leave, `useResetOnViewerChange` rejects the pending prompt with `new Error('REAUTH_VIEWER_CHANGED')`, so a prompt opened for one person cannot be answered by the next. With nothing pending, this does nothing.
- `resolveStepUp` and `rejectStepUp` are safe to call with nothing pending.
