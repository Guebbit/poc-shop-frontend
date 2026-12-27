// requires-module: account, delivery, inventory, invoicing, orders, payments, products, returns, shop-tasks, tasks
/**
 * @module
 * OP52 · Goods are credited twice. Staff credit one of two books sold at the counter by hand, then
 * the same book comes back as a return and the refund credits it again. A to-do says credited 2,
 * came back 1. The reverse window shows both notes and tells staff to stop if another book really
 * came back; reversing leaves nothing to reverse.
 *
 * Two more parts on the seeded `order.paidInvoiced`, demo only. A goodwill note loses its Reverse
 * once the whole payment is back. A goodwill for the whole invoice and a €1.00 refund: the window
 * closes and the order page keeps what to issue again.
 */
import { counterSale, eventually, giveGoodwill, openStaffReturn } from '../../../support/e2e/steps';

/** One row of the order's documents, as far as this story reads it. */
interface DocumentRow {
    kind: string;
    grandTotal: string;
    reversible: boolean;
    issueAgainAmount?: string;
}

/** The order's documents as the admin reads them, again until `isDone` likes them. */
const documentsUntil = (
    orderId: string,
    isDone: (rows: DocumentRow[]) => boolean
): Cypress.Chainable<DocumentRow[]> =>
    eventually(
        () =>
            cy
                .apiAs<{ items: DocumentRow[] }>('admin', 'GET', `/orders/${orderId}/documents`)
                .then((answer) => answer?.items ?? []),
        isDone
    ).then((rows) => {
        expect(isDone(rows), 'the documents caught up').to.equal(true);
        return cy.wrap(rows, { log: false });
    });

/**
 * On an order's edit page, refunds the payment with no cancellation.
 *
 * @param amount - the part to give back; omit for all that is left
 */
const refund = (amount?: string): void => {
    cy.get('[data-test=refund-amount] input').clear();
    if (amount) cy.get('[data-test=refund-amount] input').type(amount);
    cy.get('[data-test=button-refund-only]').should('not.be.disabled').click();
    cy.contains('Payment refunded. The order status is unchanged.').should('exist');
};

describe('OP52 · Goods are credited twice', () => {
    beforeEach(() => {
        cy.visit('/en');
        cy.restore();
        cy.visit('/en');
    });

    it('shows both notes and "stop" in the reverse window, and reverses the note by hand', () => {
        const title = `E2E OP52 ${Date.now()}`;
        cy.createProduct({ title, onHand: 5 }).then((product) => {
            cy.loginAs('admin');
            counterSale({ title, quantity: 2, paidBy: 'Cash' }).then((orderId) => {
                cy.step('the admin credits one of the two books by hand');
                cy.visit(`/en/orders/${orderId}`);
                cy.get('[data-test=order-document-row]').should('have.length', 1);
                cy.get('[data-test=order-issue-credit-note]').click();
                cy.get(`[data-test=credit-note-quantity-${product.id}] input`).type('1');
                cy.get('[data-test=credit-note-reason] textarea').type('The book arrived torn.');
                cy.get('[data-test=credit-note-submit]').click();
                cy.contains('Credit note issued.').should('exist');
                cy.get('[data-test=order-document-row]').should('have.length', 2);

                cy.step('later the same book comes back, and its refund credits it again');
                openStaffReturn({
                    orderId,
                    productId: product.id,
                    quantity: 1,
                    reason: 'Other'
                }).then((returnId) => {
                    cy.switchUser('warehouse');
                    cy.visit(`/en/returns/${returnId}`);
                    cy.get('[data-test=return-receive]').click();
                    cy.get('[data-test=return-receive-form]').should('not.exist');
                    cy.switchUser('moderator');
                    cy.visit(`/en/orders/${orderId}/edit`);
                    cy.get('[data-test^=button-mark-returned-]').should('have.length', 1).click();
                    cy.get('[data-test=app-dialog-confirm]').click();
                    cy.get('[data-test^=button-mark-returned-]').should('not.exist');
                    documentsUntil(orderId, (rows) => rows.length === 3);
                });

                cy.step('a to-do says the order may be credited twice, with the counts');
                eventually(
                    () =>
                        cy.apiAs<{ items: { id: string }[] }>('admin', 'POST', '/tasks/search', {
                            kind: 'review',
                            reason: 'credited_twice'
                        }),
                    (found) => (found?.items.length ?? 0) > 0
                ).then((found) => {
                    cy.switchUser('admin');
                    cy.visit(`/en/tasks/${String(found?.items[0]?.id)}`);
                    cy.get('[data-test=task-body]').should(
                        'contain.text',
                        `"${title}": credited 2, came back or were cancelled before shipping 1.`
                    );
                });

                cy.step('the reverse window says the same, names both notes and says to stop');
                cy.visit(`/en/orders/${orderId}`);
                cy.get('[data-test=order-document-row]').should('have.length', 3);
                cy.get('[data-test=order-document-reverse]').should('have.length', 1).click();
                cy.get('[data-test=reverse-credit-note-counts]').should(
                    'contain.text',
                    `"${title}": credited 2, came back or were cancelled before shipping 1.`
                );
                cy.get('[data-test=reverse-credit-note-notes] li')
                    .should('have.length', 2)
                    .and('contain.text', 'returned goods, by hand')
                    .and('contain.text', 'by a refund');
                cy.get('[data-test=reverse-credit-note-stop]').should(
                    'contain.text',
                    `If another "${title}" really came back, stop.`
                );
                cy.get('[data-test=reverse-credit-note-issue-again]').should('not.exist');

                cy.step('Reverse: a debit record, and no Reverse left');
                cy.get('[data-test=reverse-credit-note-submit]').click();
                cy.contains('The credit record was reversed.').should('exist');
                cy.get('[data-test=order-document-row]').should('have.length', 4);
                cy.get('[data-test=order-document-reverse]').should('not.exist');
                cy.get('[data-test=order-issue-again]').should('not.exist');
            });
        });
    });
});

describe('OP52 · Goodwill and the money that went back', () => {
    beforeEach(() => {
        cy.skipUnlessDemo();
        cy.visit('/en');
        cy.restore();
        cy.visit('/en');
    });

    it('offers no Reverse once the whole payment is back', () => {
        cy.subjectId('order.paidInvoiced').then((orderId) => {
            cy.loginAs('admin');
            cy.visit(`/en/orders/${orderId}`);
            cy.get('[data-test=order-document-row]').should('have.length', 1);
            giveGoodwill('1.00', 'The parcel was late.');
            cy.get('[data-test=order-document-row]').should('have.length', 2);
            cy.get('[data-test=order-document-reverse]').should('have.length', 1);

            cy.step('the whole payment goes back: the refund issues its own note');
            cy.visit(`/en/orders/${orderId}/edit`);
            refund();
            documentsUntil(orderId, (rows) => rows.length === 3);

            cy.visit(`/en/orders/${orderId}`);
            cy.get('[data-test=order-document-row]').should('have.length', 3);
            cy.get('[data-test=order-document-reverse]').should('not.exist');
        });
    });

    it('keeps what to issue again on the order page after the reversal', () => {
        cy.subjectId('order.paidInvoiced').then((orderId) => {
            cy.loginAs('admin');
            cy.visit(`/en/orders/${orderId}`);
            cy.get('[data-test=order-document-row]').should('have.length', 1);
            documentsUntil(orderId, (rows) => rows.length === 1).then(([invoice]) => {
                cy.step('a goodwill for the whole invoice, then €1.00 refunded');
                giveGoodwill(invoice.grandTotal, 'The whole order was late.');
                cy.get('[data-test=order-document-row]').should('have.length', 2);
                cy.visit(`/en/orders/${orderId}/edit`);
                refund('1.00');
                documentsUntil(orderId, (rows) =>
                    rows.some(({ issueAgainAmount }) => issueAgainAmount === '1.00')
                );

                cy.step('Reverse: the window closes, the page says to issue €1.00 again');
                cy.visit(`/en/orders/${orderId}`);
                cy.get('[data-test=order-document-reverse]').should('have.length', 1).click();
                cy.get('[data-test=reverse-credit-note-issue-again]').should(
                    'contain.text',
                    '€1.00'
                );
                cy.get('[data-test=reverse-credit-note-submit]').click();
                cy.get('[data-test=reverse-credit-note-dialog]').should('not.exist');
                cy.get('[data-test=order-document-row]').should('have.length', 3);
                cy.get('[data-test=order-issue-again]')
                    .should('contain.text', 'As "Goodwill amount": €1.00.')
                    .and('have.focus');
            });
        });
    });
});
