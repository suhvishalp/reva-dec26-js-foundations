// =============================================================
// Topic 33: Collections: Set and Map
// Run: node phase-3-objects-and-data/33-set-map.js
// =============================================================

// ================== SET: a collection of UNIQUE values ==================

// --- Step 1: Creating a Set ---------------------------------------
console.log('--- Set basics ---');
const tags = new Set(['@smoke', '@login', '@smoke', '@regression']);
console.log(tags, '| size:', tags.size, '(duplicate removed)');

// --- Step 2: add, has, delete, clear --------------------------------
tags.add('@cart');
tags.add('@login');                          // already there, ignored
console.log('has @cart?  :', tags.has('@cart'));
tags.delete('@regression');
console.log('after delete:', [...tags]);

// --- Step 3: Iterating ---------------------------------------------
for (const tag of tags) console.log('  tag:', tag);

// --- Step 4: De-duplicate an array -----------------------------------
console.log('\n--- De-duplicate ---');
const visitedPages = ['/home', '/products', '/home', '/cart', '/products'];
const uniquePages = [...new Set(visitedPages)];
console.log('unique pages:', uniquePages);

// --- Step 5: 🎭 Assert there are no duplicate products ----------------
console.log('\n--- No duplicates check ---');
const productNames = ['Backpack', 'Bike Light', 'Onesie', 'Backpack'];  // allTextContents()
const hasDuplicates = new Set(productNames).size !== productNames.length;
console.log('Duplicates found?', hasDuplicates);
// Playwright: expect(new Set(names).size).toBe(names.length);

// --- Step 6: Set operations ---------------------------------------
console.log('\n--- Set operations ---');
const expected = new Set(['login', 'search', 'cart', 'checkout']);
const executed = new Set(['login', 'cart', 'profile']);
const notRun = [...expected].filter((t) => !executed.has(t));
const unexpected = [...executed].filter((t) => !expected.has(t));
const both = [...expected].filter((t) => executed.has(t));
console.log('not executed :', notRun);
console.log('unexpected   :', unexpected);
console.log('in both      :', both);

// ================== MAP: key → value pairs, any key type ==================

// --- Step 7: Creating a Map ----------------------------------------
console.log('\n--- Map basics ---');
const results = new Map();
results.set('login', 'passed');
results.set('checkout', 'failed');
results.set('search', 'passed');
console.log(results);
console.log("get('checkout'):", results.get('checkout'));
console.log("has('profile') :", results.has('profile'));
console.log('size           :', results.size);

// Create from an array of pairs (or from Object.entries)
const envUrls = new Map([
  ['qa', 'https://qa.shop.com'],
  ['prod', 'https://shop.com'],
]);
console.log("envUrls.get('qa'):", envUrls.get('qa'));

// --- Step 8: Iterating a Map ---------------------------------------
console.log('\n--- Iterating ---');
for (const [test, status] of results) {
  console.log(`  ${status === 'passed' ? '✅' : '❌'} ${test}`);
}
console.log('keys  :', [...results.keys()]);
console.log('values:', [...results.values()]);

// --- Step 9: Counting with a Map -----------------------------------
console.log('\n--- Counting failures per browser ---');
const failures = ['chromium', 'webkit', 'chromium', 'firefox', 'chromium'];
const failureCount = new Map();
for (const browser of failures) {
  failureCount.set(browser, (failureCount.get(browser) ?? 0) + 1);
}
console.log(failureCount);

// --- Step 10: Any type as key (objects can't do this) -------------
console.log('\n--- Object keys in a Map ---');
const pageA = { name: 'LoginPage' };
const pageB = { name: 'CartPage' };
const loadTimes = new Map([[pageA, 1200], [pageB, 800]]);
console.log('LoginPage load time:', loadTimes.get(pageA), 'ms');

// --- Step 11: Converting between Map and Object --------------------
const asObject = Object.fromEntries(results);
const backToMap = new Map(Object.entries(asObject));
console.log('\nMap → Object:', asObject);
console.log('Object → Map size:', backToMap.size);

// --- Object vs Map summary ---
console.table([
  { feature: 'key types', object: 'string / symbol', map: 'anything' },
  { feature: 'size', object: 'Object.keys(o).length', map: 'map.size' },
  { feature: 'iteration', object: 'Object.entries(o)', map: 'for...of directly' },
  { feature: 'best for', object: 'fixed records, JSON', map: 'dynamic lookups, counters' },
]);
