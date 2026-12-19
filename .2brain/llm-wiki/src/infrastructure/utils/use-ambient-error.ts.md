---
source: src/infrastructure/utils/use-ambient-error.ts
<<<<<<< HEAD
generated_at: 2026-12-14T10:04:26.908412+00:00
=======
generated_at: 2026-12-19T06:10:13.921349+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/use-ambient-error.ts

## Purpose
<<<<<<< HEAD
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
=======
Provides the error handler for background (fire-and-forget) reads that fail. Instead of blocking the UI, the failure is shown as an ambient toast notification. The module doc describes it as the "ambient" half of the blocked-vs-ambient failure strategy in `docs/understand/request-flow-strategies.md`. `useMissingRecord` covers the "record is not there" half.

## Key elements
- `useAmbientError()`: a composable that returns a handler `(error: unknown) => void`.
  - It resolves `addMessage` from `useNotificationsStore()` (`@guebbit/vue-toolkit`) when called.
  - The returned handler calls `notifyErrorMessages(addMessage, error)` from `src/infrastructure/utils/errors.ts` to toast the error's messages.
  - Intended usage: `fetchX().catch(onAmbientError)`.

## Relationships
- Depends on `src/infrastructure/utils/errors.ts` (`notifyErrorMessages`) to turn the rejected value into toast messages.
- Depends on the notifications store from `@guebbit/vue-toolkit`.
- `src/infrastructure/utils/logger.ts` is a graph neighbor, but this file doesn't import or call it. The header comment says the error is "reported to Faro", but this file doesn't show how. Any reporting would have to happen inside `notifyErrorMessages`.

## Notes
- Call `useAmbientError()` in `setup`, where the notifications store can be resolved. Don't call it inside the async callback.
- The handler takes `unknown`, so it can be attached directly to a promise's `.catch`.
>>>>>>> core
