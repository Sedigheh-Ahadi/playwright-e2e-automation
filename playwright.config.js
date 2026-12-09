// @ts-check
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config();

/**
// ==========================================
// 1. LOAD ENVIRONMENT VARIABLES
// ==========================================
**/
dotenv.config();
/** 
// ==========================================
// 2. ENVIRONMENT-SPECIFIC CONFIGURATION
// ==========================================



**/

// ==========================================
// 2. ENVIRONMENT-SPECIFIC CONFIGURATION
// ==========================================

const environments = {
  development: {
    baseURL: process.env.DEV_BASE_URL,
    retries: 0,
    timeout: 120_000,
    workers: 2,
  },

  staging: {
    baseURL: process.env.STAGING_BASE_URL,
    retries: 2,
    timeout: 45_000,
    workers: 4,
  },

  production: {
    baseURL: process.env.PROD_BASE_URL,
    retries: 0,
    timeout: 30_000,
    workers: 2,
  },

  temporary: {
    baseURL: process.env.TEMP_BASE_URL,
    retries: 2,
    timeout: 45_000,
    workers: 4,
  },
};

// ==========================================
// 3. VALIDATE TARGET ENVIRONMENT
// ==========================================

const testEnv = process.env.TEST_ENV?.trim();

if (!testEnv) {
  throw new Error('TEST_ENV is not defined.');
}

if (
  testEnv !== 'development' &&
  testEnv !== 'staging' &&
  testEnv !== 'production' &&
  testEnv !== 'temporary'
) {
  throw new Error(
    `Invalid TEST_ENV: "${testEnv}". ` +
    'Supported environments: development, staging, ' +
    'production, temporary.'
  );
}

const settings = environments[testEnv];

const baseURL = settings.baseURL?.trim();

// Check if the base URL exists
if (!baseURL) {
  throw new Error(
    `Base URL is not defined for ${testEnv}.`
  );
}

// Check if the URL format is valid
let url

try {
  url = new URL(baseURL);
} catch {
  throw new Error(
    `Invalid base URL format for ${testEnv}.`
  );
}

// Check the URL protocol
if (
  url.protocol !== 'http:' &&
  url.protocol !== 'https:'
) {
  throw new Error(
    'Base URL must use HTTP or HTTPS.'
  );
}

// Require HTTPS in production
if (
  testEnv === 'production' &&
  url.protocol !== 'https:'
) {
  throw new Error(
    'Production environment must use HTTPS.'
  );
}

// Prevent credentials inside the URL
if (url.username || url.password) {
  throw new Error(
    'Base URL must not contain credentials.'
  );
}

// Prevent query strings and fragments in the base URL
if (url.search || url.hash) {
  throw new Error(
    'Base URL must not contain query parameters or fragments.'
  );
}

// ==========================================
// 5. PRODUCTION SAFETY
// ==========================================

const isProduction = testEnv === 'production';

if (
  isProduction &&
  process.env.ALLOW_PRODUCTION_TESTS !== 'true'
) {
  throw new Error(
    'Production testing requires explicit permission.'
  );
}

// ==========================================
// 6. PLAYWRIGHT CONFIGURATION
// ==========================================

// ==========================================
// 4. VALIDATE BASE URL
// ==========================================

export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  timeout: settings.timeout,

  retries: settings.retries,

  workers: settings.workers,

  // ----------------------------------------
  // Parallel execution
  // ----------------------------------------

  fullyParallel: !isProduction,

  // Prevent accidental test.only in CI
  forbidOnly: Boolean(process.env.CI),

  // ----------------------------------------
  // Assertion timeout
  // ----------------------------------------

  expect: {
    timeout: 5_000,
  },

  // ----------------------------------------
  // Test filtering
  // ----------------------------------------
  outputDir: './test-results',

  // ----------------------------------------
  // Reporters
  // ----------------------------------------

  reporter: [
    ['list'],

    ['html', {
      outputFolder: './playwright-report',
      open: 'never',
    }],

    ['junit', {
      outputFile: './results/junit.xml',
    }],
  ],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',
    baseURL: baseURL,

    headless: true,

    actionTimeout: 10_000,

    navigationTimeout: 20_000,

    screenshot: 'only-on-failure',

    video: 'retain-on-failure',

    trace: 'retain-on-failure',



  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'],
          viewport: {
          width: 1920,
          height: 1080,
        },
       },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'],
          viewport: {
          width: 1440,
          height: 900,
        },
       },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'],
         viewport: {
          width: 1280,
          height: 720,
        }
       },
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

