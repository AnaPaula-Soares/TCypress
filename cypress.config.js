const { defineConfig } = require("cypress");

module.exports = defineConfig({
  video: true,
  e2e: {
    baseUrl: 'http://localhost:8000/cadastro/',
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
