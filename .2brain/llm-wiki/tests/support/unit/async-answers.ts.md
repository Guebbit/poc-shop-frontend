---
source: tests/support/unit/async-answers.ts
source_sha256: 5ce144fbb367d58f56f52122a758c71a13613e5f9ab8b857f6d7fafb8e678a29
context_sha256: c28c8be25ceb5d07e935452ee301b30db835cd5ff9df07dbd14b4f9949be9fb1
generated_at: 2026-12-14T14:31:39.696522+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/async-answers.ts

## Purpose
Small test helpers for specs that settle API answers by hand. They provide held promises, typed answers, and the two shapes a failed call rejects with. Specs use them to deliver mocked API responses in controlled, network-like orders.

## Key elements
- `Answer<TCall>`: type giving what a generated client function resolves with (`Awaited<ReturnType<TCall>>`). A held answer is typed by the call it answers.
- `answered(data)`: returns the payload unchanged. It exists so a test reads as "the answer".
- `Gate<T>`: interface with `promise`, `resolve(value)` and `reject(reason)`.
- `gate<T>()`: returns a `Gate<T>` built with `Promise.withResolvers<T>()`. Use it for a mocked call whose answer the test holds back.
- `apiRejection(status, code)`: builds the rejection value for an answered failure. It calls `aProblem(status, [{ code, message: code }])`.
- `lostAnswer()`: returns `new Error('Network Error')`, the rejection for a request that got no answer. It has no `status`.

## Relationships
- Used by the cart specs under `src/modules/cart/tests/`, including the interleaving, stale and late answer, double-submit, idempotent call, and store key specs. It is also used by `cart-interleave.ts`. These files hold and settle answers in chosen orders.

## Notes
- The two rejection shapes are deliberately different. An answered failure rejects with problem details (never an `Error`). A lost request rejects with a plain `Error` that has no `status`. Tests can therefore exercise both error paths.
- `apiRejection` relies on `aProblem`, imported from `./fixtures.ts`.
- `Promise.withResolvers` requires a runtime that supports it.
