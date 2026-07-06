const { defineConfig } = require('@playwright/test')

module.exports = defineConfig({
  testDir: './scripts',
  timeout: 60000,
  use: {
    baseURL: 'http://localhost:3000',
    viewport: { width: 1280, height: 900 },
    screenshot: 'off',
    channel: undefined,
  },
})
