// =============================================================
// Topic 13: Arrow Functions
// Run: node phase-2-functions/13-arrow-functions.js
// =============================================================

// --- Step 1: From regular function to arrow, step by step ---------
// 1) Regular function expression
const square1 = function (x) {
  return x * x;
};
// 2) Replace `function` with `=>` after the parameters
const square2 = (x) => {
  return x * x;
};
// 3) Single expression → drop braces and `return` (IMPLICIT return)
const square3 = (x) => x * x;
// 4) Exactly one parameter → parentheses optional
const square4 = x => x * x;

console.log('--- All four are equivalent ---');
console.log(square1(4), square2(4), square3(4), square4(4));

// --- Step 2: Parameter variations ---------------------------------
console.log('\n--- Parameters ---');
const getTimestamp = () => new Date().toISOString();       // no params → () required
const greet = name => `Hello, ${name}`;                    // one param
const add = (a, b) => a + b;                               // multiple params
const withDefault = (browser = 'chromium') => `Running on ${browser}`;
console.log(getTimestamp());
console.log(greet('tester'));
console.log(add(2, 3));
console.log(withDefault());

// --- Step 3: Explicit return (multi-line body) --------------------
console.log('\n--- Explicit return ---');
const calculateDiscount = (price, percent) => {
  const discount = price * (percent / 100);
  const finalPrice = price - discount;
  return finalPrice.toFixed(2);           // braces → return is REQUIRED
};
console.log('100 with 15% off =', calculateDiscount(100, 15));

// --- Step 4: Common mistake: braces without return -----------------
const brokenAdd = (a, b) => { a + b; };   // ❌ returns undefined
console.log('\nbrokenAdd(2, 3) =', brokenAdd(2, 3), '← forgot return!');

// --- Step 5: Returning an object implicitly → wrap in ( ) ---------
console.log('\n--- Returning objects ---');
const makeUserWrong = (name) => { name: name };      // ❌ braces read as a function body
const makeUser = (name) => ({ name, role: 'tester' }); // ✅ parentheses
console.log('wrong :', makeUserWrong('admin'));
console.log('right :', makeUser('admin'));

// --- Step 6: Arrow functions as callbacks (most common use) -------
console.log('\n--- Callbacks ---');
const prices = [29.99, 9.99, 15.99];
const withTax = prices.map(p => +(p * 1.08).toFixed(2));
const cheap = prices.filter(p => p < 20);
console.log('with tax:', withTax);
console.log('cheap   :', cheap);

// --- Step 7: Arrow functions and `this` -----------------------------
// Arrows do NOT have their own `this`. They use `this` from where they were written.
console.log('\n--- this ---');
const page = {
  name: 'LoginPage',
  regularMethod: function () {
    return `regular → ${this.name}`;
  },
  arrowMethod: () => {
    return `arrow → ${typeof this === 'object' && this?.name}`; // `this` is NOT page
  },
};
console.log(page.regularMethod());
console.log(page.arrowMethod(), '(arrow does not get `this` from the object)');
// 👉 Use regular methods (or class methods) for objects, arrows for callbacks.

// --- Step 8: The Playwright shape ------------------------------------
// test('Verify login', async ({ page }) => { ... })
//                      ^^^^^ ^^^^^^^^^^  ^^
//                      async  destructured  arrow function
// Here's the same shape with plain JS:
console.log('\n--- Playwright shape ---');
function test(title, fn) {
  console.log(`Running: ${title}`);
  fn({ page: 'fake-page-object' });
}
test('Verify login', ({ page }) => {
  console.log('  received page →', page);
});
