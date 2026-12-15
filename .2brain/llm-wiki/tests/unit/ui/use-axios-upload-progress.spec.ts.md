---
source: tests/unit/ui/use-axios-upload-progress.spec.ts
source_sha256: df60770977db155a3104d8fe57ed8cd21c8879a2356eea7b5a78af06036fb5ff
context_sha256: 159984057f9844fca37dbd6aaf7afaabc64d951a6c022b5635045f60decf94c8
generated_at: 2026-12-14T15:11:55.824481+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/use-axios-upload-progress.spec.ts

## Purpose
Vitest unit tests for the `useAxiosUploadProgress` composable (`src/ui/composables/use-axios-upload-progress.ts`), which centralizes the Axios upload-progress wiring that several forms (avatar, product image, user image) previously repeated. The tests pin only the wrapper's own decisions: tracking happens only when a file is attached, and a raw `AxiosProgressEvent` is converted into the progress value the toolkit expects. The toolkit's own tracking logic is deliberately not tested.

## Key elements
- **`trackUpload` describe block**
  - With a `File`, the send callback is called once and receives options containing an `onUploadProgress` function.
  - With `undefined`, the send callback is called with no arguments, so it gets no options. This matches an untracked save.
- **`progress` describe block**
  - `progress.value` is `0` right after tracking starts, before any event. The test comment attributes this to the toolkit.
  - An event with a fractional `progress` of 0.42 sets `progress.value` to `42`.
  - An event with no `progress` field sets `progress.value` to `0`. The test names chunked or compressed requests as the case.
  - After the tracked call settles, `progress.value` is `undefined`. This holds when the call rejects.
- Tests capture the `AxiosRequestConfig` passed to the send callback, then invoke its `onUploadProgress` by hand to simulate events.

## Relationships
- Imports `asStub` from `tests/support/stub.ts` to build partial `AxiosProgressEvent` objects (one with a fractional progress, one empty) without constructing full events.

## Notes
- The test titles describe the fraction as "0–1", but the assertions show the exposed `progress.value` as a 0–100 number (0.42 becomes 42). The scaling presumably comes from the toolkit, which the file does not test directly.
- Each test returns its promise instead of using `async/await`.
- One `eslint-disable` comment covers `expect.any()` being typed as `any` in Vitest.
