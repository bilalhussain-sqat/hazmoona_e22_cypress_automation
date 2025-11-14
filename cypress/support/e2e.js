// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands'
import "cypress-real-events/support";
  beforeEach(() => {
    localStorage.setItem(
      "SL_L_23361dd035530_SID",
      '{"cccfd6154dc4e304b3575b92fa0e5443f0d4d7ce":{"sessionId":"bQitgz8zCVPh6cZC4z2gZ","visitorId":"PiWPW2V9QYJFwnMygZlAc"}}'
    );
    localStorage.setItem(
      "_grecaptcha",
      "09ADiQh0cjQ3X3lHsTAPcmkOHzsaIdCtUECEA0LS1CHVUKUByPJ9qYwiM7kLGH4jNK7Koa5Sa0rNTxZbJMZ8UmgCrdd1-s9Nt0LZOf7UYfxciURen9n55-2uoMbXaZQ8Ej"
    );
    localStorage.setItem(
      "buyNowItem",
      '{"count":1,"customizationData":"{\"canvasObjects\":[{\"type\":\"textbox\",\"version\":\"4.6.0\"}]}"}'
    );
    localStorage.setItem("customerEmail", "bilal.sqat@gmail.com");
    localStorage.setItem("customerId", "69164093d42100d9d348e6fa");
    localStorage.setItem("logoColor", "#009eff");
    localStorage.setItem(
      "token-jwt",
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OTE2NDA5M2Q0MjEwMGQ5ZDM0OGU2ZmEiLCJpYXQiOjE3NjMxMDkxMzEsImV4cCI6MTc2MzcxMzkzMX0.uDfyWJ4ZlvDU_DQ5djR2SfQ6iVTwlK2WFjfNUGqP7ZU"
    );
  });
