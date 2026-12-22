// =============================================================
// Topic 45: Concurrent Execution (sequential vs concurrent)
// Run: node phase-4-async/45-concurrent-execution.js
// =============================================================
const { sleep } = require('./fake-page');

async function apiCall(name, ms) {
  console.log(`    → start ${name}`);
  await sleep(ms);
  console.log(`    ← end   ${name} (${ms}ms)`);
  return { name, data: `${name}-data` };
}

async function main() {
  // --- Step 1: Sequential: each waits for the previous --------------
  console.log('--- Sequential ---');
  let start = Date.now();
  const user = await apiCall('getUser', 300);
  const products = await apiCall('getProducts', 300);
  const cart = await apiCall('getCart', 300);
  console.log(`  total: ${Date.now() - start}ms (≈ 300 + 300 + 300)`);

  // --- Step 2: Concurrent: start all, then wait for all -------------
  console.log('\n--- Concurrent with Promise.all ---');
  start = Date.now();
  const [u, p, c] = await Promise.all([
    apiCall('getUser', 300),
    apiCall('getProducts', 300),
    apiCall('getCart', 300),
  ]);
  console.log(`  total: ${Date.now() - start}ms (≈ the slowest one)`);
  console.log('  results keep their order:', [u.name, p.name, c.name]);

  // --- Step 3: Start now, await later -------------------------------
  console.log('\n--- Start now, await later ---');
  start = Date.now();
  const userPromise = apiCall('getUser', 300);      // started (no await yet)
  const ordersPromise = apiCall('getOrders', 300);  // started too
  const userResult = await userPromise;
  const ordersResult = await ordersPromise;
  console.log(`  total: ${Date.now() - start}ms (both were already running)`);

  // --- Step 4: When steps DEPEND on each other, they must be sequential ---
  console.log('\n--- Dependent steps must be sequential ---');
  const session = await apiCall('login', 100);          // need the token...
  const profile = await apiCall(`getProfile(${session.data})`, 100); // ...before this
  console.log('  ✅ profile used the login result');

  // --- Step 5: 🎭 Playwright: wait for a response WHILE clicking --------
  console.log('\n--- Wait for an event while triggering it ---');
  // Simulated page: clicking #login fires a network response 50ms later.
  const listeners = [];
  const page = {
    async click(sel) {
      console.log(`    clicked ${sel}`);
      setTimeout(() => listeners.forEach((fn) => fn({ url: '/api/login', status: 200 })), 50);
      await sleep(20);
    },
    waitForResponse(urlPart) {
      return new Promise((resolve, reject) => {
        listeners.push((res) => res.url.includes(urlPart) && resolve(res));
        setTimeout(() => reject(new Error(`waitForResponse("${urlPart}") timed out`)), 300);
      });
    },
  };

  // ✅ Correct: start listening and click at the same time
  const [response] = await Promise.all([
    page.waitForResponse('/api/login'),
    page.click('#login'),
  ]);
  console.log('  ✅ got response:', response);

  // ✅ Also correct: create the wait promise first, then click, then await it
  const responsePromise = page.waitForResponse('/api/login');
  await page.click('#login');
  console.log('  ✅ also got:', await responsePromise);

  // ❌ Wrong: click, wait for it to finish, THEN start listening (event may be missed)
  await page.click('#login');
  await sleep(100);                                   // response already happened
  try {
    await page.waitForResponse('/api/login');
  } catch (error) {
    console.log('  ❌', error.message, '(the response came before we started listening)');
  }

  console.log('\n👉 Dependent UI steps → sequential await. Independent work → Promise.all.');
}

main();
