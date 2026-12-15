---
source: src/ui/composables/use-axios-upload-progress.ts
source_sha256: d95412806b8f0fe25b35d4293fc41fec67cf01783008419f305917582bb17129
context_sha256: ff63e961f1881669897fc1b34c9cbaa9cd4b2b4bab099d103a91fa002837f205
generated_at: 2026-12-14T13:24:52.286899+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/composables/use-axios-upload-progress.ts

## Purpose
This file is the app's single Axios wiring for the upload-progress tracker from `@guebbit/vue-toolkit`. Every form that submits a picked file shares it. It turns Axios upload events into a 0–1 progress value, and it only tracks a call when a file is attached.

## Key elements
- **`AxiosUploadProgress`** (interface): the return shape.
  - `progress: Ref<number | undefined>` is a 0–1 fraction while a tracked call is in flight. Otherwise it holds the toolkit's idle value. It is meant to be bound straight onto `FormImageUpload`'s `progress` prop.
  - `trackUpload(file, send)` runs `send` with progress tracking only when `file` is present. `send` receives the tracked `AxiosRequestConfig` to forward. It returns whatever `send` resolves with.
- **`useAxiosUploadProgress()`** (exported composable): calls the toolkit's `useUploadProgress<AxiosRequestConfig>` with an adapter. The adapter maps Axios's `onUploadProgress` event to `onProgress(event.progress ?? 0)`. It then wraps the toolkit's `track` as `trackUpload`, using `{ enabled: !!file }`. This saves each call site from writing `enabled: !!file` by hand.

## Relationships
- Its neighbor `src/infrastructure/http/index.ts` is the app's HTTP layer. The Axios request config that `trackUpload` hands to `send` (including `onUploadProgress`) is meant to be forwarded into that layer's API calls. This file imports only types from `axios` and does not import the HTTP module directly.
- It depends on `@guebbit/vue-toolkit` for the tracking logic. It also uses `FormImageUpload`, the component whose `progress` prop it feeds.

## Notes
- When Axios reports no `event.progress` (unknown total size, such as chunked or compressed requests), the bar is reported as 0. This keeps it still instead of jumping.
- When no file is picked, tracking is disabled and `send` still runs.
- `send` must pass the config it receives into the Axios request. Otherwise no progress events reach the bar.
