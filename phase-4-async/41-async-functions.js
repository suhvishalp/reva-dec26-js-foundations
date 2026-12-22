// =============================================================
// Topic 41: Async Functions (async keyword, promise return behaviour)
// Run: node phase-4-async/41-async-functions.js
// =============================================================
const util = require('node:util');

// --- Step 1: An async function ALWAYS returns a promise -----------
console.log('--- async always returns a Promise ---');
function normalGetTitle() {
  return 'Swag Labs';
}
async function asyncGetTitle() {
  return 'Swag Labs';               // automatically wrapped in Promise.resolve()
}
console.log('normal :', normalGetTitle());
console.log('async  :', util.inspect(asyncGetTitle()));

// To get the value you need .then() or await
asyncGetTitle().then((title) => console.log('via .then →', title));

// --- Step 2: Throwing inside async = rejected promise -------------
async function failingStep() {
  throw new Error('Element not found');
}
const rejected = failingStep();
rejected.catch((e) => console.log('\n--- throw → rejection ---\n  caught:', e.message));

// --- Step 3: Returning a promise from an async function ----------
async function fetchToken() {
  return new Promise((resolve) => setTimeout(() => resolve('token-xyz'), 100));
}
fetchToken().then((t) => console.log('\n--- returning a promise ---\n  token:', t, '(not double-wrapped)'));

// --- Step 4: Every syntax form -------------------------------------
async function declaration() { return 'declaration'; }
const expression = async function () { return 'expression'; };
const arrow = async () => 'arrow';
const withParams = async ({ page }) => `destructured ${page}`;  // 🎭 Playwright test shape
const obj = { async method() { return 'object method'; } };
class LoginPage { async login() { return 'class method'; } }

setTimeout(async () => {
  console.log('\n--- Syntax forms ---');
  console.log(' ', await declaration());
  console.log(' ', await expression());
  console.log(' ', await arrow());
  console.log(' ', await withParams({ page: 'page-object' }));
  console.log(' ', await obj.method());
  console.log(' ', await new LoginPage().login());
}, 300);

// --- Step 5: The async function runs synchronously until its first await ---
setTimeout(() => {
  console.log('\n--- When does the body run? ---');
  async function demo() {
    console.log('  2. inside demo, before await (runs synchronously)');
    await null;
    console.log('  4. inside demo, after await (runs later, as a microtask)');
  }
  console.log('  1. before calling demo');
  demo();
  console.log('  3. after calling demo (demo returned a pending promise)');
}, 500);

// --- Step 6: 🎭 Why test callbacks are async ---------------------------
setTimeout(() => {
  console.log('\n--- Playwright context ---');
  console.log("  test('login', async ({ page }) => { await page.goto('/'); })");
  console.log('  • async lets you use await inside the callback');
  console.log('  • the callback returns a Promise, and Playwright awaits it');
  console.log('    to know when your test has FINISHED (or failed)');
}, 700);
