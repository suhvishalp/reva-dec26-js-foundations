# Phase 6: Bridge to Playwright (extra topics)

**Objective:** Fill the remaining gaps between "I know JavaScript" and "I can read and write a Playwright project".
These topics weren't in the original outline, but every Playwright project uses them on day one.

| # | Topic | Code |
|---|-------|------|
| 57 | Modules: `require`/`module.exports` and `import`/`export` | [57-modules/](57-modules/) |
| 58 | npm, `package.json`, `npx` | [58-npm-and-package-json.js](58-npm-and-package-json.js) |
| 59 | Environment variables & configuration | [59-env-and-config.js](59-env-and-config.js) |
| 60 | Dates, random and unique test data | [60-dates-and-test-data.js](60-dates-and-test-data.js) |
| 61 | Reading Playwright code: every concept mapped | [61-reading-playwright-code.js](61-reading-playwright-code.js) + [playwright-preview/](playwright-preview/) |
| 62 | 🏁 Final project | [62-final-project/](62-final-project/) |

---

## 57. Modules

Real projects split code into files: page objects in `pages/`, test data in `data/`, tests in `tests/`.
**Modules** let one file use code from another.

### CommonJS (CJS): Node's original system
```js
// math.js
function add(a, b) { return a + b; }
module.exports = { add };            // export

// app.js
const { add } = require('./math');   // import (destructuring!)
```

### ES Modules (ESM): the modern standard
```js
// utils.mjs
export const BASE_URL = 'https://shop.com';        // named export
export function formatPrice(n) { return `$${n}`; } // named export
export default class LoginPage {}                  // default export (one per file)

// app.mjs
import LoginPage, { BASE_URL, formatPrice } from './utils.mjs';
import * as utils from './utils.mjs';              // everything as one object
```

| | CommonJS | ES Modules |
|---|---|---|
| Export | `module.exports = {...}` | `export` / `export default` |
| Import | `const x = require('./x')` | `import x from './x.js'` |
| Enabled by | default in `.js` | `.mjs` extension **or** `"type": "module"` in package.json |
| Top-level `await` | ❌ | ✅ |
| File extension in import path | optional | **required** (`./x.js`) |

### Named vs default exports
- **Named**: many per file, imported with `{ curly braces }` using the **exact name**
- **Default**: one per file, imported **without braces**, and you choose the name

> 🎭 **Playwright connection:**
> ```js
> import { test, expect } from '@playwright/test';      // ESM, named imports
> const { test, expect } = require('@playwright/test'); // CommonJS, same thing
> import { LoginPage } from '../pages/LoginPage';       // your page objects
> import { users } from '../data/users.js';             // test data from a JS module
> ```
> `npm init playwright@latest` can generate either style. Recognise both.

Run: `node phase-6-bridge-to-playwright/57-modules/commonjs/app.js` and `node phase-6-bridge-to-playwright/57-modules/esm/app.mjs`

---

## 58. npm, package.json and npx

| Tool | What it is |
|------|------------|
| **npm** | Node Package Manager: downloads libraries (packages) from the npm registry |
| **package.json** | Your project's ID card: name, scripts, dependencies |
| **node_modules/** | Where installed packages live (never commit it, never edit it) |
| **package-lock.json** | Exact installed versions, so everyone gets the same thing (do commit it) |
| **npx** | Runs a package's command without installing it globally |

### Commands you'll use next week
```bash
npm init playwright@latest        # scaffold a Playwright project
npm install                       # install everything listed in package.json
npm install -D @playwright/test   # add a dev dependency
npx playwright install            # download browsers
npx playwright test               # run all tests
npx playwright test --headed      # watch the browser
npx playwright test --ui          # UI mode
npx playwright test login.spec.js # one file
npx playwright show-report        # open the HTML report
npx playwright codegen https://example.com   # record actions into code
```

### package.json anatomy
```json
{
  "name": "my-playwright-tests",
  "type": "commonjs",
  "scripts": {
    "test": "playwright test",
    "test:headed": "playwright test --headed"
  },
  "devDependencies": {
    "@playwright/test": "^1.49.0"
  }
}
```
- `npm test` / `npm run test:headed` runs the scripts
- `dependencies` = needed to **run** the app; `devDependencies` = only for **development/testing** (Playwright goes here)
- `^1.49.0` = "1.49.0 or any newer 1.x" ([semantic versioning](https://semver.org): MAJOR.MINOR.PATCH)

---

## 59. Environment Variables & Configuration

**Never hard-code secrets** (passwords, API keys) or environment URLs in test files.

```js
const baseURL = process.env.BASE_URL ?? 'https://qa.shop.com';
const password = process.env.TEST_PASSWORD;          // set outside the code
if (!password) throw new Error('TEST_PASSWORD is not set');
```

Setting them:
```bash
# Mac/Linux
BASE_URL=https://staging.shop.com npx playwright test
# Windows PowerShell
$env:BASE_URL="https://staging.shop.com"; npx playwright test
```

Teams usually keep them in a **`.env`** file (added to `.gitignore`!) and load it with the `dotenv` package,
or with Node's built-in `node --env-file=.env`. In CI (GitHub Actions, Jenkins) they come from **secrets**.

> 🎭 **Playwright connection:** `playwright.config.js` commonly reads
> `process.env.CI` (retries/workers), `process.env.BASE_URL` (baseURL), and `process.env.HEADED`.

---

## 60. Dates, Random and Unique Test Data

Tests that create data (sign-ups, orders) need **unique** values, or the second run fails with "email already exists".

```js
Date.now()                          // 1705312800000 (ms since 1970), unique-ish
new Date().toISOString()            // '2024-01-15T10:00:00.000Z'
const d = new Date(); d.setDate(d.getDate() + 7);   // a week from now
Math.random()                       // 0 ≤ n < 1
Math.floor(Math.random() * 100)     // 0–99
crypto.randomUUID()                 // 'b7e2...' (guaranteed unique)
`user_${Date.now()}@test.com`
```

⚠️ Months in `new Date(year, month, day)` are **0-based** (0 = January).
⚠️ Real projects often use the `@faker-js/faker` package for realistic names and addresses.

---

## 61. Reading Playwright Code: Every Concept Mapped

```js
import { test, expect } from '@playwright/test';           // 57 modules, 27 destructuring
import { LoginPage } from '../pages/LoginPage';            // 57 modules, 50 classes
import { users } from '../data/users.js';               // 57 modules, 24 arrays of objects

test.describe('Login', () => {                             // 17 callback, 13 arrow fn
  test.beforeEach(async ({ page }) => {                    // 41 async, 27 param destructuring
    await page.goto('/');                                  // 42 await, 38 promise
  });

  for (const { username, password } of users) {            // 25 for...of, 27 destructuring
    test(`login as ${username}`, async ({ page }) => {     // 7 template literal, 17 callback
      const loginPage = new LoginPage(page);               // 50 new, 56 dependency injection
      await loginPage.login(username, password);           // 52 async method
      await expect(page).toHaveURL(/inventory/);           // 32 regex, 42 await assertion
      const items = await page.locator('.item').allTextContents(); // 23 arrays
      expect(items.length).toBeGreaterThan(0);             // 5 comparison (sync expect: no await)
    });
  }
});
```

### `await expect(...)` vs `expect(...)`
| | Example | Await? | Why |
|---|---|---|---|
| **Web-first assertion** (checks the page, retries until timeout) | `await expect(locator).toBeVisible()` | ✅ **Yes** | Returns a promise: it waits and retries |
| **Plain value assertion** | `expect(items.length).toBe(3)` | ❌ No | Value already known, runs instantly |

### What needs `await` in Playwright?
| Needs `await` (returns a Promise) | No `await` (synchronous) |
|-----------------------------------|--------------------------|
| `page.goto()`, `page.reload()`, `page.title()` | `page.locator()`, `page.getByRole()`, `page.getByText()` |
| `locator.click()`, `.fill()`, `.check()`, `.hover()` | `locator.first()`, `.nth()`, `.filter()` |
| `locator.textContent()`, `.innerText()`, `.count()`, `.isVisible()` | `page.url()` |
| `expect(locator).toHaveText()` and other web-first assertions | `expect(value).toBe()` and other value assertions |
| `browser.newPage()`, `context.newPage()`, `request.get()` | building strings, arrays, objects |

**Rule of thumb:** if it talks to the browser, `await` it. Locators are just *descriptions* of elements, so
creating one doesn't touch the browser.

See [playwright-preview/](playwright-preview/) for a real Playwright project skeleton you'll use next week
(these files need `@playwright/test` installed, so they aren't run by `npm run check`).

---

## 62. 🏁 Final Project

[62-final-project/](62-final-project/): build a mini test framework against the simulated shop, using **every phase**:
JSON test data, env config, page objects, data-driven tests, async/await, `Promise.all`, error handling and a JSON report.

---

## ✅ Week 1 Exit Check
If you can explain every comment in the topic 61 code block without looking at the notes, you're ready for Playwright. 🎉
