// =============================================================
// Topic 10: Function Fundamentals
// Run: node phase-2-functions/10-function-fundamentals.js
// =============================================================

// --- Step 1: The problem: repeated code ---------------------------
// Imagine writing these 3 lines in 50 different tests...
console.log('--- Without functions (repetitive) ---');
console.log('Fill username: standard_user');
console.log('Fill password: secret_sauce');
console.log('Click login');
console.log('Fill username: problem_user');
console.log('Fill password: secret_sauce');
console.log('Click login');

// --- Step 2: Declare a function ------------------------------------
//        name   parameters
function login(username, password) {
  console.log(`Fill username: ${username}`);
  console.log(`Fill password: ${password}`);
  console.log('Click login');
}

// --- Step 3: Invoke (call) it with arguments -----------------------
console.log('\n--- With a function (reusable) ---');
login('standard_user', 'secret_sauce');
login('problem_user', 'secret_sauce');

// --- Step 4: Return values ----------------------------------------
console.log('\n--- Return values ---');
function calculateTotal(price, quantity) {
  return price * quantity;               // sends the value back to the caller
}
const total = calculateTotal(29.99, 2);
console.log('Total:', total);
console.log('Used directly in an expression:', calculateTotal(10, 3) + 5);

// --- Step 5: No return → undefined --------------------------------
function logOnly(message) {
  console.log('LOG:', message);
}
const result = logOnly('hello');
console.log('Function without return gives:', result);

// --- Step 6: return exits immediately ------------------------------
console.log('\n--- return exits early ---');
function checkAge(age) {
  if (age < 18) {
    return 'Access denied';
  }
  // this line only runs when age >= 18
  return 'Access granted';
}
console.log(checkAge(15));
console.log(checkAge(30));

// --- Step 7: Functions returning booleans (great for validations) --
console.log('\n--- Boolean helpers ---');
function isValidEmail(email) {
  return email.includes('@') && email.includes('.');
}
console.log('test@shop.com →', isValidEmail('test@shop.com'));
console.log('invalid-email →', isValidEmail('invalid-email'));

// --- Step 8: Function reference vs function call --------------------
console.log('\n--- reference vs call ---');
console.log('typeof calculateTotal   :', typeof calculateTotal);    // the function itself
console.log('typeof calculateTotal(1,2):', typeof calculateTotal(1, 2)); // its result

// --- Step 9: A tiny assertion helper (like expect().toBe()) ----------
console.log('\n--- Assertion helper ---');
function assertEqual(actual, expected, label) {
  if (actual === expected) {
    console.log(`✅ PASS: ${label}`);
    return true;
  }
  console.log(`❌ FAIL: ${label}: expected "${expected}", got "${actual}"`);
  return false;
}
assertEqual('Swag Labs', 'Swag Labs', 'page title');
assertEqual(calculateTotal(10, 2), 25, 'cart total');
