---
source: tests/e2e/specs/journeys/ac14-my-details-and-my-picture.cy.ts
source_sha256: a4c5fdd122c8244447ce95a1d38307bb47828e9f6cc7dd615620eaf80b0c6fc6
context_sha256: f16eb607d3da8c381c0c3f0430cd84baa2e4a2cb5f47d2c46d723db5674bb6cd
generated_at: 2026-12-14T13:44:36.085413+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ac14-my-details-and-my-picture.cy.ts

## Purpose
A single Cypress end-to-end journey (AC14, "My details and my picture") for the profile page. It covers editing and persisting username, phone and website. It also covers clearing a field to `null`, uploading and removing an avatar, a stale save rejected with HTTP 412 because another device wrote first, and the "reload latest" and "reset form" actions. The file is tagged `// requires-module: account`.

## Key elements
- `DETAILS`: the username, phone and website values typed into the form and read back later.
- `OTHER_DEVICE_USERNAME`: the username written by the second device.
- `AccountLike`: the slice of the account record the test reads (`username`, `phone`, `website`, `imageUrl`).
- `setField(testId, value)`: waits for `[data-test=<id>] input` to be enabled, clears it, then types the value. An empty value only clears.
- `saveDetails()`: clicks the first submit button in `#profile-page form`, then waits for it to become disabled, which means the form is clean again.
- `accountNow()`: reads `GET /account` as the `user` role.
- The `describe` block: `beforeEach` visits `/en`, restores state, logs in as `user` and opens `/en/profile`. One long `it` then runs these `cy.step` stages:
  1. Save the details and check them after a reload.
  2. Clear the phone and check the API holds `null` and the website is kept.
  3. Upload an avatar through `profile-avatar-input`, then check the stored `imageUrl` matches `UPLOAD_PATH` and the preview image after a reload.
  4. Remove the avatar through the confirm dialog, then check the placeholder and a `null` `imageUrl`.
  5. Have another device save first, then trigger a stale save. Expect a 412 and a non-empty `profile-form-error`.
  6. Click `profile-reload-latest`. The form shows the other device's username and the button disappears.
  7. Click `profile-reset-form` after typing a phone. The phone empties and the username stays at the other device's value.

## Relationships
- `harness.ts`: provides `loginDevice('user')`, which makes a second real login, and `requestAsDevice(device, 'PATCH', '/account', …)`. Together they make the other-device write that bumps the record version.
- `images.ts`: provides `UPLOAD_PATH`, a regex for the stored upload path, and `pollForImageSource`, which waits until the preview `img[alt="Image preview"]` has a source matching it.
- `steps.ts`: provides `eventually`, which polls `accountNow` until `imageUrl` matches the upload path.

## Notes
- `saveDetails` deliberately has no `cy.intercept` on the PATCH. An intercept lasts until the end of the test, and one left on `PATCH /account` would buffer the avatar's binary multipart upload and corrupt it. The `staleSave` intercept is only added after the avatar steps, just before the stale save.
- The upload is verified through the API's stored `imageUrl`, not the remove button. The seeded customer already has a picture, so the button doesn't show that the upload finished.
- Clearing a field is expected to store `null`, not an empty string. The assertions use `?? null`, so an absent field also passes.
- The 412 path needs two writers, which is why the second device is a real login and not a stub.
- All stages share one `it`, so state carries over between steps.
