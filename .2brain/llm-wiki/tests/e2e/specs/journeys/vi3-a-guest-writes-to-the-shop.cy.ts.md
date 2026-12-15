---
source: tests/e2e/specs/journeys/vi3-a-guest-writes-to-the-shop.cy.ts
source_sha256: f313b4fa6d0fe0c1d0d9efb39971ec5db3b720350768bd3a81558e5772af1fc1
context_sha256: d5f9e28c6c22a4252a56423e4499bea3464336c1b62b4fc2d4feb52c14c9a279
generated_at: 2026-12-14T14:21:30.902191+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/vi3-a-guest-writes-to-the-shop.cy.ts

## Purpose
A Cypress end-to-end "journey" (VI3) covering an anonymous guest using the contact form from the Italian site. It checks that a nameless message is acknowledged and the form clears, that the shop operator's mail is in the shop's language (English) rather than the sender's, that a honeypot-filling bot is told "sent" but produces no mail, and that the sixth message hits the per-address rate limit and is refused with the typed text still in the form. The file carries the marker `// requires-module: tasks`.

## Key elements
- `SENDER`: a single email address, so both the per-address and per-email budgets are spent together.
- `BUDGET` (5): five messages pass and the sixth is refused (`NODE_SUBMISSION_RATE_LIMIT_MAX`).
- `TOO_MANY`: a `rejectEnvelope(429, 'RATE_LIMITED', ...)` stub with an Italian sentence. It stands in for the real limiter's answer.
- `TaskLike`: minimal type (`subject`, `status`, optional `name`) for the tasks the story reads.
- `writeToTheShop(subject, extra?)`: fills email, subject and message, optionally types into the hidden `contact-website` honeypot with `force: true`, and clicks submit. The name is never filled.
- `tasksAbout(subject)`: calls `cy.apiAs('admin', 'POST', '/tasks/search', { text })` and yields the matching items.
- The single `it` runs the story in `cy.step` stages:
  1. The first message creates one task with status `new` and an empty name.
  2. The operator mail contains "New contact request", the sender and the body text, and does not contain "Nuova richiesta".
  3. The bot message creates a task with status `spam` and sends no mail.
  4. Messages continue up to the budget.
  5. The sixth message shows `contact-submit-error` and keeps its subject in the field. No task is created for it.

## Relationships
- `scripts/e2e/mail-message.ts`: supplies `mailMentions`, used to assert on the operator mail's content.
- `tests/support/e2e/envelope.ts`: supplies `rejectEnvelope`, which builds the stubbed 429 `RATE_LIMITED` response (`TOO_MANY`). The test also reads the error message from that stub and expects it in the error element.
- `tests/support/problem-stub.ts`: listed as a graph neighbour, but this file does not import it or use it directly.

## Notes
- Skips unless a mailbox is available (`cy.skipUnlessMailbox()`).
- On the live profile the backend's real limiter produces the refusal. Otherwise (demo backend, budgets raised to 100000) `cy.intercept('POST', '**/tasks', TOO_MANY)` stubs the sixth answer. The choice is read from `cy.env(['liveProfile'])`.
- The bot's absence from the outbox is proven indirectly. The test waits for a later honest message's mail (`third`) and then checks via `cy.sentSubjects()` that no subject contains the bot's. This works because the bot's mail, sent earlier, would have arrived first.
- Subjects include `Date.now()` so each run's tasks are unique. The loop starts at `sent = 3` because the first, bot and third messages already count.
- Each loop iteration waits for the subject field to empty before the next one, since typing earlier would be wiped by the reset.
- The custom commands (`cy.step`, `cy.restore`, `cy.apiAs`, `cy.emailAbout`, `cy.sentSubjects`, `cy.textareaIn`) are defined elsewhere and are not visible in this file.
