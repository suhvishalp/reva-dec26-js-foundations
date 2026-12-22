// =============================================================
// Topic 25: Iterating Collections: for...of, for...in, forEach
// Run: node phase-3-objects-and-data/25-iterating.js
// =============================================================

const browsers = ['chromium', 'firefox', 'webkit'];
const user = { username: 'admin', role: 'manager', active: true };

// --- Step 1: for...of: VALUES of an iterable ----------------------
console.log('--- for...of (arrays) ---');
for (const browser of browsers) {
  console.log('browser:', browser);
}

console.log('\n--- for...of (strings) ---');
for (const char of 'ABC') {
  console.log('char:', char);
}

// Need the index too? Use .entries()
console.log('\n--- for...of with index ---');
for (const [index, browser] of browsers.entries()) {
  console.log(`${index}: ${browser}`);
}

// break & continue work in for...of
console.log('\n--- for...of with break ---');
for (const browser of browsers) {
  if (browser === 'webkit') break;
  console.log('running on', browser);
}

// --- Step 2: for...in: KEYS of an object --------------------------
console.log('\n--- for...in (objects) ---');
for (const key in user) {
  console.log(`${key} = ${user[key]}`);
}

// ⚠️ for...in on arrays gives STRING indexes. Avoid it.
console.log('\n--- for...in on an array (avoid) ---');
for (const i in browsers) {
  console.log(`index ${i} (type: ${typeof i})`);
}

// Modern alternative for objects: Object.entries + for...of
console.log('\n--- Object.entries + for...of (preferred for objects) ---');
for (const [key, value] of Object.entries(user)) {
  console.log(`${key}: ${value}`);
}

// --- Step 3: forEach: callback for every element ------------------
console.log('\n--- forEach ---');
browsers.forEach((browser, index, array) => {
  console.log(`${index + 1}/${array.length}: ${browser}`);
});

// forEach limitations:
//   ❌ no break / continue (use `return` to skip one item)
//   ❌ does NOT wait for async callbacks (Phase 4, topic 47!)
console.log('\n--- "continue" in forEach = return ---');
browsers.forEach((browser) => {
  if (browser === 'firefox') return;   // skips only this item
  console.log('not firefox:', browser);
});

// --- Step 4: Iterating Sets and Maps (topic 33 preview) -----------
console.log('\n--- Sets & Maps ---');
const tags = new Set(['@smoke', '@login']);
for (const tag of tags) console.log('tag:', tag);
const statusMap = new Map([['login', 'pass'], ['cart', 'fail']]);
for (const [test, status] of statusMap) console.log(`${test} → ${status}`);

// --- Step 5: 🎭 Data-driven test generation ------------------------
console.log('\n--- Data-driven tests ---');
const testUsers = [
  { username: 'standard_user', password: 'secret_sauce' },
  { username: 'performance_glitch_user', password: 'secret_sauce' },
];
function test(title, fn) {
  console.log(`📝 registered: ${title}`);
  fn();
}
for (const { username, password } of testUsers) {
  test(`login as ${username}`, () => {
    console.log(`   fill username=${username}, password=${password}`);
  });
}

// --- Quick reference ---
console.table([
  { loop: 'for...of', gives: 'values', bestFor: 'arrays, strings, Set, Map', async: 'works with await ✅' },
  { loop: 'for...in', gives: 'keys', bestFor: 'plain objects', async: 'works' },
  { loop: 'forEach', gives: 'value, index', bestFor: 'short sync loops', async: "doesn't wait ❌" },
]);
