---
source: tests/unit/ui/use-axios-upload-progress.spec.ts
generated_at: 2026-12-19T12:34:08.927730+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/use-axios-upload-progress.spec.ts

## Purpose
Vitest unit tests for the `useAxiosUploadProgress` composable (`src/ui/composables/use-axios-upload-progress.ts`, imported via the `@/` alias). The composable replaces Axios upload wiring that six forms (avatar, product image, user image) previously repeated by hand. The tests don't re-test the underlying toolkit's tracking. They pin the wrapper's two decisions: tracking only happens when a file is attached, and a raw `AxiosProgressEvent` is converted into the 0–1 fraction the toolkit expects.

## Key elements
- **`trackUpload` describe block**
  - With a file, the send callback runs once and receives options containing an `onUploadProgress` function.
  - With `undefined` instead of a file, the callback is called with no arguments, so its options are `undefined`. This matches an untracked save.
- **`progress` describe block**
  - An event with a `progress` fraction of 0.42 makes `progress.value` read `42`. Right after tracking starts, `progress.value` is `0`.
  - An event with no `progress` field (for example a chunked or compressed request) falls back to `0`.
  - After the tracked call settles, `progress.value` is `undefined` (idle). This holds even when the call rejects.
- The tests capture the `AxiosRequestConfig` handed to the send callback. They then invoke its `onUploadProgress` by hand with a fake event.

## Relationships
- Imports `asStub` from `tests/support/stub.ts` to build partial `AxiosProgressEvent` objects (such as `{ progress: 0.42 }` and `{}`) as typed stubs.

## Notes
- The first test has an ESLint `no-unsafe-assignment` suppression. Vitest types `expect.any()` as `any`.
- Each test returns its promise so Vitest awaits it.
- The failure test swallows the rejection with `.catch(() => {})` before asserting that `progress` is idle.
