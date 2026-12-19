---
source: src/infrastructure/tour-seen.ts
source_sha256: bba560972e474d11a45445e86ba2982f53d16545e1bb045fa496ea3e712a8820
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:04:56.730419+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/tour-seen.ts

## Purpose
Remembers which guided tours this browser has already shown, so a tour is not repeated. State lives in `localStorage` as one JSON record, `{ savedAt, keys }`. It is a remembered interface choice, so it needs no consent. It is per browser, so a new device shows the tour again. See `docs/understand/tours.md`.

## Key elements
- `tourSeenKey(accountId, tourId, version)` builds the key string `account:tour:version`. A missing `accountId` becomes `guest`. A new account, tour or version gives a new key, which is how a changed tour is shown once more.
- `hasSeenTour(key, now?)` returns `true` if the stored record contains the key. `now` defaults to `Date.now()`.
- `markTourSeen(key, now?)` records that a tour was shown. A finished tour and a skipped one both count. It moves the key to the end of the list, trims the list to the newest 40 keys, and rewrites the record with `savedAt` set to `now`. That restarts the six-month lifetime.
- `readKeys(now)` is a private helper. It returns the stored string keys. It returns `[]` if there is no record, the record is expired (older than `SIX_MONTHS_DAYS`), the record is damaged, or the record is not shaped `{ savedAt: number, keys: array }`. Non-string entries in `keys` are filtered out.
- Private constants:
  - `STORAGE_KEY` is `BROWSER_STORAGE_NAME.toursSeen`.
  - `MAX_AGE_MS` is six months in milliseconds.
  - `MAX_KEYS` is 40.
  - `GUEST` is `'guest'`.

## Relationships
The dependency graph lists no neighbors for this file, so it has no tracked interactions with other files. In the code it uses `BROWSER_STORAGE_NAME` and `SIX_MONTHS_DAYS` (storage key name and expiry length) and the `readJson` and `writeJson` helpers (access to the `'local'` store). These come from the browser-storage and safe-storage modules in `infrastructure`.

## Notes
- Every read problem fails soft. The worst outcome is that a tour is shown again.
- Expiry is checked only when reading. It is measured from the last write, not from when each key was added.
- When there are more than 40 keys, the oldest are dropped first, so the record stays small when many accounts share a browser.
