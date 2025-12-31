// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright Configuration for DemoQA Assignment
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  
  // Reporter configurations
  reporter: [
    ['html'],
    ['list'],
    ['junit', { outputFile: 'test-results/junit.xml' }]
  ],
  
  // Global timeout for each test
  timeout: 60000,
  
  // Expect timeout
  expect: {
    timeout: 10000,
  },
  
  // Shared settings for all tests
  use: {
    // Base URL for navigation
    baseURL: 'https://demoqa.com',
    
    // Trace for debugging
    trace: 'on-first-retry',
    
    // Screenshot on failure
    screenshot: 'only-on-failure',
    
    // Video on failure
    video: 'retain-on-failure',
    
    // Action and navigation timeouts
    actionTimeout: 15000,
    navigationTimeout: 30000,
  },

  // Browser configurations
  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        headless: false,  // Set to true for headless mode
        launchOptions: {
          slowMo: 500,    // Slow down for better visibility (500ms delay)
        },
      },
    },
  ],
});
