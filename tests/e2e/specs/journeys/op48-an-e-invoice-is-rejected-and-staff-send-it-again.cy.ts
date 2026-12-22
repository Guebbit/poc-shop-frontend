// requires-module: account, orders, invoicing
/**
 * @module
 * OP48 · An e-invoice is rejected and staff send it again. The e-invoice network says the
 * invoice was never issued (a fixable data problem); the order's document list shows it rejected
 * with the network's words and a "Send again" button, and the shop's staff are told with a to-do.
 * The network then accepts: sending again lands, the list reads accepted and the button is gone.
 *
 * Demo only: the network is the fake double, steered by a lever, and the 15-minute sweep is run
 * on demand through the jobs lever. The order is the seeded `order.paidInvoiced`.
 */
import { steerEInvoiceOf } from '../../../../src/modules/invoicing/tests/e2e/harness';

const NETWORK_WORDS = 'The buyer code is not known to SdI.';

describe('OP48 · An e-invoice is rejected and staff send it again', () => {
    beforeEach(() => {
        cy.skipUnlessDemo();
        cy.visit('/en');
        cy.restore();
        cy.visit('/en');
    });

    it('shows the rejection with its words, then sends the same invoice again once accepted', () => {
        cy.subjectId('order.paidInvoiced').then((orderId) => {
            cy.step('the network will reject the invoice as never issued; the sweep sends it');
            steerEInvoiceOf(orderId, {
                status: 'rejected',
                rejectionKind: 'never_issued',
                rejectionReason: NETWORK_WORDS
            });
            cy.runJob('sweep-einvoices');

            cy.step('the admin reads the rejection on the order and the button to send again');
            cy.loginAs('admin');
            cy.visit(`/en/orders/${orderId}`);
            cy.get('[data-test=order-document-status]').should(
                'contain.text',
                `Rejected by the e-invoice network: ${NETWORK_WORDS}`
            );
            cy.get('[data-test=order-document-send]').should('have.length', 1);

            cy.step('the network now accepts; sending again lands and the button goes');
            steerEInvoiceOf(orderId, { status: 'accepted' });
            cy.get('[data-test=order-document-send]').click();
            cy.contains('Sent again.').should('exist');
            cy.get('[data-test=order-document-status]').should(
                'contain.text',
                'Accepted by the e-invoice network'
            );
            cy.get('[data-test=order-document-send]').should('not.exist');
        });
    });
});
