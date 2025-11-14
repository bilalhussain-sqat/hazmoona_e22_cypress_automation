🧪 Cypress Testing – Setup & Run Guide

This guide explains how to install Cypress, set up the test environment from scratch, and run tests locally or in CI.

📁 Project Structure (Recommended)
project-root/
│
├── cypress/
│   ├── e2e/
│   │   └── example.cy.js
│   ├── fixtures/
│   ├── support/
│   │   ├── commands.js
│   │   └── e2e.js
│
├── cypress.config.js
├── package.json
└── README.md

🚀 1. Prerequisites

Before running Cypress, ensure you have:

Node.js (LTS recommended)

npm or yarn

Check your versions:

node -v
npm -v


If Node.js is missing, download it from:
https://nodejs.org

📦 2. Install Dependencies

If this is a fresh project or if you're setting up Cypress:

npm install


If Cypress is not installed yet:

npm install cypress --save-dev

🛠️ 3. Initialize Cypress (first time only)
npx cypress open


This command will automatically create:

cypress/ folder

Example tests

Configuration files

🧭 4. Running Cypress Tests
▶️ Interactive Mode (GUI)
npx cypress open


Select E2E Testing, choose a browser, and run tests visually.

⏩ Headless Mode (Terminal)

This is ideal for CI/CD pipelines:

npx cypress run


Run with a specific browser:

npx cypress run --browser chrome

⚙️ 5. Cypress Configuration

Configuration lives in:

cypress.config.js


Example:

const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://localhost:3000",
    viewportWidth: 1280,
    viewportHeight: 720,
    supportFile: "cypress/support/e2e.js",
  },
});

📝 6. Creating Tests

Place test files inside:

cypress/e2e/


Example:

describe('Homepage', () => {
  it('loads successfully', () => {
    cy.visit('/');
    cy.contains('Welcome');
  });
});

🧹 7. Helpful Commands

Clear Cypress cache:

npx cypress cache clear


Verify Cypress installation:

npx cypress verify
