// requires-module: account, delivery, inventory, orders, payments, products, returns, shop-tasks, tasks
/**
 * @module
 * OP50 · A hand refund's review reads in Italian. A counter sale paid in cash comes back in part,
 * so the refund stays owed by hand and the system opens a review. The server stores no text for it:
 * in `/it` the inbox filters it by its reason and shows the Italian title, and the task page words
 * the amount and shows the due date. Marking the refund returned closes it as cleared, which only
 * the API shows.
 */
import { counterSale, eventually, openStaffReturn } from '../../../support/e2e/steps';

/** The Italian title of the reason, the filter's option and the row's heading. */
const TITLE = 'Rimborso da fare a mano';

/** The slice of a task list this story reads. */
interface TaskListLike {
    items: { id: string }[];
}

/** The slice of a task this story reads. */
interface TaskLike {
    status: string;
    resolution?: string;
    review?: { reason: string; params?: { amount: string; currency: string } };
}

/** The open and closed "refund owed by hand" reviews. */
const refundReviews = (): Cypress.Chainable<TaskListLike | null> =>
    cy.apiAs<TaskListLike>('admin', 'POST', '/tasks/search', {
        kind: 'review',
        reason: 'manual_refund_owed'
    });

describe('OP50 · A hand refund review reads in Italian', () => {
    beforeEach(() => {
        cy.visit('/en');
        cy.restore();
        cy.visit('/en');
    });

    it('filters the review by its reason, words the amount and due date, and closes it as cleared', () => {
        const title = `E2E OP50 ${Date.now()}`;
        cy.createProduct({ title, onHand: 5 }).then((product) => {
            cy.loginAs('admin');
            counterSale({ title, quantity: 2, paidBy: 'Cash' }).then((orderId) => {
                openStaffReturn({
                    orderId,
                    productId: product.id,
                    quantity: 1,
                    reason: 'Other'
                }).then((returnId) => {
                    cy.step('the warehouse receives the parcel: the refund stays owed');
                    cy.switchUser('warehouse');
                    cy.visit(`/en/returns/${returnId}`);
                    cy.get('[data-test=return-receive]').click();
                    cy.get('[data-test=return-receive-form]').should('not.exist');

                    cy.step('in Italian the inbox filters the review by reason');
                    cy.switchUser('admin');
                    eventually(
                        () => refundReviews(),
                        (found) => (found?.items.length ?? 0) > 0
                    ).then((found) => {
                        const taskId = String(found?.items[0]?.id);
                        cy.apiAs<TaskLike>('admin', 'GET', `/tasks/${taskId}`).then((task) => {
                            const figures = task?.review?.params;
                            expect(
                                Math.round(Number(figures?.amount) * 100),
                                'the figure is the one unit'
                            ).to.equal(Math.round(Number(product.price) * 100));
                            // The dictionary's money, as the app formats it in Italian.
                            const amount = new Intl.NumberFormat('it', {
                                style: 'currency',
                                currency: String(figures?.currency)
                            }).format(Number(figures?.amount));

                            cy.visit('/it/tasks');
                            cy.pickOption('[data-test=filter-reason]', TITLE);
                            cy.get('[data-test=search-submit]').click();
                            cy.get('[data-test=task-item]')
                                .should('have.length', 1)
                                .and('contain.text', TITLE);

                            cy.step('the task page words the amount and shows the due date');
                            cy.get('[data-test=task-open]').click();
                            cy.get('[data-test=task-detail]').should('contain.text', TITLE);
                            cy.get('[data-test=task-body]').should('contain.text', amount);
                            cy.get('[data-test=task-due]').should('contain.text', 'Scade');
                        });

                        cy.step('the moderator marks the refund returned: the review is cleared');
                        cy.switchUser('moderator');
                        cy.visit(`/en/orders/${orderId}/edit`);
                        cy.get('[data-test^=button-mark-returned-]')
                            .should('have.length', 1)
                            .click();
                        cy.get('[data-test=app-dialog-confirm]').click();
                        cy.get('[data-test^=button-mark-returned-]').should('not.exist');

                        eventually(
                            () => cy.apiAs<TaskLike>('admin', 'GET', `/tasks/${taskId}`),
                            (task) => task?.status === 'resolved'
                        ).should((task) => {
                            expect(task?.status).to.equal('resolved');
                            expect(task?.resolution).to.equal('cleared');
                        });
                    });
                });
            });
        });
    });
});
