// =============================================================
// 🎭 Demo: What happens when you remove `await`?
// Run: node phase-4-async/missing-await-demo.js
// -------------------------------------------------------------
// Uses fake-page.js, a simulated Playwright page whose methods take
// real time and return promises. runTest() works like Playwright:
// it creates a page, runs your test, then CLOSES the page.
// =============================================================
const { runTest, expectText, sleep } = require('./fake-page');

// Un-awaited promises that fail later show up here (like in real Node)
process.on('unhandledRejection', (reason) => {
  console.log(`   ⚠️  Unhandled promise rejection: ${reason.message}`);
});

async function main() {
  // ---------------------------------------------------------------
  // Scenario 0: every step awaited ✅
  // ---------------------------------------------------------------
  await runTest('0. Correct: every step awaited', async ({ page }) => {
    await page.goto('https://example.com');
    await page.locator('#username').fill('admin');
    await page.locator('#password').fill('admin123');
    await page.locator('#login').click();
    await expectText(page.locator('.welcome'), 'Welcome, admin!');
  });

  // ---------------------------------------------------------------
  // Scenario 1: missing await on goto
  // ---------------------------------------------------------------
  await runTest('1. Missing await on page.goto()', async ({ page }) => {
    page.goto('https://example.com');                 // ❌ page still loading...
    await page.locator('#username').fill('admin');    // ...so this element isn't there yet
    await page.locator('#password').fill('admin123');
    await page.locator('#login').click();
  });
  console.log('   💡 fill() ran before the page loaded, so the element could not be found.');
  await sleep(400);

  // ---------------------------------------------------------------
  // Scenario 2: missing await on fill
  // ---------------------------------------------------------------
  await runTest('2. Missing await on .fill()', async ({ page }) => {
    await page.goto('https://example.com');
    await page.locator('#username').fill('admin');
    page.locator('#password').fill('admin123');       // ❌ still typing...
    await page.locator('#login').click();             // ...when login is clicked
    await expectText(page.locator('.welcome'), 'Welcome, admin!');
  });
  console.log('   💡 Login was clicked while the password was still being typed.');
  await sleep(300);

  // ---------------------------------------------------------------
  // Scenario 3: missing await on the LAST action
  // ---------------------------------------------------------------
  await runTest('3. Missing await on the final .click()', async ({ page }) => {
    await page.goto('https://example.com');
    await page.locator('#username').fill('admin');
    await page.locator('#password').fill('admin123');
    page.locator('#login').click();                   // ❌ test function returns immediately
  });
  await sleep(300);
  console.log('   💡 The test "finished" and the page was closed while the click was still running.');
  console.log('      Real Playwright error: "Target page, context or browser has been closed".');

  // ---------------------------------------------------------------
  // Scenario 4: missing await on an ASSERTION (the most dangerous)
  // ---------------------------------------------------------------
  await runTest('4. Missing await on expect (app is BROKEN, wrong password)', async ({ page }) => {
    await page.goto('https://example.com');
    await page.locator('#username').fill('admin');
    await page.locator('#password').fill('WRONG');    // login will fail!
    await page.locator('#login').click();
    expectText(page.locator('.welcome'), 'Welcome, admin!'); // ❌ not awaited
  });
  await sleep(200);
  console.log('   🚨 The test PASSED even though login failed! The assertion error');
  console.log('      arrived after the test was already reported green.');

  // ---------------------------------------------------------------
  // Scenario 5: missing await on a value-returning method
  // ---------------------------------------------------------------
  await runTest('5. Missing await on textContent()', async ({ page }) => {
    await page.goto('https://example.com');
    await page.locator('#username').fill('admin');
    await page.locator('#password').fill('admin123');
    await page.locator('#login').click();
    const text = page.locator('.welcome').textContent();   // ❌ a Promise, not a string
    console.log('   text is:', text);
    if (text !== 'Welcome, admin!') throw new Error(`expected "Welcome, admin!" but got ${text}`);
  });

  // ---------------------------------------------------------------
  // Scenario 6: missing `async`
  // ---------------------------------------------------------------
  console.log('\n▶ 6. Missing async keyword');
  console.log("   test('x', ({ page }) => { await page.goto('/'); })");
  console.log('   ❌ SyntaxError: await is only valid in async functions and the top level bodies of modules');

  // ---------------------------------------------------------------
  console.log('\n================ SUMMARY ================');
  console.table([
    { removed: 'await page.goto()', effect: 'next step runs on an unloaded page → element not found / flaky' },
    { removed: 'await .fill()', effect: 'next step starts while typing → wrong/empty values' },
    { removed: 'await .click() (last)', effect: 'test ends early → "page has been closed" errors' },
    { removed: 'await expect(...)', effect: '🚨 assertion ignored → false PASS' },
    { removed: 'await .textContent()', effect: 'you get Promise { <pending> } instead of text' },
    { removed: 'async', effect: 'SyntaxError, the file will not even run' },
  ]);
  console.log('Rule: if a Playwright method returns a Promise, put `await` in front of it.');
  console.log('(Exception: page.locator() itself is synchronous and returns a Locator, so it needs no await.)');
}

main();
