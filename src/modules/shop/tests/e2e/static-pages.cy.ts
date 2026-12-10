/**
 * @module
 * Cypress end-to-end spec driving the real app: the shop's About page renders, and the prose pages'
 * cross-links reach one another, ending on the legal notice with the operator's own name.
 */

describe('Static pages', () => {
    it('about renders and cross-links reach the other four', () => {
        cy.visit('/en/about');
        cy.get('#static-page-about').should('exist');

        cy.contains('a', 'FAQ').click();
        cy.get('#static-page-faq').should('exist');
        cy.get('[data-test=faq-entries]').should('exist');

        cy.contains('a', 'Terms of service').click();
        cy.get('#static-page-terms').should('exist');

        cy.contains('a', 'Privacy').click();
        cy.get('#static-page-privacy').should('exist');

        cy.contains('a', 'Legal notice').click();
        cy.get('#static-page-legal').should('exist');
        // The operator's name is the deployment's own (`NODE_LEGAL_NAME`): read it from the config.
        cy.env(['apiUrl'])
            .then(({ apiUrl }) => cy.request(`${String(apiUrl)}/config`))
            .then((response) => {
                const { legalName } = (response.body as { operator: { legalName: string } })
                    .operator;
                cy.get('[data-test=operator-identity]').should('contain.text', legalName);
            });
    });
});
