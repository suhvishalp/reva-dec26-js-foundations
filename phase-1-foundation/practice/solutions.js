// =============================================================
// Phase 1 Practice: SOLUTIONS
// Run: node phase-1-foundation/practice/solutions.js
// =============================================================

// ---------------- Exercise 1: Validate login credentials ----------------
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
  const username = loginAttempts[i][0].trim();
  const password = loginAttempts[i][1];
  let message;

  if (username === '') {
    message = 'Epic sadface: Username is required';
  } else if (password === '') {
    message = 'Epic sadface: Password is required';
  } else if (username === 'locked_out_user') {
    message = 'Epic sadface: Sorry, this user has been locked out.';
  } else if (username !== VALID_USERNAME || password !== VALID_PASSWORD) {
    message = 'Epic sadface: Username and password do not match';
  } else {
    message = 'Login successful';
  }

  console.log(`"${loginAttempts[i][0]}" / "${password}" → ${message}`);
}

// ---------------- Exercise 2: Expected vs actual ----------------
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
  let actual = typeof check.actual === 'string' ? check.actual.trim() : check.actual;
  if (typeof check.expected === 'number') {
    actual = Number(actual);
  }

  if (actual === check.expected) {
    passed++;
    console.log(`PASS: ${check.name}`);
  } else {
    failed++;
    console.log(`FAIL: ${check.name} (expected ${check.expected}, got ${actual})`);
  }
}
console.log(`Summary: ${passed} passed, ${failed} failed`);

// ---------------- Exercise 3: Validate product prices ----------------
const priceTexts = ['$29.99', '$9.99', '$15.99', 'N/A', '$0.00', '$37.99', '$150.00'];

console.log('\n=== Exercise 3: Price validation ===');
let total = 0;
for (let i = 0; i < priceTexts.length; i++) {
  const text = priceTexts[i];
  const price = parseFloat(text.replace('$', ''));

  if (Number.isNaN(price) || price <= 0 || price > 100) {
    console.log(`INVALID: ${text}`);
    continue;
  }
  console.log(`valid  : ${text} → ${price}`);
  total += price;
}
console.log(`Total of valid prices: $${total.toFixed(2)}`);
