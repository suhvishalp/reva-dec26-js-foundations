// =============================================================
// Topic 4: Data Types
// Run: node phase-1-foundation/04-data-types.js
// =============================================================

// --- Step 1: The 7 primitive types --------------------------------
const username = 'standard_user';        // string
const itemCount = 6;                     // number (integer)
const price = 29.99;                     // number (decimal, same type!)
const isLoggedIn = true;                 // boolean
let errorMessage;                        // undefined (no value assigned yet)
const selectedCoupon = null;             // null (intentionally empty)
const orderId = 9007199254740993n;       // bigint (note the n)
const uniqueKey = Symbol('session');     // symbol

console.log('--- typeof each primitive ---');
console.log('username       :', typeof username);
console.log('itemCount      :', typeof itemCount);
console.log('price          :', typeof price);
console.log('isLoggedIn     :', typeof isLoggedIn);
console.log('errorMessage   :', typeof errorMessage);
console.log('selectedCoupon :', typeof selectedCoupon, '← JS quirk! null reports "object"');
console.log('orderId        :', typeof orderId);
console.log('uniqueKey      :', typeof uniqueKey);

// --- Step 2: Objects (non-primitive) -------------------------------
const user = { username: 'admin', password: 'secret' }; // object
const browsers = ['chromium', 'firefox', 'webkit'];      // array (also an object)
function login() {}                                     // function (callable object)

console.log('\n--- Non-primitives ---');
console.log('user     :', typeof user);
console.log('browsers :', typeof browsers, '| Array.isArray →', Array.isArray(browsers));
console.log('login    :', typeof login);

// --- Step 3: undefined vs null ------------------------------------
console.log('\n--- undefined vs null ---');
const response = { status: 200, body: null };
console.log('response.body (set to null on purpose):', response.body);
console.log('response.headers (never set)          :', response.headers);

// --- Step 4: Number edge cases -------------------------------------
console.log('\n--- Number edge cases ---');
console.log('0.1 + 0.2           =', 0.1 + 0.2);
console.log('(0.1 + 0.2).toFixed(2) =', (0.1 + 0.2).toFixed(2));
console.log("Number('abc')       =", Number('abc'), '(NaN = Not a Number)');
console.log('typeof NaN          =', typeof NaN, '(ironic, but true)');
console.log('Number.isNaN(NaN)   =', Number.isNaN(NaN));
console.log('10 / 0              =', 10 / 0);
console.log('MAX_SAFE_INTEGER    =', Number.MAX_SAFE_INTEGER);
console.log('MAX_SAFE + 2 (wrong!)=', Number.MAX_SAFE_INTEGER + 2);
console.log('BigInt version      =', BigInt(Number.MAX_SAFE_INTEGER) + 2n);

// --- Step 5: Symbols are always unique -----------------------------
console.log('\n--- Symbols ---');
console.log("Symbol('id') === Symbol('id'):", Symbol('id') === Symbol('id')); // false

// --- Step 6: Primitives are immutable ------------------------------
let title = 'swag labs';
title.toUpperCase();                 // returns a new string but we ignore it
console.log('\nAfter toUpperCase() without assigning:', title);
title = title.toUpperCase();         // reassign to keep the result
console.log('After reassigning                    :', title);

// --- Playwright preview: text from the page is ALWAYS a string ----
const textFromPage = '6';            // e.g. cart badge textContent()
console.log('\n--- Playwright preview ---');
console.log("textFromPage === 6   →", textFromPage === 6);          // false
console.log("Number(textFromPage) === 6 →", Number(textFromPage) === 6); // true
