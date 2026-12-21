// =============================================================
// Topic 9: Loops (for, while, do...while, break, continue)
// Run: node phase-1-foundation/09-loops.js
// =============================================================

// --- Step 1: Classic for loop --------------------------------------
// for (initialisation; condition; update) { body }
console.log('--- for loop ---');
for (let i = 1; i <= 3; i++) {
  console.log(`Running test #${i}`);
}

// Looping over an array with an index
const products = ['Backpack', 'Bike Light', 'Bolt T-Shirt', 'Fleece Jacket'];
for (let i = 0; i < products.length; i++) {
  console.log(`Product ${i + 1}/${products.length}: ${products[i]}`);
}

// Counting down
for (let seconds = 3; seconds > 0; seconds--) {
  console.log(`Starting in ${seconds}...`);
}

// --- Step 2: while loop: repeat while a condition is true ----------
console.log('\n--- while loop: retry logic ---');
const MAX_ATTEMPTS = 5;
let attempt = 0;
let pageLoaded = false;

while (!pageLoaded && attempt < MAX_ATTEMPTS) {
  attempt++;
  pageLoaded = attempt === 3;              // pretend it succeeds on attempt 3
  console.log(`Attempt ${attempt}: ${pageLoaded ? 'loaded ✅' : 'not ready, retrying'}`);
}

// --- Step 3: do...while: always runs at least once -----------------
console.log('\n--- do...while ---');
let input = '';
let tries = 0;
do {
  tries++;
  input = tries < 2 ? '' : 'admin';        // pretend the user types on the 2nd try
  console.log(`Prompt #${tries}: received "${input}"`);
} while (input === '');

// Even when the condition is false from the start, it runs once:
do {
  console.log('This runs once even though the condition is false');
} while (false);

// --- Step 4: break: exit the loop early ----------------------------
console.log('\n--- break: find the first out-of-stock item ---');
const stock = [5, 3, 0, 8, 0];
for (let i = 0; i < stock.length; i++) {
  if (stock[i] === 0) {
    console.log(`First out-of-stock item at index ${i}`);
    break;
  }
  console.log(`Index ${i}: ${stock[i]} in stock`);
}

// --- Step 5: continue: skip one iteration ---------------------------
console.log('\n--- continue: skip disabled tests ---');
const tests = ['login', 'SKIP:checkout', 'logout', 'SKIP:payment', 'profile'];
for (let i = 0; i < tests.length; i++) {
  if (tests[i].startsWith('SKIP:')) {
    console.log(`⏭️  skipped ${tests[i].replace('SKIP:', '')}`);
    continue;
  }
  console.log(`▶️  running ${tests[i]}`);
}

// --- Step 6: Nested loops -----------------------------------------
console.log('\n--- nested loops: cross-browser matrix ---');
const browsers = ['chromium', 'firefox', 'webkit'];
const viewports = ['desktop', 'mobile'];
for (const browser of browsers) {          // for...of preview (topic 25)
  for (const viewport of viewports) {
    console.log(`${browser} × ${viewport}`);
  }
}

// --- Step 7: Accumulating values in a loop ------------------------
console.log('\n--- accumulate: cart total ---');
const prices = [29.99, 9.99, 15.99, 49.99];
let total = 0;
for (let i = 0; i < prices.length; i++) {
  total += prices[i];
}
console.log('Cart total:', total.toFixed(2));

// --- Step 8: Avoiding infinite loops -------------------------------
// ❌ while (true) { }                  ← never ends
// ❌ for (let i = 0; i < 5; ) { }      ← i never changes
// ✅ Always make sure the condition eventually becomes false,
//    and add a safety limit (MAX_ATTEMPTS) for retry loops.
