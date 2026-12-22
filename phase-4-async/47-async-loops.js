// =============================================================
// Topic 47: Asynchronous Loops: for...of + await vs forEach(async)
// Run: node phase-4-async/47-async-loops.js
// =============================================================
const { sleep } = require('./fake-page');

const users = ['admin', 'customer', 'guest'];

async function login(user) {
  await sleep(150);
  console.log(`    logged in ${user}`);
  return `${user}-token`;
}

async function main() {
  // --- Step 1: ✅ for...of with await: sequential & in order ----------
  console.log('--- for...of + await (sequential) ---');
  let start = Date.now();
  for (const user of users) {
    await login(user);                    // waits for each before the next
  }
  console.log(`  done after ${Date.now() - start}ms (≈ 3 × 150)`);

  // --- Step 2: ❌ forEach(async ...) does NOT wait ----------------------
  console.log('\n--- forEach(async) (BUG) ---');
  start = Date.now();
  users.forEach(async (user) => {
    await login(user);
  });
  console.log(`  "done" printed after ${Date.now() - start}ms, BEFORE any login finished!`);
  await sleep(300);                         // (only so the output above finishes)

  // Why? forEach calls the callback, receives a promise, and ignores it:
  //   for (let i = 0; i < arr.length; i++) { callback(arr[i]); }  // no await!

  // --- Step 3: ❌ forEach + errors = unhandled rejections ---------------
  console.log('\n--- forEach(async) swallows failures ---');
  process.once('unhandledRejection', (r) => console.log('  ⚠️ unhandled:', r.message));
  try {
    users.forEach(async (user) => {
      if (user === 'guest') throw new Error(`login failed for ${user}`);
    });
    console.log('  try block "succeeded"; the catch below will never run');
  } catch {
    console.log('  never printed');
  }
  await sleep(50);

  // --- Step 4: ✅ Concurrent: Promise.all + map ---------------------------
  console.log('\n--- Promise.all + map (concurrent) ---');
  start = Date.now();
  const tokens = await Promise.all(users.map((user) => login(user)));
  console.log(`  tokens: ${tokens} after ${Date.now() - start}ms (≈ 150, all at once)`);

  // --- Step 5: Collecting results sequentially --------------------------
  console.log('\n--- Collect results in order ---');
  const results = [];
  for (const user of users) {
    results.push(await login(user));
  }
  console.log('  results:', results);

  // --- Step 6: break works with for...of, not with forEach ----------------
  console.log('\n--- Stop at the first failure ---');
  const statuses = ['pass', 'pass', 'fail', 'pass'];
  for (const [i, status] of statuses.entries()) {
    await sleep(20);
    if (status === 'fail') {
      console.log(`  test ${i + 1} failed → stopping`);
      break;
    }
    console.log(`  test ${i + 1} passed`);
  }

  // --- Step 7: 🎭 Playwright patterns -----------------------------------
  console.log('\n--- Playwright patterns (simulated) ---');
  const rows = [
    { textContent: async () => (await sleep(30), 'Backpack $29.99') },
    { textContent: async () => (await sleep(30), 'Bike Light $9.99') },
  ];
  //   for (const row of await page.locator('.inventory_item').all()) { ... }
  for (const row of rows) {
    console.log('  row:', await row.textContent());
  }
  //   const names = await page.locator('.name').allTextContents();  ← one call, no loop needed

  console.table([
    { pattern: 'for...of + await', waits: '✅', order: 'sequential', when: 'UI steps on one page' },
    { pattern: 'Promise.all(arr.map(async...))', waits: '✅', order: 'concurrent', when: 'independent work (API calls)' },
    { pattern: 'forEach(async...)', waits: '❌', order: 'fire & forget', when: 'never (bug)' },
  ]);
}

main();
