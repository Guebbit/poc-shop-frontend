/**
 * The payments module's Cypress tasks: sign and post a provider webhook.
 * Found by `scripts/e2e/module-tasks.ts`.
 */
import { postPaymentWebhook } from '../node/payment-webhook';

/** The tasks this module adds to the run. */
export const e2eTasks = { postPaymentWebhook };
