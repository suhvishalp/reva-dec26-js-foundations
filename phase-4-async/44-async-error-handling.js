// =============================================================
// Topic 44: Asynchronous Error Handling (rejections & propagation)
// Run: node phase-4-async/44-async-error-handling.js
// =============================================================
const { createFakePage, runTest, sleep } = require('./fake-page');

async function clickElement(selector) {
  await sleep(100);
  if (selector === '#missing') {
    throw new Error(`TimeoutError: locator('${selector}') not visible after 100ms`);
  }
  return `clicked ${selector}`;
}

async function main() {
  // --- Step 1: try/catch works with await ----------------------------
  console.log('--- try/catch + await ---');
  try {
    console.log(' ', await clickElement('#login'));
    console.log(' ', await clickElement('#missing'));   // rejects → throws here
    console.log('  never printed');
  } catch (error) {
    console.log('  caught:', error.message);
  } finally {
    console.log('  🧹 finally: take screenshot / close page');
  }

  // --- Step 2: .catch() on a promise (equivalent) ---------------------
  console.log('\n--- .catch() equivalent ---');
  const result = await clickElement('#missing').catch((e) => `fallback (${e.message.split(':')[0]})`);
  console.log('  result:', result);

  // --- Step 3: Error propagation through nested async calls ------------
  console.log('\n--- Propagation ---');
  async function addToCart() {
    console.log('    addToCart: clicking...');
    await clickElement('#missing');        // error starts here
  }
  async function checkoutFlow() {
    console.log('  checkoutFlow: starting');
    await addToCart();                     // ...bubbles up through here
    console.log('  never reached');
  }
  try {
    await checkoutFlow();                  // ...and is caught here
  } catch (error) {
    console.log('  caught at the top:', error.message);
  }

  // --- Step 4: try/catch CANNOT catch un-awaited promises ---------------
  console.log('\n--- Missing await escapes try/catch ---');
  process.once('unhandledRejection', (reason) => {
    console.log('  ⚠️ unhandledRejection (escaped the try/catch!):', reason.message);
  });
  try {
    clickElement('#missing');               // ❌ no await
    console.log('  try block finished "successfully" (wrong!)');
  } catch (error) {
    console.log('  this catch never runs');
  }
  await sleep(200);

  // --- Step 5: Retry helper (common automation utility) ------------------
  console.log('\n--- Retry on failure ---');
  let attempts = 0;
  async function flakyApiCall() {
    attempts++;
    await sleep(50);
    if (attempts < 3) throw new Error(`503 Service Unavailable (attempt ${attempts})`);
    return { status: 200 };
  }
  async function retry(fn, { retries = 3, delayMs = 50 } = {}) {
    for (let i = 1; i <= retries; i++) {
      try {
        return await fn();                  // `return await` so the catch can see the error
      } catch (error) {
        console.log(`  attempt ${i} failed: ${error.message}`);
        if (i === retries) throw error;
        await sleep(delayMs);
      }
    }
  }
  console.log('  final:', await retry(flakyApiCall));

  // --- Step 6: 🎭 Test-runner view: thrown errors = failed test ----------
  console.log('\n--- How a runner reports async errors ---');
  await runTest('login with bad selector', async ({ page }) => {
    await page.goto('/login');
    await clickElement('#missing');         // error propagates to runTest → FAILED
  }, { verbose: false });

  await runTest('error caught and RE-THROWN (still fails, correct)', async ({ page }) => {
    try {
      await clickElement('#missing');
    } catch (error) {
      console.log('   logging extra debug info...');
      throw error;                          // ✅ keeps the test red
    }
  }, { verbose: false });

  await runTest('error swallowed (passes wrongly!)', async ({ page }) => {
    try {
      await clickElement('#missing');
    } catch {
      /* ignored */                         // ❌ hides a real failure
    }
  }, { verbose: false });
}

main();
