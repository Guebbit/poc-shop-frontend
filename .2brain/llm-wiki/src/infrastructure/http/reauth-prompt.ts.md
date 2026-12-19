---
source: src/infrastructure/http/reauth-prompt.ts
source_sha256: 65bf5e3598f579c3103279ca4a9080643d56ab036bbba70daf64e5cef0924c6e
context_sha256: 1a42b79fabd7367ac064940143b1aa65dd28baad9105798691a78dd398caa43e
generated_at: 2026-12-19T11:03:02.116728+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/reauth-prompt.ts

## Purpose
A Pinia store holding the open/closed state of the step-up (re-authentication) prompt. It uses the same queued-promise pattern as `src/ui/dialog.ts`, but resolves `void` because a step-up means "a fresh session now exists", not a yes/no. It sits in `infrastructure/` because `step-up.ts` reads it directly and the infrastructure tier may not import `ui` (per the tier rules in `eslint.config.ts`).

## Key elements
- `useReauthPromptStore` is the Pinia store (id `reauth-prompt`). It holds at most one pending prompt.
- `isOpen` is a computed flag that tells the renderer (`ReauthDialog.vue`) whether to show.
- `requiredMethods` is a computed list of the extra proofs the 401 asked for (for example `['otp']`). It is empty when the prompt is closed or only recency is required.
- `requestStepUp(requiredMethods = [])` opens the prompt and returns a `Promise<void>`. The step-up interceptor calls it, and components never do.
- `resolveStepUp()` resolves the pending promise and clears the prompt.
- `rejectStepUp(reason)` rejects the pending promise with `reason` and clears the prompt. The reason is forwarded to the interceptor and never shown to the visitor.
- `PendingStepUp` is an internal, non-exported interface with `requiredMethods`, `resolve` and `reject`.
- On viewer change or leave, the store rejects any pending prompt with `new Error('REAUTH_VIEWER_CHANGED')`, via a `useResetOnViewerChange` hook.

## Relationships
- `src/infrastructure/http/step-up.ts` is the caller of `requestStepUp`. The file's docs say `step-up.ts` is single-flight and never calls it again while a request is outstanding, so the store keeps one entry rather than a queue.

## Notes
- A second `requestStepUp` call would overwrite `pending` without settling the earlier promise. The design relies on `step-up.ts` never making that call.
- `resolveStepUp` and `rejectStepUp` do nothing to the promise when nothing is pending, so they are safe to call on a closed prompt.
- The doc comments say the dialog calls `rejectStepUp` when the visitor closes it, and that the tab navigating away also rejects. This file does not implement the navigation case.
- The actual `POST /account/reauth` call and token adoption happen in the dialog component through `useReauthStore().reauth()`, not in this store.
