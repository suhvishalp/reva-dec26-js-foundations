// =============================================================
// Topic 23: Arrays (creation, indexing, length, add/remove)
// Run: node phase-3-objects-and-data/23-arrays.js
// =============================================================

// --- Step 1: Creating arrays --------------------------------------
const browsers = ['chromium', 'firefox', 'webkit'];
const empty = [];
const mixed = ['text', 42, true, null, { a: 1 }, [1, 2]];  // any types allowed
const fromString = Array.from('abc');
const filled = new Array(3).fill(0);
console.log('--- Creating ---');
console.log(browsers, empty, mixed, fromString, filled);

// --- Step 2: Indexing (zero-based) & length -----------------------
console.log('\n--- Indexing ---');
console.log('first  browsers[0]  :', browsers[0]);
console.log('second browsers[1]  :', browsers[1]);
console.log('last   [length - 1] :', browsers[browsers.length - 1]);
console.log('last   .at(-1)      :', browsers.at(-1));
console.log('out of range [10]   :', browsers[10], '(undefined, no error)');
console.log('length              :', browsers.length);

// --- Step 3: Adding elements --------------------------------------
console.log('\n--- Adding ---');
const cart = ['Backpack'];
cart.push('Bike Light');                // end
cart.push('Onesie', 'T-Shirt');         // multiple at the end
cart.unshift('Jacket');                 // start
console.log(cart);

// --- Step 4: Removing elements ------------------------------------
console.log('\n--- Removing ---');
const lastItem = cart.pop();            // removes & returns the last
const firstItem = cart.shift();         // removes & returns the first
console.log('popped:', lastItem, '| shifted:', firstItem, '| now:', cart);

// --- Step 5: splice: remove/insert anywhere (MUTATES) ---------------
console.log('\n--- splice ---');
const steps = ['open', 'login', 'search', 'checkout'];
const removed = steps.splice(2, 1);                 // at index 2, remove 1
console.log('removed:', removed, '| steps:', steps);
steps.splice(2, 0, 'add-to-cart', 'view-cart');     // insert without removing
console.log('inserted:', steps);

// --- Step 6: slice: copy a portion (does NOT mutate) ---------------
console.log('\n--- slice ---');
const allTests = ['t1', 't2', 't3', 't4', 't5'];
console.log('slice(1, 3) :', allTests.slice(1, 3));
console.log('slice(-2)   :', allTests.slice(-2));
console.log('slice()     :', allTests.slice(), '(a shallow copy)');
console.log('original    :', allTests);

// --- Step 7: Searching ---------------------------------------------
console.log('\n--- Searching ---');
console.log("includes('firefox') :", browsers.includes('firefox'));
console.log("indexOf('webkit')   :", browsers.indexOf('webkit'));
console.log("indexOf('opera')    :", browsers.indexOf('opera'), '(-1 = not found)');

// --- Step 8: Joining & combining -----------------------------------
console.log('\n--- Join & concat ---');
console.log("join(', ')  :", browsers.join(', '));
const mobile = ['Pixel 7', 'iPhone 14'];
console.log('concat      :', browsers.concat(mobile));

// --- Step 9: Sorting (careful with numbers!) -------------------------
console.log('\n--- Sorting ---');
const names = ['Onesie', 'Backpack', 'jacket', 'Bike Light'];
console.log('sort() strings       :', [...names].sort(), '← uppercase before lowercase!');
console.log('localeCompare        :', [...names].sort((a, b) => a.localeCompare(b)));

const prices = [29.99, 9.99, 100, 15.99];
console.log('sort() numbers WRONG :', [...prices].sort(), '← sorted as text!');
console.log('ascending            :', [...prices].sort((a, b) => a - b));
console.log('descending           :', [...prices].sort((a, b) => b - a));
console.log('toSorted (no mutate) :', prices.toSorted((a, b) => a - b), '| original:', prices);
console.log('reverse              :', [...browsers].reverse());

// --- Step 10: 🎭 Verify a list is sorted (classic UI test) -----------
console.log('\n--- Is the product list sorted A→Z? ---');
const fromPage = ['Backpack', 'Bike Light', 'Bolt T-Shirt', 'Fleece Jacket']; // allTextContents()
const expectedOrder = [...fromPage].sort((a, b) => a.localeCompare(b));
const isSorted = fromPage.join('|') === expectedOrder.join('|');
console.log('Sorted correctly?', isSorted);
// Playwright: expect(fromPage).toEqual(expectedOrder)

// --- Step 11: Checking for arrays -----------------------------------
console.log('\nArray.isArray(browsers):', Array.isArray(browsers), '| typeof:', typeof browsers);
