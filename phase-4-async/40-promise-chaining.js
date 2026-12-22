// =============================================================
// Topic 40: Promise Chaining (returning values and promises)
// Run: node phase-4-async/40-promise-chaining.js
// =============================================================

const delay = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));

// Fake promise-based browser API
const openBrowser = () => delay(100, { name: 'chromium' }).then((b) => (console.log('  1. browser opened'), b));
const newPage = (browser) => delay(100, { browser, url: '' }).then((p) => (console.log('  2. page created'), p));
const goto = (page, url) => delay(100).then(() => { page.url = url; console.log(`  3. navigated to ${url}`); return page; });
const fill = (page, sel, val) => delay(100).then(() => { console.log(`  4. filled ${sel} = ${val}`); return page; });
const click = (page, sel) =>
  delay(100).then(() => {
    if (sel === '#missing') throw new Error(`locator ${sel} not found`);
    console.log(`  5. clicked ${sel}`);
    return page;
  });

// NOTE: `async function main` + `await` are used here ONLY to run each section
// one after another. Focus on the .then() chains; async/await is topic 41–42.
async function main() {
  // --- Step 1: Returning a VALUE passes it to the next .then ---------
  console.log('--- Returning values ---');
  await Promise.resolve(2)
    .then((n) => n * 10)          // returns 20
    .then((n) => n + 1)           // returns 21
    .then((n) => console.log('  result:', n));

  // --- Step 2: Returning a PROMISE makes the chain wait --------------
  console.log('\n--- Returning promises (flat chain, compare to callback hell) ---');
  await openBrowser()
    .then((browser) => newPage(browser))
    .then((page) => goto(page, '/login'))
    .then((page) => fill(page, '#username', 'admin'))
    .then((page) => click(page, '#login'))
    .then((page) => console.log('  ✅ done, final url:', page.url));

  // --- Step 3: One .catch handles errors from ANY step --------------
  console.log('\n--- Error in the middle of a chain ---');
  await openBrowser()
    .then((browser) => newPage(browser))
    .then((page) => click(page, '#missing'))      // ❌ throws here
    .then(() => console.log('  skipped'))          // skipped
    .then(() => console.log('  skipped too'))      // skipped
    .catch((error) => console.log('  ❌ caught:', error.message))
    .finally(() => console.log('  🧹 cleanup'));

  // --- Step 4: The #1 mistake: forgetting to return -------------------
  console.log('\n--- Forgetting return ---');
  await delay(50, 'page')
    .then((page) => {
      delay(200).then(() => console.log('  (slow step finished LATE, nobody waited)'));
      // ❌ no return → next .then doesn't wait and gets undefined
    })
    .then((value) => console.log('  next step received:', value));
  await delay(250);

  // --- Step 5: Passing data through the chain -------------------------
  console.log('\n--- Carrying data through a chain ---');
  await delay(50, { username: 'admin' })
    .then((user) => delay(50, { ...user, token: 'abc123' }))
    .then((session) => delay(50, { ...session, cart: ['Backpack'] }))
    .then((state) => console.log('  final state:', state));

  // --- Step 6: Recovering from errors in a chain -----------------------
  console.log('\n--- Recovering with .catch in the middle ---');
  await Promise.reject(new Error('cookie banner not found'))
    .catch((e) => {
      console.log('  optional step failed:', e.message, '→ continuing');
      return 'recovered';
    })
    .then((v) => console.log('  chain continues with:', v));

  console.log('\n👉 Chains are flatter than callbacks, but async/await (next) is even cleaner.');
}

main();
