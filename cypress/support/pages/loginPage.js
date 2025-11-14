const downloadsFolder = Cypress.config('downloadsFolder'); // default Cypress downloads folder

export function visitCategory() {
    cy.visit('/categories/baby-boy');
}

export function selectFirstProduct() {
    cy.get('.product-thumbnail-inner a')
        .first()
        .scrollIntoView()
        .should('be.visible')
        .invoke('removeAttr', 'target')
        .click();
}

export function enterProductName(name) {
    cy.get('.k-input-in-form')
        .first()
        .should('be.visible')
        .click()
        .clear()
        .type(name);

    cy.get('body').click(0, 90); // click outside to close dropdown
}

export function clickBuyNow() {
    cy.intercept('GET', '/api/cart/getCartItems*').as('getCartItems');

    cy.get('[id="cartbtn-buynow"]')
        .should('contain.text', 'Buy Now')
        .click();

    cy.wait('@getCartItems').then((interception) => {
        expect(interception.response.statusCode).to.eq(200);
        cy.log('Cart Items:', JSON.stringify(interception.response.body));
    });
}

export function openCoupon() {
    cy.get('.label.coupon-toggle.mb-0')
        .should('contain.text', 'Have a coupon? Click here')
        .click();
}

export function applyCoupon(code) {
    cy.get('#couponCodeInput')
        .click()
        .type(code);

    cy.get('#basic-addon2')
        .should('be.visible')
        .click({ force: true });
}

export function completeOrder() {
    cy.get('.place-order-container')
        .should('contain.text', 'Complete Order (Free)')
        .click();
}

export function verifyTitleDownloadModal() {
    cy.get('.modal-title', { timeout: 30000 })
        .should('contain.text', "Thank you for your purchase");
}

export function verifyDownloadSection() {
    cy.get('.dp__title', { timeout: 30000 })
        .should('contain.text', 'Download your card');
}

export function clickFirstDownloadFormat() {
    cy.get('.dp__format-text')
        .should('be.visible')
        .first()
        .click();
}

export function assertFileDownloaded(fileName) {
    cy.readFile(`${downloadsFolder}/${fileName}`, { timeout: 15000 })
        .should('exist'); // passes if file exists
}

// cypress/pages/orderEditPage.js

export function clickEditButton() {
    cy.get('.editt-btn.flex-grow-0')
        .should('contain.text', 'Edit')
        .click();
}

export function editOrderText(text) {
    cy.get('.k-container').eq(1)
        .should('be.visible')
        .click()
        .clear()
        .type(text);
}

export function saveChangesAndDownload() {
    cy.get('[id="save-order-edit-btn"]', { timeout: 60000 })
        .should('contain.text', 'Save changes and download')
        .click({ timeout: 30000 });
}
