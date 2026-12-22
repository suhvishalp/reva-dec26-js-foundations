// =============================================================
// Topic 46: Promise Utilities: all, allSettled, race, any
// Run: node phase-4-async/46-promise-utilities.js
// =============================================================

const succeed = (name, ms) => new Promise((resolve) => setTimeout(() => resolve(`${name} ✅`), ms));
const fail = (name, ms) => new Promise((_, reject) => setTimeout(() => reject(new Error(`${name} ❌`)), ms));

async function main() {
  // --- Step 1: Promise.all: all must succeed (fail-fast) -------------
  console.log('--- Promise.all ---');
  const all = await Promise.all([succeed('user API', 200), succeed('product API', 100), succeed('cart API', 150)]);
  console.log('  all fulfilled →', all, '(order matches input, not finish time)');

  try {
    await Promise.all([succeed('user API', 200), fail('product API', 100), succeed('cart API', 150)]);
  } catch (error) {
    console.log('  one rejected  →', error.message, '(rejects immediately, other results lost)');
  }

  // --- Step 2: Promise.allSettled: wait for all, never rejects ---------
  console.log('\n--- Promise.allSettled ---');
  const settled = await Promise.allSettled([
    succeed('chromium tests', 100),
    fail('firefox tests', 150),
    succeed('webkit tests', 120),
  ]);
  console.log(settled);
  for (const result of settled) {
    if (result.status === 'fulfilled') console.log('  passed:', result.value);
    else console.log('  failed:', result.reason.message);
  }
  const failedCount = settled.filter((r) => r.status === 'rejected').length;
  console.log(`  summary: ${settled.length - failedCount} passed, ${failedCount} failed`);

  // --- Step 3: Promise.race: first to SETTLE wins --------------------------
  console.log('\n--- Promise.race ---');
  const fastest = await Promise.race([succeed('mirror A', 300), succeed('mirror B', 100)]);
  console.log('  fastest:', fastest);

  // Classic use: add a timeout to any promise
  function withTimeout(promise, ms) {
    const timeout = new Promise((_, reject) =>
      setTimeout(() => reject(new Error(`Timeout after ${ms}ms`)), ms)
    );
    return Promise.race([promise, timeout]);
  }
  console.log('  fast enough :', await withTimeout(succeed('page load', 100), 500));
  try {
    await withTimeout(succeed('slow page load', 800), 200);
  } catch (error) {
    console.log('  too slow    :', error.message);
  }

  // race also settles on the first REJECTION
  try {
    await Promise.race([succeed('slow', 300), fail('fast failure', 50)]);
  } catch (error) {
    console.log('  first settled was a rejection:', error.message);
  }

  // --- Step 4: Promise.any: first to FULFIL wins ---------------------------
  console.log('\n--- Promise.any ---');
  const firstSuccess = await Promise.any([fail('primary server', 50), succeed('backup server', 150), succeed('tertiary', 300)]);
  console.log('  first success:', firstSuccess, '(rejections ignored)');

  try {
    await Promise.any([fail('server 1', 50), fail('server 2', 100)]);
  } catch (error) {
    console.log('  all failed →', error.name, error.errors.map((e) => e.message));
  }

  // --- Summary --------------------------------------------------------------
  console.log();
  console.table([
    { method: 'Promise.all', resolves: 'all fulfilled → values[]', rejects: 'first rejection', use: 'everything must succeed' },
    { method: 'Promise.allSettled', resolves: 'all settled → {status,...}[]', rejects: 'never', use: 'report every outcome' },
    { method: 'Promise.race', resolves: 'first settled (fulfilled)', rejects: 'first settled (rejected)', use: 'timeouts' },
    { method: 'Promise.any', resolves: 'first fulfilled', rejects: 'all rejected (AggregateError)', use: 'first successful source' },
  ]);

  // 🎭 Playwright examples:
  //   const [newPage] = await Promise.all([context.waitForEvent('page'), page.click('a[target=_blank]')]);
  //   const [download] = await Promise.all([page.waitForEvent('download'), page.click('#export')]);
  //   const texts = await Promise.all(names.map((n) => page.getByText(n).textContent()));
}

main();
