// =============================================================
// Topic 8: Conditional Statements (if, else, switch, ternary)
// Run: node phase-1-foundation/08-conditionals.js
// =============================================================

// --- Step 1: if ----------------------------------------------------
const pageTitle = 'Swag Labs';
if (pageTitle === 'Swag Labs') {
  console.log('✅ Title is correct');
}

// --- Step 2: if / else ---------------------------------------------
const actual = 'Products';
const expected = 'Products';
if (actual === expected) {
  console.log('PASS: header matches');
} else {
  console.log(`FAIL: expected "${expected}" but got "${actual}"`);
}

// --- Step 3: if / else if / else -----------------------------------
console.log('\n--- HTTP status checker ---');
function describeStatus(statusCode) {
  if (statusCode >= 200 && statusCode < 300) {
    return 'Success';
  } else if (statusCode >= 300 && statusCode < 400) {
    return 'Redirect';
  } else if (statusCode === 401 || statusCode === 403) {
    return 'Not authorised';
  } else if (statusCode >= 400 && statusCode < 500) {
    return 'Client error';
  } else {
    return 'Server error';
  }
}
for (const code of [200, 301, 401, 404, 500]) {
  console.log(code, '→', describeStatus(code));
}

// --- Step 4: Nested conditions vs combined conditions --------------
console.log('\n--- Login check ---');
const username = 'standard_user';
const password = 'secret_sauce';

// Nested (harder to read)
if (username) {
  if (password) {
    console.log('Nested: both fields filled');
  }
}
// Combined (cleaner)
if (username && password) {
  console.log('Combined: both fields filled');
}

// Guard clause / early return (cleanest in functions)
function validateLogin(user, pass) {
  if (!user) return 'Username is required';
  if (!pass) return 'Password is required';
  if (user === 'locked_out_user') return 'Sorry, this user has been locked out.';
  return 'Login successful';
}
console.log(validateLogin('', 'x'));
console.log(validateLogin('admin', ''));
console.log(validateLogin('locked_out_user', 'secret_sauce'));
console.log(validateLogin('standard_user', 'secret_sauce'));

// --- Step 5: switch ----------------------------------------------
console.log('\n--- switch: browser selection ---');
function getBrowserLabel(browserName) {
  switch (browserName) {
    case 'chromium':
      return 'Google Chrome / Microsoft Edge';
    case 'firefox':
      return 'Mozilla Firefox';
    case 'webkit':
      return 'Apple Safari';
    default:
      return 'Unknown browser';
  }
}
console.log(getBrowserLabel('chromium'));
console.log(getBrowserLabel('webkit'));
console.log(getBrowserLabel('opera'));

// switch with fall-through (grouping cases) and break
console.log('\n--- switch: environment config ---');
const env = 'qa';
let baseUrl;
switch (env) {
  case 'dev':
  case 'qa':          // dev and qa share the same URL (fall-through)
    baseUrl = 'https://qa.shop.com';
    break;            // ⚠️ without break, execution continues into the next case!
  case 'prod':
    baseUrl = 'https://shop.com';
    break;
  default:
    baseUrl = 'http://localhost:3000';
}
console.log(`env=${env} → ${baseUrl}`);

// --- Step 6: Ternary operator -------------------------------------
console.log('\n--- ternary ---');
const isCI = false;
const workers = isCI ? 1 : 4;
const retries = isCI ? 2 : 0;
console.log(`workers=${workers}, retries=${retries}`);

const testResult = actual === expected ? 'PASSED' : 'FAILED';
console.log('Result:', testResult);

const itemCount = 1;
console.log(`You have ${itemCount} ${itemCount === 1 ? 'item' : 'items'} in your cart`);

// --- Step 7: Truthy/falsy in conditions ---------------------------
console.log('\n--- truthy/falsy conditions ---');
const errorMessage = '';
if (errorMessage) {
  console.log('Error shown:', errorMessage);
} else {
  console.log('No error message (empty string is falsy)');
}

// --- Playwright preview (pseudo-code) -----------------------------
// if (await page.locator('#cookie-banner').isVisible()) {
//   await page.locator('#accept-cookies').click();
// }
