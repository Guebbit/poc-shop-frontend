// requires-module: account, orders, invoicing, payments, shop-tasks, tasks
/**
 * @module
 * OP51 · A goodwill is credited twice. Staff issue a goodwill credit note by hand, then refund the
 * same amount on the order's edit page, and the refund issues a note of its own. A to-do says the
 * order may be credited twice and to reverse the note issued by hand. Reversing it issues a debit
 * note and leaves the to-do open; refunding the rest of the payment closes it.
 *
 * Demo only: the order is the seeded `order.paidInvoiced`.
 */
import { eventually, giveGoodwill } from '../../../support/e2e/steps';

/** The goodwill amount, given by hand and then refunded. */
const GOODWILL = '1.00';

/** One to-do as far as this story reads it. */
interface TaskLike {
    id: string;
    status: string;
    resolution?: string;
    review?: { reason: string; params?: { notes: { byHand: boolean; reversible: boolean }[] } };
}

/** The open and closed "possible double credit" reviews. */
const doubleCredits = (): Cypress.Chainable<{ items: TaskLike[] } | null> =>
    cy.apiAs<{ items: TaskLike[] }>('admin', 'POST', '/tasks/search', {
        kind: 'review',
        reason: 'credited_twice'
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

describe('OP51 · A goodwill is credited twice', () => {
    beforeEach(() => {
        cy.skipUnlessDemo();
        cy.visit('/en');
        cy.restore();
        cy.visit('/en');
    });

    it('opens a to-do, keeps it open after the reversal, and closes it with the rest refunded', () => {
        cy.subjectId('order.paidInvoiced').then((orderId) => {
            cy.step('the admin gives a goodwill note on the invoiced order');
            cy.loginAs('admin');
            cy.visit(`/en/orders/${orderId}`);
            cy.get('[data-test=order-document-row]').should('have.length', 1);
            giveGoodwill(GOODWILL, 'The parcel was late.');
            cy.get('[data-test=order-document-row]').should('have.length', 2);

            cy.step('then refunds the same amount, which issues a note of its own');
            cy.visit(`/en/orders/${orderId}/edit`);
            refund(GOODWILL);

            cy.step(
                'a to-do says the order may be credited twice, and to reverse the note by hand'
            );
            eventually(
                () => doubleCredits(),
                (found) => (found?.items.length ?? 0) > 0
            ).then((found) => {
                const task = found?.items[0];
                const taskId = String(task?.id);
                expect(
                    task?.review?.params?.notes.filter(
                        ({ byHand, reversible }) => byHand && reversible
                    )
                ).to.have.length(1);

                cy.visit(`/en/tasks/${taskId}`);
                cy.get('[data-test=task-body]')
                    .should('contain.text', 'This order may be credited twice:')
                    .and('contain.text', 'issued by hand on')
                    .and('contain.text', 'issued by a refund on')
                    .and('contain.text', 'press Reverse on that note');

                cy.step('Reverse the note issued by hand: a debit note cancels it');
                cy.visit(`/en/orders/${orderId}`);
                cy.get('[data-test=order-document-row]').should('have.length', 3);
                cy.get('[data-test=order-document-reverse]').should('have.length', 1).click();
                cy.get('[data-test=reverse-credit-note-submit]').click();
                cy.contains('The credit note was reversed.').should('exist');
                cy.get('[data-test=order-document-row]').should('have.length', 4);
                cy.get('[data-test=order-document-row]')
                    .last()
                    .should('contain.text', 'Debit note');
                cy.get('[data-test=order-document-reverse]').should('not.exist');

                cy.step('a reversal does not close the to-do');
                cy.apiAs<TaskLike>('admin', 'GET', `/tasks/${taskId}`)
                    .its('status')
                    .should('equal', 'new');

                cy.step('the rest goes back: the to-do closes by itself');
                cy.visit(`/en/orders/${orderId}/edit`);
                refund();
                eventually(
                    () => cy.apiAs<TaskLike>('admin', 'GET', `/tasks/${taskId}`),
                    (read) => read?.status === 'resolved'
                ).should((read) => {
                    expect(read?.status).to.equal('resolved');
                    expect(read?.resolution).to.equal('cleared');
                });
            });
        });
    });
});
