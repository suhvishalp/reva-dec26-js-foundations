// =============================================================
// Topic 42: Await (waiting for settlement, execution order)
// Run: node phase-4-async/42-await.js
// =============================================================
const { createFakePage, sleep } = require('./fake-page');

async function getTitle() {
  await sleep(200);
  return 'Swag Labs';
}

async function main() {
  // --- Step 1: await unwraps the fulfilled value ---------------------
  console.log('--- await gives you the value ---');
  const withoutAwait = getTitle();
  const withAwait = await getTitle();
  console.log('  without await:', withoutAwait);   // Promise { <pending> }
  console.log('  with await   :', withAwait);      // 'Swag Labs'

  // --- Step 2: await pauses only THIS function -----------------------
  console.log('\n--- Execution order ---');
  async function run() {
    console.log('  A: run() started');
    const title = await getTitle();          // run() pauses here...
    console.log('  C: run() resumed with', title);
  }
  const done = run();
  console.log('  B: ...but the rest of the program keeps going');
  await done;

  // --- Step 3: Sequential steps read like synchronous code -------------
  console.log('\n--- Promise chain vs await (same logic) ---');
  const delay = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));

  // .then version
  await delay(50, 'admin')
    .then((user) => delay(50, `${user}-token`))
    .then((token) => console.log('  .then  →', token));

  // await version
  const user = await delay(50, 'admin');
  const token = await delay(50, `${user}-token`);
  console.log('  await  →', token);

  // --- Step 4: await on a rejected promise THROWS ---------------------
  console.log('\n--- await + rejection ---');
  try {
    await Promise.reject(new Error('Login button not found'));
    console.log('  never printed');
  } catch (error) {
    console.log('  caught with try/catch:', error.message);
  }

  // --- Step 5: await on a non-promise just returns it ----------------
  console.log('\n--- await on plain values ---');
  console.log('  await 42 →', await 42);

  // --- Step 6: 🎭 The Playwright login flow ------------------------------
  console.log('\n--- Playwright-style login (every step awaited) ---');
  const page = createFakePage();
  const start = Date.now();
  await page.goto('https://example.com');
  await page.locator('#username').fill('admin');
  await page.locator('#password').fill('admin123');
  await page.locator('#login').click();
  const welcome = await page.locator('.welcome').textContent();
  console.log(`  welcome text: "${welcome}" (took ${Date.now() - start}ms)`);
  await page.close();

  console.log('\n👉 Each await makes the next line wait until the browser finishes the step.');
  console.log('   Run missing-await-demo.js to see what happens when you remove them.');
}

main();
// Top-level await: in ES modules (.mjs or "type": "module") you can use
// `await` directly at the top level without wrapping it in an async function.
