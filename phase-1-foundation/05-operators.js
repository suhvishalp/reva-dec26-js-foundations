// =============================================================
// Topic 5: Operators
// Run: node phase-1-foundation/05-operators.js
// =============================================================

// --- Step 1: Arithmetic operators ---------------------------------
console.log('--- Arithmetic ---');
const itemPrice = 15.99;
const quantity = 3;
console.log('Addition       15.99 + 5   =', itemPrice + 5);
console.log('Subtraction    100 - 30    =', 100 - 30);
console.log('Multiplication 15.99 * 3   =', itemPrice * quantity);
console.log('Division       100 / 4     =', 100 / 4);
console.log('Remainder      10 % 3      =', 10 % 3);
console.log('Exponent       2 ** 10     =', 2 ** 10);

const subtotal = itemPrice * quantity;
const tax = subtotal * 0.08;
console.log('Subtotal:', subtotal.toFixed(2), '| Tax:', tax.toFixed(2), '| Total:', (subtotal + tax).toFixed(2));

// Increment / decrement
let counter = 5;
console.log('counter++ returns', counter++, 'then counter is', counter); // returns old value
console.log('++counter returns', ++counter);                              // returns new value

// --- Step 2: Assignment operators ---------------------------------
console.log('\n--- Assignment ---');
let cartTotal = 0;
cartTotal += 29.99; console.log('+= 29.99 →', cartTotal);
cartTotal += 9.99;  console.log('+= 9.99  →', cartTotal);
cartTotal -= 5;     console.log('-= 5     →', cartTotal);
cartTotal *= 2;     console.log('*= 2     →', cartTotal);
cartTotal /= 4;     console.log('/= 4     →', cartTotal);

let label = 'Test';
label += ' Passed';
console.log('String +=:', label);

// --- Step 3: Comparison operators ---------------------------------
console.log('\n--- Comparison ---');
const expectedCount = 6;
const actualCount = 6;
console.log('6 === 6   :', actualCount === expectedCount);
console.log('6 !== 5   :', actualCount !== 5);
console.log('6 > 5     :', actualCount > 5);
console.log('6 <= 6    :', actualCount <= 6);
console.log("'6' === 6 :", '6' === 6, '← strict: different types');
console.log("'6' == 6  :", '6' == 6, '← loose: converts types (avoid!)');
console.log("'apple' < 'banana':", 'apple' < 'banana', '(strings compare alphabetically)');

// --- Step 4: Logical operators -------------------------------------
console.log('\n--- Logical ---');
const isLoggedIn = true;
const isAdmin = false;
console.log('isLoggedIn && isAdmin :', isLoggedIn && isAdmin);
console.log('isLoggedIn || isAdmin :', isLoggedIn || isAdmin);
console.log('!isAdmin              :', !isAdmin);

// Real-world: can the user see the admin panel?
const canSeeAdminPanel = isLoggedIn && isAdmin;
console.log('canSeeAdminPanel:', canSeeAdminPanel);

// --- Step 5: Short-circuit evaluation ------------------------------
console.log('\n--- Short-circuit ---');
// || returns the first TRUTHY value → classic "default value" pattern
const browser = process.env.BROWSER || 'chromium';
console.log('Browser (default chromium):', browser);

// && returns the first FALSY value, or the last value if all are truthy
const user = { name: 'admin' };
console.log('user && user.name →', user && user.name);
const noUser = null;
console.log('noUser && noUser.name →', noUser && noUser.name); // stops at null, no crash

// --- Step 6: Operator precedence -----------------------------------
console.log('\n--- Precedence ---');
console.log('2 + 3 * 4   =', 2 + 3 * 4);   // 14 (* before +)
console.log('(2 + 3) * 4 =', (2 + 3) * 4); // 20 (brackets first)
// When unsure, use parentheses. They make intent obvious.

// --- Playwright preview -------------------------------------------
const browserName = 'webkit';
const isMobile = true;
const shouldSkip = browserName === 'webkit' && isMobile;
console.log('\nPlaywright preview → test.skip(', shouldSkip, ')');
