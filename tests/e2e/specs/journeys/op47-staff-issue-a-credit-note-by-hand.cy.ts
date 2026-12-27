// requires-module: account, orders, invoicing
/**
 * @module
 * OP47 · Staff issue a credit note by hand. Whoever may create a credit note opens the paid
 * order the to-do points at (`staffPages.order`), reads its tax documents, and issues a credit note
 * for the returned goods: the reason is required, the quantity cannot be nothing, and a note for
 * a line the order has lands in the document list and in the buyer's own list. Opened again, the
 * window lists that note and counts its unit as credited. No refund is made here: the note is the
 * document, the money is the payment's.
 *
 * The order is the seeded `order.paidInvoiced` (paid with "I want an invoice" ticked), so it
 * carries a numbered invoice. Demo only: the seed is the scenario's.
 */
import { creditNotesOf } from '../../../support/e2e/steps';

const REASON = 'The bag arrived torn open.';

describe('OP47 · Staff issue a credit note by hand', () => {
    beforeEach(() => {
        cy.skipUnlessDemo();
        cy.visit('/en');
        cy.restore();
        cy.visit('/en');
    });

    it('refuses an empty note, then issues one for the returned goods', () => {
        cy.subjectId('order.paidInvoiced').then((orderId) => {
            cy.step('the admin opens the paid order and reads its tax documents');
            cy.loginAs('admin');
            cy.visit(`/en/orders/${orderId}`);
            cy.get('[data-test=order-document-row]').should('have.length', 1);
            cy.get('[data-test=order-document-row]').first().should('contain.text', 'Invoice');

            cy.step('a note with no goods and no reason is refused, and nothing is issued');
            cy.get('[data-test=order-issue-credit-note]').click();

            cy.step('the dialog says to stop while a refund is still to be made');
            cy.get('[data-test=credit-note-stop]').should(
                'contain.text',
                'If you still have to refund, stop'
            );

            cy.get('[data-test=credit-note-submit]').click();
            cy.get('[data-test=credit-note-dialog]').should(
                'contain.text',
                'Say why the note is issued'
            );
            cy.apiAs<{ items: unknown[] }>('admin', 'GET', `/orders/${orderId}/credit-notes`)
                .its('items')
                .should('have.length', 0);

            cy.step('one returned unit with a reason: the note is issued');
            cy.get('[data-test^=credit-note-quantity-] input').first().type('1');
            cy.get('[data-test=credit-note-reason] textarea').type(REASON);
            cy.get('[data-test=credit-note-submit]').click();
            cy.contains('Credit note issued.').should('exist');
            cy.get('[data-test=credit-note-dialog]').should('not.exist');

            cy.step('the document list and the buyer both hold the credit note');
            cy.get('[data-test=order-document-row]').should('have.length', 2);
            cy.get('[data-test=order-document-row]').last().should('contain.text', 'Credit note');
            creditNotesOf('user', orderId).should((answer) =>
                expect(answer?.items).to.have.length(1)
            );

            cy.step('the window names the note issued by hand, and counts its unit as credited');
            cy.get('[data-test=order-issue-credit-note]').click();
            cy.get('[data-test^=credit-note-quantity-]')
                .first()
                .should('contain.text', '1 bought, 1 already credited')
                .find('label')
                .first()
                .invoke('text')
                .then((title) => {
                    cy.get('[data-test=credit-note-earlier-note]')
                        .should('have.length', 1)
                        .and('contain.text', 'returned goods, by hand')
                        .and('contain.text', `1 × ${title.trim()}`);
                });
            cy.get('[data-test=credit-note-dialog]').contains('button', 'Cancel').click();
            cy.get('[data-test=credit-note-dialog]').should('not.exist');
        });
    });
});
