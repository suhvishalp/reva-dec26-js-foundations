// =============================================================
// Phase 4 Practice: Asynchronous JavaScript
// Run: node phase-4-async/practice/exercises.js
// Uses the simulated page in ../fake-page.js
// =============================================================
const { createFakePage, runTest, expectText, sleep } = require('../fake-page');

// Errors from un-awaited promises are reported here instead of crashing the file
process.on('unhandledRejection', (reason) => {
  console.log(`   ⚠️  Unhandled promise rejection: ${reason.message}`);
});

async function main() {
  // -------------------------------------------------------------
  // Exercise 1: Fix the broken test
  // -------------------------------------------------------------
  // This test fails or passes randomly. Add the missing `await`s
  // (there are 4 missing) so it passes reliably.
  await runTest('Exercise 1: login', async ({ page }) => {
    page.goto('https://example.com');
    page.locator('#username').fill('admin');
    await page.locator('#password').fill('admin123');
    page.locator('#login').click();
    expectText(page.locator('.welcome'), 'Welcome, admin!');
  });
  await sleep(500);

  // -------------------------------------------------------------
  // Exercise 2: Convert .then() chain to async/await
  // -------------------------------------------------------------
  // Rewrite `loginWithThen` as `loginWithAwait` using async/await.
  // It should return the welcome text.
  function loginWithThen(page) {
    return page
      .goto('https://example.com')
      .then(() => page.locator('#username').fill('admin'))
      .then(() => page.locator('#password').fill('admin123'))
      .then(() => page.locator('#login').click())
      .then(() => page.locator('.welcome').textContent());
  }

  // TODO: async function loginWithAwait(page) { ... }

  console.log('\n=== Exercise 2 ===');
  console.log('then version :', await loginWithThen(createFakePage({ verbose: false })));
  // console.log('await version:', await loginWithAwait(createFakePage({ verbose: false })));

  // -------------------------------------------------------------
  // Exercise 3: try / catch / finally with re-throw
  // -------------------------------------------------------------
  // Write `async function safeClick(page, selector)` that:
  //   - awaits page.locator(selector).click()
  //   - on error: logs `Click failed on <selector>: <message>` and RE-THROWS
  //   - finally: logs `screenshot taken for <selector>`
  // Then call it on a page that was NEVER navigated (so click fails) inside
  // a try/catch and log 'Test marked as failed'.

  // TODO

  // -------------------------------------------------------------
  // Exercise 4: Sequential vs concurrent
  // -------------------------------------------------------------
  // fetchData simulates an API call. Measure and print the time for:
  //   a) awaiting the 3 calls one after another
  //   b) running the 3 calls with Promise.all
  const fetchData = (name, ms) => sleep(ms).then(() => `${name}-data`);

  // TODO

  // -------------------------------------------------------------
  // Exercise 5: Fix the forEach(async) bug
  // -------------------------------------------------------------
  // 'All users processed' should print AFTER all three "processed ..." lines.
  console.log('\n=== Exercise 5 ===');
  const users = ['admin', 'customer', 'guest'];
  users.forEach(async (user) => {
    await sleep(100);
    console.log('processed', user);
  });
  console.log('All users processed');
  await sleep(200);

  // -------------------------------------------------------------
  // Exercise 6: Predict the output
  // -------------------------------------------------------------
  // Write your prediction as a comment BEFORE uncommenting and running.
  // Prediction: ...
  //
  // console.log('A');
  // setTimeout(() => console.log('B'), 0);
  // Promise.resolve().then(() => console.log('C'));
  // (async () => { console.log('D'); await null; console.log('E'); })();
  // console.log('F');

  // -------------------------------------------------------------
  // Exercise 7 (bonus): Promise.allSettled report
  // -------------------------------------------------------------
  // Run checkBrowser for ['chromium', 'firefox', 'webkit'] concurrently with
  // Promise.allSettled and print "<browser>: PASS" or "<browser>: FAIL - <reason>".
  const checkBrowser = (name) =>
    sleep(50).then(() => {
      if (name === 'webkit') throw new Error('date picker not supported');
      return name;
    });

  // TODO
}

main();
