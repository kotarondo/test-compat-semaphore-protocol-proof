import { defineConfig } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright';

export default defineConfig({
  optimizeDeps: {
    exclude: ['@semaphore-protocol-mitonly/proof'],
  },
  test: {
    include: ['tests/*.test.js'],
    globals: true,
    testTimeout: 180000,
    setupFiles: ['tests/browser.setup.js'],
    browser: {
      enabled: true,
      headless: true,
      screenshotFailures: false,
      provider: playwright(),
      instances: [{ name: 'chromium', browser: 'chromium' }],
    },
  },
});
