---
source: src/infrastructure/utils/use-ambient-error.ts
generated_at: 2026-12-14T10:04:26.908412+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/use-ambient-error.ts

## Purpose
Composable that supplies the error handler for fire-and-forget background reads. When such a read fails, the handler shows an ambient toast with the error's messages. It is the "ambient" half of the blocked-vs-ambient failure split described in `docs/understand/request-flow-strategies.md#blocked-vs-ambient-failures`. `useMissingRecord` covers the "record is not there" half.

## Key elements
- `useAmbientError(): (error: unknown) => void` is the only export.
  - It resolves `addMessage` from `useNotificationsStore()` (from `@guebbit/vue-toolkit`).
  - It returns a handler that passes `addMessage` and the rejected value to `notifyErrorMessages`.
  - Intended usage: `fetchX().catch(onAmbientError)`.

## Relationships
- Depends on the notifications store in `@guebbit/vue-toolkit` and on `notifyErrorMessages` from `@/infrastructure/utils/errors.ts`, which does the actual message extraction and toasting.
- The module doc says failures are "reported to Faro". This file contains no Faro or logging code itself, so that reporting is not visible here. `src/infrastructure/utils/logger.ts` is a graph neighbor, but this file does not import or call it.

## Notes
- Call `useAmbientError` in `setup`, where the notifications store can be resolved. Calling it later, outside that context, may fail to resolve the store.
- The returned handler is synchronous and returns nothing. It swallows the error as far as the caller is concerned, so the `.catch` chain ends there.
