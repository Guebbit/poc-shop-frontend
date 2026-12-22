/**
 * @module
 * Cypress a11y sweep route list for the invoicing module, run through the shared `sweepA11y`
 * helper: the settings page as the demo administrator (the only role that displays `InvoicingSetting`).
 *
 * Co-located so deleting the module deletes its a11y coverage with it —
 * `tests/cross-cutting/a11y-coverage.spec.ts` asserts every routed module has one of these.
 */
import { sweepA11y } from '../../../../../tests/support/e2e/a11y-sweep';

sweepA11y('invoicing', [['settings', '/en/invoicing/settings']], 'admin');
