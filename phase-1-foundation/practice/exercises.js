// =============================================================
// Phase 1 Practice: complete each TODO, then run:
//   node phase-1-foundation/practice/exercises.js
// Solutions: practice/solutions.js (try first!)
// =============================================================

// -------------------------------------------------------------
// Exercise 1: Validate login credentials
// -------------------------------------------------------------
// Valid credentials: username 'standard_user', password 'secret_sauce'
// Rules (check in this order):
//   - username empty → 'Epic sadface: Username is required'
//   - password empty → 'Epic sadface: Password is required'
//   - username is 'locked_out_user' → 'Epic sadface: Sorry, this user has been locked out.'
//   - wrong username or password → 'Epic sadface: Username and password do not match'
//   - otherwise → 'Login successful'
// Hint: trim the username first ('  standard_user ' should work).

const VALID_USERNAME = 'standard_user';
const VALID_PASSWORD = 'secret_sauce';

const loginAttempts = [
  ['standard_user', 'secret_sauce'],
  ['', 'secret_sauce'],
  ['standard_user', ''],
  ['locked_out_user', 'secret_sauce'],
  ['standard_user', 'wrong'],
  ['  standard_user  ', 'secret_sauce'],
];

console.log('=== Exercise 1: Login validation ===');
for (let i = 0; i < loginAttempts.length; i++) {
  const username = loginAttempts[i][0];
  const password = loginAttempts[i][1];
  let message = '';

  // TODO: write the if / else if / else chain that sets `message`

  console.log(`"${username}" / "${password}" → ${message}`);
}

// -------------------------------------------------------------
// Exercise 2: Compare expected and actual values
// -------------------------------------------------------------
// For each check print:  PASS: <name>   or   FAIL: <name> (expected X, got Y)
// Use STRICT equality. Note: some "actual" values came from the page as strings,
// so convert them to numbers when the expected value is a number.
// At the end print: "Summary: <passed> passed, <failed> failed"

const checks = [
  { name: 'Page title', expected: 'Swag Labs', actual: 'Swag Labs' },
  { name: 'Cart badge', expected: 2, actual: '2' },
  { name: 'Header text', expected: 'Products', actual: '  Products ' },
  { name: 'Item count', expected: 6, actual: '5' },
];

console.log('\n=== Exercise 2: Expected vs actual ===');
let passed = 0;
let failed = 0;
for (let i = 0; i < checks.length; i++) {
  const check = checks[i];
  // TODO: normalise `actual` (trim strings, convert to Number when expected is a number)
  // TODO: compare with === and print PASS / FAIL, updating counters
}
// TODO: print the summary

// -------------------------------------------------------------
// Exercise 3: Validate product prices
// -------------------------------------------------------------
// Each price comes from the UI as text, e.g. '$29.99'.
// 1. Convert each to a number
// 2. Flag any price that is NaN, <= 0, or > 100 as INVALID
// 3. Sum the valid prices and print the total with 2 decimals
// 4. Use `continue` to skip invalid prices
// Expected total: $93.96

const priceTexts = ['$29.99', '$9.99', '$15.99', 'N/A', '$0.00', '$37.99', '$150.00'];

console.log('\n=== Exercise 3: Price validation ===');
let total = 0;
for (let i = 0; i < priceTexts.length; i++) {
  // TODO
}
// TODO: print `Total of valid prices: $93.96`
