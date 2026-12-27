// requires-module: account, orders, invoicing, shop-tasks, tasks
/**
 * @module
 * OP49 · A goodwill note blocks a category fix. Staff gave a goodwill note, then must move the
 * order's line to a 0 % category. The fix is refused, because the goodwill amount sits on the line's
 * VAT row with no product and would stay at the old VAT; the dialog says what to do and a to-do tells
 * the staff. They repair it in three steps: Reverse the note (a debit note cancels it), fix the
 * category, then issue the goodwill note again. The documents list ends with all six documents, the
 * buyer can list the debit note, and the to-do stays unresolved until staff close it by hand.
 *
 * Demo only: the order is the seeded `order.paidInvoiced`, one invoiced unit.
 */
import { eventually } from '../../../support/e2e/steps';

/** The goodwill amount, the same each time it is given. */
const GOODWILL = '1.00';

/** One order as far as this story reads it. */
interface OrderLike {
    items: { product: { title: string } }[];
}

/** One document row as far as this story reads it. */
interface DocumentsLike {
    items: { kind: string; reversible: boolean }[];
}

/** One to-do as far as this story reads it. */
interface TaskLike {
    status: string;
    review?: { reason: string; params?: { notes: { reversible: boolean }[] } };
}

/** The open and closed reviews of a refused VAT category fix. */
const blockedReviews = (): Cypress.Chainable<{ items: TaskLike[] } | null> =>
    cy.apiAs<{ items: TaskLike[] }>('admin', 'POST', '/tasks/search', {
        kind: 'review',
        reason: 'line_category_blocked'
    });

/**
 * Issues a goodwill note through the dialog.
 *
 * @param reason - the reason written on it
 */
const giveGoodwill = (reason: string): void => {
    cy.get('[data-test=order-issue-credit-note]').click();
    cy.get('[data-test=credit-note-mode-goodwill] input').check({ force: true });
    cy.get('[data-test=credit-note-goodwill-amount] input').type(GOODWILL);
    cy.get('[data-test=credit-note-reason] textarea').type(reason);
    cy.get('[data-test=credit-note-submit]').click();
    cy.contains('Credit note issued.').should('exist');
};

/**
 * Presses "Fix a line's VAT category" for the order's one line, to zero-rated.
 *
 * @param title - the line's product title
 */
const fixToZeroRated = (title: string): void => {
    cy.get('[data-test=order-fix-line-category]').click();
    cy.pickOption('[data-test=line-category-line]', title);
    cy.pickOption('[data-test=line-category-category]', 'Zero-rated: taxed at 0%');
    cy.get('[data-test=line-category-submit]').click();
};

describe('OP49 · A goodwill note blocks a category fix', () => {
    beforeEach(() => {
        cy.skipUnlessDemo();
        cy.visit('/en');
        cy.restore();
        cy.visit('/en');
    });

    it('refuses the fix, then repairs it: reverse, fix, issue the goodwill note again', () => {
        cy.subjectId('order.paidInvoiced').then((orderId) => {
            cy.step('the admin gives a goodwill note on the invoiced order');
            cy.loginAs('admin');
            cy.visit(`/en/orders/${orderId}`);
            cy.get('[data-test=order-document-row]').should('have.length', 1);
            giveGoodwill('The parcel was late.');
            cy.get('[data-test=order-document-row]').should('have.length', 2);

            cy.step('fixing the line to zero-rated is refused: the dialog says what to do first');
            cy.apiAs<OrderLike>('admin', 'GET', `/orders/${orderId}`).then((order) => {
                const title = order?.items[0]?.product.title ?? '';
                fixToZeroRated(title);
                cy.get('[data-test=line-category-error]').should('contain.text', 'Reverse');
                cy.get('[data-test=order-document-row]').should('have.length', 2);

                cy.step('a to-do tells the staff, and the invoice was left as it was');
                eventually(
                    () => blockedReviews(),
                    (found) => (found?.items.length ?? 0) > 0
                ).should((found) => {
                    const review = found?.items[0]?.review;
                    expect(review?.reason).to.equal('line_category_blocked');
                    expect(review?.params?.notes.some(({ reversible }) => reversible)).to.equal(
                        true
                    );
                });
                cy.contains('[data-test=line-category-dialog] button', 'Cancel').click();

                cy.step('Reverse the goodwill note: a debit note cancels it');
                cy.get('[data-test=order-document-reverse]').should('have.length', 1).click();
                cy.get('[data-test=reverse-credit-note-submit]').click();
                cy.contains('The credit note was reversed.').should('exist');
                cy.get('[data-test=order-document-row]').should('have.length', 3);
                cy.get('[data-test=order-document-row]')
                    .last()
                    .should('contain.text', 'Debit note');
                cy.get('[data-test=order-document-reverse]').should('not.exist');

                cy.step('the fix now goes through: the invoice is cancelled and issued again');
                fixToZeroRated(title);
                cy.contains('The invoice was reissued.').should('exist');
                cy.get('[data-test=order-document-row]').should('have.length', 5);

                cy.step('the goodwill note is given again, on the new invoice: six documents');
                giveGoodwill('The parcel was late, again.');
                cy.get('[data-test=order-document-row]').should('have.length', 6);
            });

            cy.step('the buyer lists the debit note, and the new note can be reversed in its turn');
            cy.apiAs<{ items: { creditNoteNumber: string }[] }>(
                'user',
                'GET',
                `/orders/${orderId}/debit-notes`
            )
                .its('items')
                .should('have.length', 1);
            cy.apiAs<DocumentsLike>('admin', 'GET', `/orders/${orderId}/documents`).then(
                (documents) => {
                    const kinds = documents?.items.map(({ kind }) => kind) ?? [];
                    // The reissued invoice and the note cancelling the old one share `issuedAt`,
                    // and "oldest first" orders no equal dates: only the two ends are fixed.
                    expect(kinds[0]).to.equal('invoice');
                    expect(kinds.at(-1)).to.equal('credit_note');
                    expect(kinds).to.have.members([
                        'invoice',
                        'credit_note',
                        'debit_note',
                        'credit_note',
                        'invoice',
                        'credit_note'
                    ]);
                    expect(documents?.items.filter(({ reversible }) => reversible)).to.have.length(
                        1
                    );
                }
            );

            cy.step('the to-do stays unresolved until staff close it by hand');
            blockedReviews().should((found) => {
                expect(found?.items.map(({ status }) => status)).to.deep.equal(['new']);
            });
        });
    });
});
