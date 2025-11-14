module.exports = {
  e2e: {
    baseUrl: "https://stage.hazmoona.com", // no trailing slash
    viewportWidth: 1920,
    viewportHeight: 1080,
    setupNodeEvents(on, config) {
      // implement node event listeners here
      return config;
    },
    downloadsFolder: 'cypress/downloads',
  },
};
