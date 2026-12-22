// =============================================================
// Topic 17: Callback Functions & Higher-Order Functions
// Run: node phase-2-functions/17-callbacks.js
// =============================================================

// --- Step 1: What is a callback? ----------------------------------
// A function passed into another function, to be "called back" later.
console.log('--- Basic callback ---');
function runStep(stepName, action) {     // runStep is a HIGHER-ORDER function
  console.log(`▶ ${stepName}`);
  action();                              // ← calling the callback
  console.log(`✔ ${stepName} done`);
}

runStep('Open login page', () => {
  console.log('   navigating to /login ...');
});

// --- Step 2: Callbacks receive arguments ---------------------------
console.log('\n--- Callbacks with arguments ---');
function processUsers(users, callback) {
  for (const user of users) {
    callback(user);                      // we pass data INTO the callback
  }
}
processUsers(['admin', 'customer', 'guest'], (user) => {
  console.log(`   Creating account for ${user}`);
});

// --- Step 3: Built-in higher-order functions -----------------------
console.log('\n--- Built-in higher-order functions ---');
const scores = [85, 42, 97, 63];
scores.forEach((s) => console.log('   score:', s));
console.log('   passing (>= 60):', scores.filter((s) => s >= 60));
console.log('   as grades      :', scores.map((s) => (s >= 60 ? 'PASS' : 'FAIL')));

// --- Step 4: A callback decides behaviour ---------------------------
console.log('\n--- Callback decides behaviour ---');
function validateField(value, rule) {
  return rule(value) ? 'valid' : 'invalid';
}
console.log('   email:', validateField('a@b.com', (v) => v.includes('@')));
console.log('   name :', validateField('', (v) => v.length > 0));

// --- Step 5: 🎭 Building a mini test runner -------------------------
// This is (simplified) EXACTLY what Playwright's test() does.
console.log('\n--- Mini test runner ---');
const registeredTests = [];
const beforeEachHooks = [];

function test(title, callback) {
  registeredTests.push({ title, callback });    // store it, DON'T run it yet
}
test.beforeEach = (callback) => beforeEachHooks.push(callback);

function runTests() {
  let passed = 0;
  for (const { title, callback } of registeredTests) {
    try {
      beforeEachHooks.forEach((hook) => hook());  // runner controls ORDER
      callback();                                 // runner decides WHEN
      console.log(`  ✅ ${title}`);
      passed++;
    } catch (error) {
      console.log(`  ❌ ${title}: ${error.message}`);  // runner catches failures
    }
  }
  console.log(`  ${passed}/${registeredTests.length} passed`);
}

// --- What a learner writes ---
test.beforeEach(() => console.log('  (beforeEach) open fresh browser page'));

test('Verify login', () => {
  console.log('  Executing login test');
});

test('Verify cart badge', () => {
  const badge = '2';
  if (badge !== '3') throw new Error(`expected "3" but got "${badge}"`);
});

console.log('Tests registered:', registeredTests.length, '→ nothing has run yet!');
runTests();

// --- Step 6: Why pass a function instead of running code directly? ---
// The runner needs to:
//   • set up the browser BEFORE your code runs (fixtures, beforeEach)
//   • catch errors so one failing test doesn't stop the others
//   • apply timeouts and retries, and report results
//   • clean up AFTER (afterEach, close the page)
// It can only do this if it controls WHEN your code runs, so you hand it a function.

// --- Step 7: Callback hell preview (solved in Phase 4) --------------
console.log('\n--- Nested callbacks (preview of the problem) ---');
function step(name, next) {
  console.log('  ' + name);
  next();
}
step('open page', () => {
  step('login', () => {
    step('add to cart', () => {
      step('checkout', () => {
        console.log('  ...the "pyramid of doom" → Promises & async/await fix this');
      });
    });
  });
});
