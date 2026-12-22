/**
 * Typed door onto the invoicing module's e2e lever: what the demo backend's fake e-invoice network
 * answers for an order's invoice.
 *
 * @module
 */

/**
 * Tells the fake e-invoice network what to answer for an order's invoice the next time it is sent
 * (the demo backend's `POST /__test/invoicing/einvoice-outcome`). Demo only.
 *
 * @param orderId - the order whose invoice is steered
 * @param outcome - what the network answers; a rejection names its kind and, optionally, its words
 * @param outcome.status - `accepted`, `pending` or `rejected`
 * @param outcome.rejectionKind - `never_issued` (staff can send it again) or `refused_by_buyer`
 * @param outcome.rejectionReason - the network's own words
 */
export const steerEInvoiceOf = (
    orderId: string,
    outcome: {
        status: 'accepted' | 'pending' | 'rejected';
        rejectionKind?: 'never_issued' | 'refused_by_buyer';
        rejectionReason?: string;
    }
): Cypress.Chainable<number> =>
    cy
        .env(['apiUrl'])
        .then(({ apiUrl }) =>
            cy.request({
                method: 'POST',
                url: `${String(apiUrl)}/__test/invoicing/einvoice-outcome`,
                body: { orderId, ...outcome }
            })
        )
        .its('status')
        .should('equal', 204);
