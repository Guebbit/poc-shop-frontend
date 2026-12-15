---
source: src/infrastructure/tour-seen.ts
generated_at: 2026-12-14T10:02:07.360457+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/tour-seen.ts

## Purpose
Remembers which guided tours this browser has already shown, so a tour isn't repeated. State lives in `localStorage` as a single JSON record `{ savedAt, keys }`. It is treated as a remembered interface choice, so it needs no consent. It is per browser, so a new device shows the tour again. See `docs/understand/tours.md`.

## Key elements
- `tourSeenKey(accountId, tourId, version)` builds the stored key `account:tour:version`. A missing account becomes `guest`. A new account, tour or version yields a new key, which is how a changed tour is shown once more.
- `hasSeenTour(key, now = Date.now())` returns `true` if the key is in the stored record.
- `markTourSeen(key, now = Date.now())` adds the key, moving it to the end if already present. It keeps only the last 40 keys and rewrites the record with `savedAt: now`.
- `readKeys` (private) reads and validates the record. It returns `[]` if the record is missing, expired, damaged or not shaped `{ savedAt: number, keys: array }`, and it drops non-string entries.
- Constants:
  - `STORAGE_KEY` is `BROWSER_STORAGE_NAME.toursSeen`.
  - `MAX_AGE_MS` is `SIX_MONTHS_DAYS` converted to milliseconds.
  - `MAX_KEYS` is 40.
  - `GUEST` is `'guest'`.

## Relationships
- No graph neighbors are listed for this file.
- In the source it imports `BROWSER_STORAGE_NAME` and `SIX_MONTHS_DAYS` from `@/infrastructure/browser-storage.ts` for the storage key name and the expiry length.
- In the source it imports `readJson` and `writeJson` from `@/infrastructure/utils/safe-storage.ts` and calls them with the `'local'` store for all storage access.

## Notes
- Both finishing and skipping a tour count as seen.
- The expiry is sliding. Each `markTourSeen` call resets `savedAt`, so the record is dropped six months after its last change, not its first write.
- Any unreadable or invalid record is treated as empty. The only cost is that a tour shows again.
- The oldest keys are evicted first once there are more than 40, so the record stays small when many accounts share a browser.
- `now` is a parameter so time can be controlled in tests.
