// =============================================================
// Topic 61: Reading Playwright Code: build a MINI PLAYWRIGHT
// Run: node phase-6-bridge-to-playwright/61-reading-playwright-code.js
// -------------------------------------------------------------
// We implement test(), test.describe(), test.beforeEach(), fixtures
// ({ page }) and an async expect() with auto-retry, using ONLY the
// JavaScript from this week. Then we write tests that look exactly
// like real Playwright tests.
// =============================================================
const { createPage } = require('../phase-5-oop/pom-example/fake-browser');

// ======================== THE "LIBRARY" ========================
// (what `@playwright/test` gives you)

const registry = [];                    // 23 arrays
const hooks = { beforeEach: [] };       // 19 objects
let suitePrefix = '';

function test(title, fn) {              // 17 higher-order function
  registry.push({ title: suitePrefix + title, fn });
}
test.describe = (name, fn) => {         // functions are objects, so they can have properties (16)
  const previous = suitePrefix;
  suitePrefix = `${previous}${name} › `;
  fn();
  suitePrefix = previous;
};
test.beforeEach = (fn) => hooks.beforeEach.push(fn);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));  // 36 timers + 38 promises

// expect() returns an object of matchers (21 object methods).
// For locators the matchers are ASYNC and RETRY until timeout, like Playwright's
// "web-first assertions". That's why you must `await` them.
function expect(target) {
  const isLocator = typeof target?.textContent === 'function'; // 30 optional chaining

  async function retry(check, describe, timeout = 1000) {      // 41 async, 11 default param
    const start = Date.now();
    let last;
    while (Date.now() - start < timeout) {                     // 9 while loop
      try {
        last = await check();                                   // 42 await
        if (last.pass) return;
      } catch (e) {
        last = { pass: false, received: e.message };            // 43 try/catch
      }
      await sleep(50);
    }
    throw new Error(`${describe}\n       Received: ${JSON.stringify(last?.received)}`);
  }

  if (isLocator) {
    return {
      toHaveText: (expected) =>
        retry(async () => {
          const text = await target.textContent();
          const pass = expected instanceof RegExp ? expected.test(text) : text === expected; // 32 regex
          return { pass, received: text };
        }, `expect(locator('${target.selector}')).toHaveText(${expected})`),
      toBeVisible: () =>
        retry(async () => ({ pass: await target.isVisible(), received: 'hidden' }),
          `expect(locator('${target.selector}')).toBeVisible()`),
    };
  }

  // Plain values: synchronous matchers (no await needed)
  return {
    toBe(expected) {
      if (target !== expected) throw new Error(`expect(${JSON.stringify(target)}).toBe(${JSON.stringify(expected)})`);
    },
    toEqual(expected) {
      if (JSON.stringify(target) !== JSON.stringify(expected)) {
        throw new Error(`expect(received).toEqual(expected)\n       Expected: ${JSON.stringify(expected)}\n       Received: ${JSON.stringify(target)}`);
      }
    },
    toBeGreaterThan(n) {
      if (!(target > n)) throw new Error(`expect(${target}).toBeGreaterThan(${n})`);
    },
  };
}
// Page-level matcher: expect(page).toHaveURL(regex)
expect.page = (page) => ({
  toHaveURL: async (regex) => {
    await sleep(10);
    if (!regex.test(page.url())) throw new Error(`expect(page).toHaveURL(${regex})\n       Received: "${page.url()}"`);
  },
});

async function runAll() {               // 47 for...of with await
  console.log(`Running ${registry.length} tests using 1 worker\n`);
  const results = [];
  for (const { title, fn } of registry) {
    const fixtures = { page: createPage(), browserName: 'chromium' }; // fresh page per test
    const start = Date.now();
    try {
      for (const hook of hooks.beforeEach) await hook(fixtures);
      await fn(fixtures);                // ← YOUR async ({ page }) => {...} is called HERE
      results.push({ title, status: 'passed', ms: Date.now() - start });
      console.log(`  ✓ ${title} (${Date.now() - start}ms)`);
    } catch (error) {
      results.push({ title, status: 'failed', ms: Date.now() - start });
      console.log(`  ✘ ${title}\n       ${error.message}`);
    }
  }
  const summary = results.reduce((acc, r) => ({ ...acc, [r.status]: (acc[r.status] ?? 0) + 1 }), {}); // 26 reduce, 28 spread
  console.log(`\n  ${summary.passed ?? 0} passed, ${summary.failed ?? 0} failed`);
}

// ======================== YOUR TEST FILE ========================
// (what you write next week, nearly identical to real Playwright)

const users = [                                                   // 24 arrays of objects
  { username: 'standard_user', password: 'secret_sauce' },
];

test.describe('Swag Labs', () => {
  test.beforeEach(async ({ page }) => {                           // 27 parameter destructuring
    await page.goto('/');
  });

  for (const { username, password } of users) {                   // 25 for...of + destructuring
    test(`login as ${username}`, async ({ page }) => {            // 7 template literal
      await page.locator('#user-name').fill(username);
      await page.locator('#password').fill(password);
      await page.locator('#login-button').click();
      await expect.page(page).toHaveURL(/inventory/);             // real: await expect(page).toHaveURL(/inventory/)
      await expect(page.locator('.title')).toHaveText('Products'); // web-first: await!
    });
  }

  test('product list is not empty', async ({ page }) => {
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
    const names = await page.locator('.inventory_item_name').allTextContents();
    expect(names.length).toBeGreaterThan(0);                       // plain value: no await
  });

  test('locked out user sees an error (demo failure: wrong text)', async ({ page }) => {
    await page.locator('#user-name').fill('locked_out_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
    await expect(page.locator('[data-test="error"]')).toHaveText(/account suspended/);
  });
});

runAll();
