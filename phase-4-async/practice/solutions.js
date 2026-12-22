// =============================================================
// Phase 4 Practice: SOLUTIONS
// Run: node phase-4-async/practice/solutions.js
// =============================================================
const { createFakePage, runTest, expectText, sleep } = require('../fake-page');

async function main() {
  // ---------------- Exercise 1 ----------------
  await runTest('Exercise 1: login', async ({ page }) => {
    await page.goto('https://example.com');
    await page.locator('#username').fill('admin');
    await page.locator('#password').fill('admin123');
    await page.locator('#login').click();
    await expectText(page.locator('.welcome'), 'Welcome, admin!');
  }, { verbose: false });

  // ---------------- Exercise 2 ----------------
  async function loginWithAwait(page) {
    await page.goto('https://example.com');
    await page.locator('#username').fill('admin');
    await page.locator('#password').fill('admin123');
    await page.locator('#login').click();
    return page.locator('.welcome').textContent();
  }
  console.log('\n=== Exercise 2 ===');
  console.log('await version:', await loginWithAwait(createFakePage({ verbose: false })));

  // ---------------- Exercise 3 ----------------
  console.log('\n=== Exercise 3 ===');
  async function safeClick(page, selector) {
    try {
      await page.locator(selector).click();
    } catch (error) {
      console.log(`Click failed on ${selector}: ${error.message}`);
      throw error;
    } finally {
      console.log(`screenshot taken for ${selector}`);
    }
  }
  try {
    await safeClick(createFakePage({ verbose: false }), '#login'); // never navigated
  } catch {
    console.log('Test marked as failed');
  }

  // ---------------- Exercise 4 ----------------
  console.log('\n=== Exercise 4 ===');
  const fetchData = (name, ms) => sleep(ms).then(() => `${name}-data`);

  let start = Date.now();
  await fetchData('users', 200);
  await fetchData('products', 200);
  await fetchData('orders', 200);
  console.log(`sequential: ${Date.now() - start}ms`);

  start = Date.now();
  const all = await Promise.all([fetchData('users', 200), fetchData('products', 200), fetchData('orders', 200)]);
  console.log(`concurrent: ${Date.now() - start}ms →`, all);

  // ---------------- Exercise 5 ----------------
  console.log('\n=== Exercise 5 ===');
  const users = ['admin', 'customer', 'guest'];
  for (const user of users) {
    await sleep(100);
    console.log('processed', user);
  }
  // (or concurrently: await Promise.all(users.map(async (u) => { await sleep(100); console.log('processed', u); })))
  console.log('All users processed');

  // ---------------- Exercise 6 ----------------
  // Prediction: A, D, F, C, E, B
  //   sync: A, D (async body runs sync until await), F
  //   microtasks: C (registered first), E (await continuation)
  //   task: B (setTimeout)
  console.log('\n=== Exercise 6 ===');
  console.log('A');
  setTimeout(() => console.log('B'), 0);
  Promise.resolve().then(() => console.log('C'));
  (async () => { console.log('D'); await null; console.log('E'); })();
  console.log('F');
  await sleep(20);

  // ---------------- Exercise 7 ----------------
  console.log('\n=== Exercise 7 ===');
  const checkBrowser = (name) =>
    sleep(50).then(() => {
      if (name === 'webkit') throw new Error('date picker not supported');
      return name;
    });
  const browsers = ['chromium', 'firefox', 'webkit'];
  const results = await Promise.allSettled(browsers.map(checkBrowser));
  results.forEach((r, i) => {
    console.log(r.status === 'fulfilled' ? `${browsers[i]}: PASS` : `${browsers[i]}: FAIL - ${r.reason.message}`);
  });
}

main();
