/**
 * Typed doors onto the payments module's e2e levers: the signed provider webhook and the demo
 * backend's refund-failure switch.
 *
 * @module
 */

import type { PaymentWebhookEvent } from '../node/payment-webhook';

export type { PaymentWebhookDispute, PaymentWebhookEvent } from '../node/payment-webhook';

/**
 * Sign a payment-provider event and post it to `/payments/webhook/fake`, as the provider would.
 *
 * @param event - the normalised event; `id` is deduplicated by the backend
 * @param timestamp - unix seconds for the signature; an old one proves a stale delivery is refused
 * @returns the HTTP status the backend answered
 */
export const postPaymentWebhook = (
    event: PaymentWebhookEvent,
    timestamp?: number
): Cypress.Chainable<number> =>
    cy
        .env(['apiUrl'])
        .then(({ apiUrl }) =>
            cy.task<number>('postPaymentWebhook', { apiUrl: String(apiUrl), event, timestamp })
        );

/**
 * Makes every refund of an order's payment refuse with a provider reason, or lets them through
 * again — the demo backend's `POST /__test/payments/refund-failure`. Demo only.
 *
 * @param orderId - the order whose payment's refunds are steered
 * @param reason - a closed refund-failure code (`insufficient_funds`, `declined`, …), or `null`
 */
export const failRefundsOf = (orderId: string, reason: string | null): Cypress.Chainable<number> =>
    cy
        .env(['apiUrl'])
        .then(({ apiUrl }) =>
            cy.request({
                method: 'POST',
                url: `${String(apiUrl)}/__test/payments/refund-failure`,
                body: { orderId, reason }
            })
        )
        .its('status')
        .should('equal', 204);
