import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// Loads local test endpoints and credentials. CI supplies the same values as environment variables.
dotenv.config({ path: path.resolve(__dirname, '.env') });

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  // Prevents focused tests from reaching CI; retries only transient CI failures.
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  // Centralized limits for tests, assertions, actions, and navigation.
  timeout: 30_000,
  expect: { timeout: 5_000 },
  // Produces a browsable local report and concise terminal output.
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: process.env.UI_BASE_URL,
    // Sauce Demo exposes stable selectors through data-test attributes.
    testIdAttribute: 'data-test',
    actionTimeout: 10_000,
    navigationTimeout: 15_000,
    // Preserves diagnostic artifacts only when a test needs investigation.
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      // Authenticates once and writes storage state for authenticated UI tests.
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    },
    {
      // Runs Sauce Demo UI tests using Chromium after authentication setup.
      name: 'chromium-ui',
      testMatch: /ui\/.*\.spec\.ts/,
      dependencies: ['setup'],
      use: { ...devices['Desktop Chrome'] },
    },
    {
      // Runs the same UI scenarios in Firefox for cross-browser coverage.
      name: 'firefox-ui',
      testMatch: /ui\/.*\.spec\.ts/,
      dependencies: ['setup'],
      use: { ...devices['Desktop Firefox'] },
    },
    {
      // Runs the same UI scenarios in WebKit for cross-browser coverage.
      name: 'webkit-ui',
      testMatch: /ui\/.*\.spec\.ts/,
      dependencies: ['setup'],
      use: { ...devices['Desktop Safari'] },
    },
    {
      // Runs API-only tests with the ReqRes base URL and no browser dependency.
      name: 'api',
      testMatch: /api\/.*\.spec\.ts/,
      use: { baseURL: process.env.API_BASE_URL },
    },
  ],
});
