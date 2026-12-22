// =============================================================
// Topic 19: Objects (properties, methods, dot & bracket notation)
// Run: node phase-3-objects-and-data/19-objects.js
// =============================================================

// --- Step 1: Creating an object literal ---------------------------
const user = {
  username: 'standard_user',
  password: 'secret_sauce',
  age: 30,
  isActive: true,
  'favourite-color': 'blue',          // special characters → quotes required
};
console.log('--- The object ---');
console.log(user);

// --- Step 2: Dot notation -----------------------------------------
console.log('\n--- Dot notation ---');
console.log('username:', user.username);
console.log('isActive:', user.isActive);

// --- Step 3: Bracket notation -------------------------------------
console.log('\n--- Bracket notation ---');
console.log("user['password']        :", user['password']);
console.log("user['favourite-color'] :", user['favourite-color']); // dot won't work here

// Key stored in a variable → bracket notation is REQUIRED
const field = 'username';
console.log('user[field]             :', user[field]);
console.log('user.field              :', user.field, '← looks for a key literally named "field"');

// --- Step 4: Add, update, delete -----------------------------------
console.log('\n--- Add / update / delete ---');
user.email = 'standard@test.com';     // add
user.age = 31;                        // update
delete user['favourite-color'];       // delete
console.log(user);

// --- Step 5: Missing properties & checking existence ---------------
console.log('\n--- Missing properties ---');
console.log('user.phone        :', user.phone, '(undefined, no error)');
console.log("'email' in user   :", 'email' in user);
console.log("'phone' in user   :", 'phone' in user);
console.log("Object.hasOwn(user, 'age'):", Object.hasOwn(user, 'age'));

// --- Step 6: Shorthand properties ----------------------------------
console.log('\n--- Shorthand ---');
const username = 'admin';
const role = 'manager';
const account = { username, role };         // { username: username, role: role }
console.log(account);

// --- Step 7: Computed property names ---------------------------------
const env = 'qa';
const urls = {
  [env]: 'https://qa.shop.com',             // key is computed from a variable
  [`${env}_api`]: 'https://qa-api.shop.com',
};
console.log('\nComputed keys:', urls);

// --- Step 8: Methods (functions inside objects) ---------------------
console.log('\n--- Methods ---');
const calculator = {
  add(a, b) {                                // method shorthand
    return a + b;
  },
  multiply: function (a, b) {                // longer form, same thing
    return a * b;
  },
};
console.log('calculator.add(2, 3)      =', calculator.add(2, 3));
console.log('calculator.multiply(2, 3) =', calculator.multiply(2, 3));

// --- Step 9: 🎭 Playwright-style objects ------------------------------
console.log('\n--- Playwright-style objects ---');
const selectors = {
  username: '#user-name',
  password: '#password',
  loginButton: '#login-button',
  errorMessage: '[data-test="error"]',
};
console.log(`page.fill('${selectors.username}', '${user.username}')`);
console.log(`page.fill('${selectors.password}', '${user.password}')`);
console.log(`page.click('${selectors.loginButton}')`);

// playwright.config.js is just an exported object:
const config = {
  testDir: './tests',
  timeout: 30000,
  retries: 0,
  use: { baseURL: 'https://www.saucedemo.com', headless: true },
};
console.log('config.use.baseURL:', config.use.baseURL);
