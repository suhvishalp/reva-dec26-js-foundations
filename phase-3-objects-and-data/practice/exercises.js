// =============================================================
// Phase 3 Practice: Data-Driven Testing
// Run: node phase-3-objects-and-data/practice/exercises.js
// =============================================================

// A fake "application" to test against (pretend this is the website)
function fakeLogin(username, password) {
  const accounts = {
    admin: { password: 'admin123', locked: false },
    customer: { password: 'customer123', locked: false },
    locked: { password: 'locked123', locked: true },
  };
  const account = accounts[username];
  if (!username) return { success: false, message: 'Username is required' };
  if (!account || account.password !== password) return { success: false, message: 'Invalid credentials' };
  if (account.locked) return { success: false, message: 'User is locked out' };
  return { success: true, message: `Welcome, ${username}!` };
}

const users = [
  { username: 'admin', password: 'admin123', expected: { success: true, message: /welcome, admin/i } },
  { username: 'customer', password: 'customer123', expected: { success: true, message: /welcome/i } },
  { username: 'locked', password: 'locked123', expected: { success: false, message: /locked out/ } },
  { username: 'admin', password: 'wrong', expected: { success: false, message: /invalid/i } },
  { username: '', password: 'x', expected: { success: false, message: /required/ } },
];

// -------------------------------------------------------------
// Exercise 1: Warm-up
// -------------------------------------------------------------
// Loop over `users` with for...of + DESTRUCTURING and print "username / password"
// (use '(empty)' when the username is an empty string; hint: || or ternary)

// TODO

// -------------------------------------------------------------
// Exercise 2: Data-driven test loop
// -------------------------------------------------------------
// For every user:
//   1. call fakeLogin(username, password)
//   2. PASS when result.success === expected.success AND expected.message.test(result.message)
//   3. print  ✅/❌  login as <username>: <result.message>
// Collect results into an array of { username, passed } objects.

const results = [];
// TODO

// -------------------------------------------------------------
// Exercise 3: Report with array methods
// -------------------------------------------------------------
// Using filter / map / every / some / reduce on `results`, print:
//   - total, passed and failed counts
//   - names of failed tests (array)
//   - "All tests passed: true/false"

// TODO

// -------------------------------------------------------------
// Exercise 4: Safe test-data variants (spread + structuredClone)
// -------------------------------------------------------------
// Given baseCheckout below:
//   a) create `ukCheckout` with country 'UK' and zip 'SW1A 1AA' using spread
//      (nested address! spread at both levels)
//   b) prove baseCheckout.address is unchanged
//   c) use structuredClone to make `copy`, change copy.items[0].qty to 5,
//      and show the original still has qty 1

const baseCheckout = {
  firstName: 'John',
  address: { country: 'US', zip: '73301' },
  items: [{ sku: 'BP-01', qty: 1 }],
};

// TODO

// -------------------------------------------------------------
// Exercise 5: JSON + regex + optional chaining
// -------------------------------------------------------------
// The API returned this JSON text. Parse it and:
//   - print the order id only if it matches /^ORD-\d{5}$/
//   - print the coupon code using ?. and ?? with default 'NO_COUPON'
//   - print the total as a NUMBER extracted from "$1,234.50"

const apiResponseText = '{"order":{"id":"ORD-48213","summary":{"total":"$1,234.50"}},"meta":{}}';

// TODO
