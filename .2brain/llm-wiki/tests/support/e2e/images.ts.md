---
source: tests/support/e2e/images.ts
source_sha256: d5192bfafb8b1e0b2e15c6c2de1191ce8f387287f993102c0a78ba6eedf14e02
context_sha256: e43fe3d92ba70057cac8f1e824f440458a177b9508a52887b3751419b712d16a
generated_at: 2026-12-14T14:26:59.554398+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/images.ts

## Purpose
Shared Cypress helper for specs that upload an image. A RabbitMQ broker runs the image digest off the request, so a page's first paint may show the pre-digest `src`. Neither app pushes the update, so the helper reloads the page between reads until the final `src` appears or a deadline passes.

## Key elements
- `UPLOAD_PATH` (exported `RegExp`): matches the path the API returns for an uploaded file, `<owner>-<24-hex-content-hash>.<ext>`. The extension is png, jpg, jpeg or webp. An optional `http(s)://host` prefix is allowed, and the owner is variable-length hex. Seeded images under `seed/` deliberately do not match.
- `pollForImageSource(selector, pattern, deadline?)`: exported recursive Cypress helper that returns `Cypress.Chainable<string>`.
  - It first waits for the element's `src` to be non-empty and not contain `no-image-placeholder`.
  - If `src` matches `pattern`, or `Date.now() >= deadline`, it yields the last `src` read, matching or not. Otherwise it waits 500 ms, reloads and recurses.
  - `deadline` defaults to now plus 15 s.
- `DIGEST_TIMEOUT_MS` (15 000) and `DIGEST_POLL_INTERVAL_MS` (500): module-private tuning constants.

## Relationships
The neighbouring specs are `note.cy.ts`, the products `uploads.cy.ts`, `ac14-my-details-and-my-picture.cy.ts`, `cu12-buy-again-catalogue-changed.cy.ts` and `tests/e2e/specs/uploads.cy.ts`. They sit next to this file in the dependency graph, and the header comment says the helper is shared by every spec that uploads an image. They presumably use `UPLOAD_PATH` and `pollForImageSource` to wait for a settled image `src`. The file itself imports nothing and relies on the global `cy` and `Cypress` types.

## Notes
- Without a broker, the first read already matches and the helper returns immediately.
- The function yields the last `src` even on timeout. It does not fail, so the caller's assertion decides pass or fail.
- Waiting out the placeholder is needed because a freshly loaded page paints the bundled placeholder until the record arrives. A record whose digest is pending carries a pending image, which is not the placeholder.
- The `cy.wait` is intentional and has an ESLint disable comment. It is bounded by `deadline` instead of a fixed wait.
