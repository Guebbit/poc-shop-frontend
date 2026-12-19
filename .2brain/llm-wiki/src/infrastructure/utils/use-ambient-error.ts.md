---
source: src/infrastructure/utils/use-ambient-error.ts
generated_at: 2026-12-19T11:05:48.712824+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/use-ambient-error.ts

## Purpose
Provides the error handler for background (fire-and-forget) reads that fail. Instead of blocking the UI, the failure surfaces as an ambient toast notification. The module doc describes it as the "ambient" half of the blocked-vs-ambient failure strategy in `docs/understand/request-flow-strategies.md`. `useMissingRecord` is the "record is not there" counterpart. The doc also says failures are reported to Faro.

## Key elements
- `useAmbientError()`: a composable that returns a handler `(error: unknown) => void`.
  - It resolves `addMessage` from `useNotificationsStore()` (from `@guebbit/vue-toolkit`).
  - The returned handler calls `notifyErrorMessages(addMessage, error)` (imported via the `@/infrastructure/utils/errors.ts` alias) to toast the error's messages.
  - Intended usage: `fetchX().catch(onAmbientError)`.

## Relationships
- Depends on `notifyErrorMessages` (imported via the `@/infrastructure/utils/errors.ts` alias) and on the notifications store from `@guebbit/vue-toolkit`.
- `src/infrastructure/utils/logger.ts` is a graph neighbor, but this file doesn't import or call it. Any logging or Faro reporting would have to happen inside `notifyErrorMessages`. That isn't visible here.

## Notes
- Call `useAmbientError()` during `setup`, because the notifications store must be resolvable. Only the returned handler should run later, in the `.catch`.
- The handler swallows the rejection. It toasts and doesn't rethrow.
