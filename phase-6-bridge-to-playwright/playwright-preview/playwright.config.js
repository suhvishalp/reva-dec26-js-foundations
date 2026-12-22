// @ts-check
// Real Playwright config. Every line uses JavaScript from Week 1.
import { defineConfig, devices } from '@playwright/test';   // 57 modules (named imports)

export default defineConfig({                                // 57 default export, 19 object
  testDir: './tests',
  timeout: 30_000,                                           // numeric separator = 30000
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,                           // 59 env vars, 8 ternary
  workers: process.env.CI ? 1 : undefined,
  reporter: [['html'], ['list']],                            // 23 arrays (of arrays)

  use: {                                                     // 20 nested object
    baseURL: process.env.BASE_URL ?? 'https://www.saucedemo.com', // 30 nullish coalescing
    headless: process.env.HEADED !== 'true',                 // 6 string comparison → boolean
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },

  projects: [                                                // 24 array of objects
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },  // 28 spread, 19 bracket notation
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
