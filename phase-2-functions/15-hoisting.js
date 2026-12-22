// =============================================================
// Topic 15: Hoisting & the Temporal Dead Zone (TDZ)
// Run: node phase-2-functions/15-hoisting.js
// =============================================================

// --- Step 1: Function declarations are fully hoisted -------------
// We can call it BEFORE the line where it's defined.
console.log('--- Function declaration ---');
console.log(greet('admin'));

function greet(name) {
  return `Hello, ${name}`;
}

// --- Step 2: var is hoisted, but only the name (value = undefined) ---
console.log('\n--- var ---');
console.log('browser before declaration:', browser); // undefined, no error
var browser = 'chromium';
console.log('browser after declaration :', browser);

// JS effectively treats it like this:
//   var browser;            ← moved to the top
//   console.log(browser);   ← undefined
//   browser = 'chromium';

// --- Step 3: let/const are hoisted but in the TDZ ----------------
console.log('\n--- let / const (TDZ) ---');
try {
  console.log(username); // ❌ in the TDZ
} catch (error) {
  console.log(`${error.name}: ${error.message}`);
}
let username = 'standard_user';
console.log('username after declaration:', username);

// --- Step 4: Function expressions / arrows follow variable rules ---
console.log('\n--- Function expressions ---');
try {
  login(); // ❌ login is a const → TDZ
} catch (error) {
  console.log(`${error.name}: ${error.message}`);
}
const login = () => 'logged in';
console.log('login() after declaration:', login());

try {
  logout(); // ❌ var holds undefined → "not a function"
} catch (error) {
  console.log(`${error.name}: ${error.message}`);
}
var logout = function () { return 'logged out'; };

// --- Step 5: The TDZ inside a block --------------------------------
console.log('\n--- TDZ inside a block ---');
const env = 'global-env';
{
  // The inner `env` below shadows the outer one for the WHOLE block,
  // so this line is in the TDZ, not reading 'global-env'.
  try {
    console.log(env);
  } catch (error) {
    console.log(`${error.name}: ${error.message}`);
  }
  const env = 'block-env';
  console.log('after:', env);
}

// --- Step 6: Classes are in the TDZ too ----------------------------
try {
  new CartPage();
} catch (error) {
  console.log(`\nClass before declaration → ${error.name}: ${error.message}`);
}
class CartPage {}

// --- Summary ---------------------------------------------------------
console.table([
  { declaration: 'function foo(){}', hoisted: 'fully', beforeLine: 'works' },
  { declaration: 'var x', hoisted: 'name only', beforeLine: 'undefined' },
  { declaration: 'let / const', hoisted: 'TDZ', beforeLine: 'ReferenceError' },
  { declaration: 'const fn = () => {}', hoisted: 'TDZ', beforeLine: 'ReferenceError' },
  { declaration: 'class A {}', hoisted: 'TDZ', beforeLine: 'ReferenceError' },
]);
console.log('👉 Best practice: declare before use, prefer const/let.');
