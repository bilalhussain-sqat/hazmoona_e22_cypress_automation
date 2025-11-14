// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })


Cypress.Commands.add('typeFromKeyboard', (text) => {
    text.split('').forEach(char => {
        cy.contains('.keyboard-key', char).click({ force: true });
    });
});
// cypress/support/commands.js
Cypress.Commands.add('getIframeBody', (iframeSelector) => {
    // Get the iframe > document > body
    return cy
        .get(iframeSelector)
        .its('0.contentDocument.body')
        .should('not.be.empty')
        .then(cy.wrap);
});


Cypress.Commands.add("setInputValue", (selector, value) => {
    cy.get(selector)
        .clear()
        .click()
        .invoke('val', value)
        .trigger('input')
        .trigger('change');
});