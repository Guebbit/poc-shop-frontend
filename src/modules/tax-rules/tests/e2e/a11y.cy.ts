/**
 * @module
 * Cypress a11y sweep route list for the tax-rules module, run through the shared `sweepA11y`
 * helper: both staff pages as the demo administrator (the only role that reads `TaxRule`).
 *
 * Co-located so deleting the module deletes its a11y coverage with it —
 * `tests/cross-cutting/a11y-coverage.spec.ts` asserts every routed module has one of these.
 */
import { sweepA11y } from '../../../../../tests/support/e2e/a11y-sweep';

sweepA11y(
    'tax-rules',
    [
        ['rates', '/en/tax-rules'],
        ['country rules', '/en/tax-rules/country']
    ],
    'admin'
);
