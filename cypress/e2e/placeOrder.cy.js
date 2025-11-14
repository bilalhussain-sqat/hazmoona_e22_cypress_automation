import "../support/commands";
import {
  applyCoupon,
  assertFileDownloaded,
  clickBuyNow,
  clickFirstDownloadFormat,
  completeOrder,
  enterProductName,
  openCoupon,
  selectFirstProduct,
  verifyDownloadSection,
  visitCategory
} from "../support/pages/loginPage";

// Custom command for Hebrew/LTR input fields
Cypress.Commands.add("setInputValue", (selector, value) => {
  cy.get(selector)
    .clear()
    .click()
    .invoke('val', value)
    .trigger('input')
    .trigger('change');
});

describe('Hazmoona Tests', () => {
  const fileName = 'Hazmoona_Poster.pdf'; // expected downloaded file name
  const downloadsFolder = Cypress.config('downloadsFolder');

  it("Verify that User is able to Place Order and download in Print Pdf file", () => {

    cy.visit('/categories/baby-boy');
    cy.viewport(1440, 900);
    cy.intercept('GET', '/api/cart/getCartItems*').as('getCartItems');

    cy.get('.product-thumbnail-inner a')
      .first()
      .scrollIntoView()
      .should('be.visible')
      .invoke('removeAttr', 'target')
      .click();

    cy.get('.k-input-in-form')
      .first()
      .should('be.visible')
      .click()
      .clear()
      .type('Testing')
    cy.get('body').click(0, 90);

    cy.get('[id="cartbtn-buynow"]')
      .should('contain.text', 'Buy Now')
      .click({ timeout: 30000 })

    // Wait for the API call to complete
    cy.wait('@getCartItems').then((interception) => {
      expect(interception.response.statusCode).to.eq(200);

      cy.log('Cart Items:', JSON.stringify(interception.response.body));
    })

    cy.get('.label.coupon-toggle.mb-0 ')
      .should('contain.text', 'Have a coupon? Click here')
      .click()

    cy.get('#couponCodeInput')
      .click()
      .type('freezurech')

    cy.get('#basic-addon2')
      .should('be.visible')
      .click({ force: true });

    cy.get('.place-order-container')
      .should('contain.text', 'Complete Order (Free)')
      .click()

    cy.get('.modal-title', { timeout: 30000 })
      .should('contain.text', "Thank you for your purchase")

    cy.contains('button', 'Download').click();

    cy.get('.dp__title')
      .should('contain.text', 'Download your card')
    cy.get('.dp__format-text')
      .should('be.visible')
      .first()
      .click()

    cy.readFile(`${downloadsFolder}/${fileName}`, { timeout: 15000 })
      .should('exist'); // passes if file exists
  });

});
