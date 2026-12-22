# JavaScript for Playwright: One-Page Cheat Sheet

## Variables & types
```js
const url = 'https://shop.com';   // default choice
let count = 0;                    // only when reassigning
typeof 'x'   // 'string'   | Array.isArray([])  // true
Number('42') | parseFloat('$19.99'.replace('$', '')) | String(5)
===  !==                          // ALWAYS strict
// falsy: false 0 -0 0n '' null undefined NaN
```

## Strings
```js
`Hello ${name}`  .trim()  .toLowerCase()  .includes('x')  .startsWith('x')
.split(',')  .replace(/[$,]/g, '')  .slice(-4)  .padStart(3, '0')
```

## Functions
```js
function login(user, pass = 'secret') { return true; }   // declaration
const add = (a, b) => a + b;                               // arrow, implicit return
const fn = async ({ page }) => { await page.goto('/'); };  // 🎭 test callback shape
function log(first, ...rest) {}                            // rest parameters
```

## Objects & arrays
```js
user.name  user['first-name']  user?.address?.city  config.retries ?? 2
Object.keys(o)  Object.values(o)  Object.entries(o)
const { username, password } = user;        // destructuring
const [first, ...others] = list;
const copy = { ...defaults, ...overrides };  // spread (shallow)
const deep = structuredClone(obj);           // deep copy
arr.map(x => ...)  .filter(x => ...)  .find(x => ...)  .some()  .every()
arr.includes(x)  .reduce((acc, x) => acc + x, 0)  [...arr].sort((a, b) => a - b)
new Set(arr).size === arr.length             // no duplicates
JSON.parse(text)  JSON.stringify(obj, null, 2)
/ORD-\d{5}/.test(text)   text.match(/(\d+)/)[1]
```

## Loops
```js
for (const item of items) {}                    // values ✅ works with await
for (const [key, value] of Object.entries(o)) {}
for (const [i, item] of items.entries()) {}
items.forEach(item => {})                       // ❌ never with async
```

## Async ⭐
```js
const result = await somePromise;          // inside async functions
try { await step(); } catch (e) { throw e; } finally { await cleanup(); }
await Promise.all([a(), b()]);             // concurrent, fail-fast
await Promise.allSettled([a(), b()]);      // concurrent, report all
for (const u of users) { await login(u); } // sequential
const sleep = ms => new Promise(r => setTimeout(r, ms));
```
**Order:** sync code → microtasks (`.then`, after-`await`) → tasks (`setTimeout`)

## Classes (Page Object Model)
```js
class BasePage {
  constructor(page) { this.page = page; }
  async open(path) { await this.page.goto(path); }
}
class LoginPage extends BasePage {
  #secret = 'private';
  static helper() {}
  constructor(page) {
    super(page);                          // before `this`!
    this.username = page.locator('#username');
  }
  async login(u, p) { await this.username.fill(u); /* ... */ }
  get title() { return 'Login'; }
}
const loginPage = new LoginPage(page);
await loginPage.login('admin', 'admin123');
```

## Modules
```js
module.exports = { LoginPage };                    // CommonJS
const { LoginPage } = require('./LoginPage');
export class LoginPage {}                          // ESM
import { test, expect } from '@playwright/test';
```

## 🎭 Playwright: await or not?
| `await` ✅ (talks to the browser) | no `await` (sync) |
|---|---|
| `page.goto()` `locator.click()` `.fill()` `.textContent()` `.count()` | `page.locator()` `page.getByRole()` `.first()` `.nth()` |
| `await expect(locator).toBeVisible()` / `.toHaveText()` | `expect(value).toBe()` / `.toEqual()` |

**Forgot `await`?** You get steps out of order, `Promise { <pending> }` values, "page has been closed"
errors, or worst of all, **assertions that silently never run**.
