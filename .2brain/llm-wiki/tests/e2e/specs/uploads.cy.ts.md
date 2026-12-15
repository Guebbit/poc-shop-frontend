---
source: tests/e2e/specs/uploads.cy.ts
source_sha256: 8e4804dd953d0902bff518d2e16408b29c48f4455a802a8139a94efed04e5a4c
context_sha256: c194cc8f57bff4c4b7369a72fe522c18e4656d3a5868d3088131f949276d0081
generated_at: 2026-12-14T14:24:01.639392+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/uploads.cy.ts

## Purpose
Cypress end-to-end spec for image upload in the shell-generic (core) flows: creating a user with an avatar and signing up with a profile image. Both modules ship with every deployment, so this file does not depend on the shop module. The product-related upload specs (product edit/create, live backend) were moved to `src/modules/<name>/tests/e2e/uploads.cy.ts`. The file declares `// requires-module: none`.

## Key elements
- `selectSampleImage()`: selects `tests/e2e/fixtures/sample-image.png` into `input[type=file]` with `force: true`, because Vuetify keeps the real input visually hidden.
- `describe('Image upload')`: `beforeEach` visits `/en` and calls `cy.restore()`.
- **User create** test: logs in as `admin` via `cy.loginAs`, visits `/en/users/create`, fills in email and the first text input, attaches the image, and submits. It expects the toast "User created successfully" and a URL containing `/users/`. It then polls the detail page's lazy-image `<img>` (excluding the thumbnail) until its `src` matches `UPLOAD_PATH`. This exercises the create branch, which uses a different generated client (`createUserWithMultipart`) and endpoint than update.
- **Signup** test: fills the signup form (email, matching passwords, image, first checkbox) and submits. It asserts the URL no longer includes `/signup` and `#home-page` exists. It then visits `/en/profile` and polls `img[alt="Image preview"]` until its `src` matches `UPLOAD_PATH`. `POST /account/signup` takes no file, so the avatar goes in a follow-up `PATCH /account`, which this test guards against being skipped.

## Relationships
- Imports `pollForImageSource` and `UPLOAD_PATH` from `tests/support/e2e/images.ts`. The spec uses them to poll a selector until the image `src` matches the server-side upload path.

## Notes
- Multipart transport is deliberately not asserted with `cy.intercept`. A preview `src` that becomes a server path proves a `File` part arrived and was stored, so the assertion is on the outcome rather than the transport.
- Toast and URL checks alone would pass even if the file were dropped. The rendered stored path is the real proof.
- The shared mechanism behind the upload (`FormImageUpload.vue`, multer, the digest/thumbnail worker) is exercised here only through the user and signup forms.
