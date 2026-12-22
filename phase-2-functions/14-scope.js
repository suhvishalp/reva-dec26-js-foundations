// =============================================================
// Topic 14: Scope (global, function, block)
// Run: node phase-2-functions/14-scope.js
// =============================================================

// --- Step 1: Global scope -----------------------------------------
const BASE_URL = 'https://shop.example.com';  // visible everywhere in this file

function printBaseUrl() {
  console.log('Inside function, BASE_URL =', BASE_URL);
}
printBaseUrl();

// --- Step 2: Function scope ---------------------------------------
function runLoginTest() {
  const testName = 'Login test';               // only exists inside runLoginTest
  var legacy = 'var is function-scoped too';
  console.log('Inside:', testName, '|', legacy);
}
runLoginTest();
// console.log(testName); // ❌ ReferenceError: testName is not defined
console.log('Outside: typeof testName =', typeof testName);

// --- Step 3: Block scope (let/const) --------------------------------
console.log('\n--- Block scope ---');
const isLoggedIn = true;
if (isLoggedIn) {
  const welcome = 'Welcome back!';             // only inside this if-block
  let visits = 1;
  var leaked = 'var ignores blocks';           // ⚠️ escapes the block
  console.log('In block:', welcome, visits);
}
console.log('typeof welcome =', typeof welcome, '(block-scoped, gone)');
console.log('leaked =', leaked, '(var leaked out!)');

// Loop variables are block-scoped with let
for (let i = 0; i < 2; i++) {
  const step = `step-${i}`;
  console.log('loop:', step);
}
console.log('typeof i =', typeof i, '(let i stays inside the loop)');

// --- Step 4: The scope chain: inner can see outer ------------------
console.log('\n--- Scope chain ---');
const level = 'global';
function outer() {
  const outerVar = 'outer';
  function inner() {
    const innerVar = 'inner';
    // inner → outer → global lookups
    console.log(`inner sees: ${innerVar}, ${outerVar}, ${level}`);
  }
  inner();
  // console.log(innerVar); // ❌ outer can't see inner's variables
}
outer();

// --- Step 5: Shadowing ---------------------------------------------
console.log('\n--- Shadowing ---');
const browser = 'chromium';
function runOnFirefox() {
  const browser = 'firefox';     // shadows the outer browser
  console.log('inside function :', browser);
}
runOnFirefox();
console.log('outside function:', browser);

// --- Step 6: Why scope protects tests from each other -------------
console.log('\n--- Isolated tests ---');
function testA() {
  const user = 'admin';
  console.log('testA user:', user);
}
function testB() {
  const user = 'customer';       // no clash with testA's user
  console.log('testB user:', user);
}
testA();
testB();

// --- Step 7: Accidental globals (a bug to avoid) -------------------
function buggy() {
  counter = 10;                  // ❌ no let/const → creates a global (in sloppy mode)
}
buggy();
console.log('\nAccidental global counter =', counter, '→ always declare with const/let!');
// Tip: ES modules (and Playwright test files) run in strict mode, where this throws an error.
