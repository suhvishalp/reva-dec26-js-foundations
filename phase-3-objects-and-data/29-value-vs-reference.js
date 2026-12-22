// =============================================================
// Topic 29: Value vs Reference (mutation, shallow & deep copy)
// Run: node phase-3-objects-and-data/29-value-vs-reference.js
// =============================================================

// --- Step 1: Primitives are copied BY VALUE ----------------------
console.log('--- Primitives (by value) ---');
let a = 10;
let b = a;          // b gets its own copy of 10
b = 20;
console.log('a =', a, '| b =', b, '→ a is unaffected');

let original = 'admin';
let copyStr = original;
copyStr = 'guest';
console.log('original =', original, '| copy =', copyStr);

// --- Step 2: Objects are copied BY REFERENCE ----------------------
console.log('\n--- Objects (by reference) ---');
const user1 = { name: 'admin' };
const user2 = user1;            // copies the REFERENCE, so both point to the same object
user2.name = 'hacker';
console.log('user1.name =', user1.name, '😱 changed through user2!');
console.log('user1 === user2 :', user1 === user2);

const arr1 = [1, 2, 3];
const arr2 = arr1;
arr2.push(4);
console.log('arr1 =', arr1, '(arrays behave the same)');

// --- Step 3: Comparing objects compares references ----------------
console.log('\n--- Comparing ---');
console.log('{ a: 1 } === { a: 1 } :', { a: 1 } === { a: 1 }, '(two different objects)');
console.log('[1] === [1]           :', [1] === [1]);
// Simple deep comparison for plain data:
console.log('JSON compare          :', JSON.stringify({ a: 1 }) === JSON.stringify({ a: 1 }));
// 🎭 Playwright: expect(obj).toBe(other) → reference/strict check
//                expect(obj).toEqual(other) → deep value check ✅ for objects/arrays

// --- Step 4: Functions can mutate objects passed in ---------------
console.log('\n--- Mutation inside functions ---');
function addRole(user) {
  user.role = 'admin';            // mutates the caller's object!
}
const testUser = { name: 'john' };
addRole(testUser);
console.log('after addRole:', testUser);

function addRoleSafely(user) {
  return { ...user, role: 'admin' }; // returns a new object instead
}
const anotherUser = { name: 'jane' };
const promoted = addRoleSafely(anotherUser);
console.log('original:', anotherUser, '| new:', promoted);

// --- Step 5: Shallow copy --------------------------------------------
console.log('\n--- Shallow copy ---');
const baseData = {
  username: 'standard_user',
  address: { city: 'Austin' },      // nested object
  tags: ['smoke'],
};
const shallow = { ...baseData };    // also: Object.assign({}, baseData)
shallow.username = 'changed';       // ✅ top level is independent
shallow.address.city = 'Dallas';    // ❌ nested object is SHARED
shallow.tags.push('regression');    // ❌ nested array is SHARED
console.log('baseData.username :', baseData.username);
console.log('baseData.address  :', baseData.address, '← changed!');
console.log('baseData.tags     :', baseData.tags, '← changed!');

// --- Step 6: Deep copy ------------------------------------------------
console.log('\n--- Deep copy ---');
const template = {
  username: 'standard_user',
  address: { city: 'Austin' },
  createdAt: new Date('2024-01-15'),
};

const deep = structuredClone(template);   // ✅ modern, built-in, handles Dates
deep.address.city = 'Houston';
console.log('template.address.city:', template.address.city, '(unchanged ✅)');
console.log('deep.createdAt is a Date?', deep.createdAt instanceof Date);

const viaJson = JSON.parse(JSON.stringify(template));  // older approach
console.log('JSON copy createdAt type:', typeof viaJson.createdAt, '← Date became a string!');

// --- Step 7: 🎭 Why this causes flaky tests ---------------------------
console.log('\n--- Shared test data bug ---');
const SHARED_USER = { username: 'standard_user', cart: [] };

function testAddBackpack() {
  const user = SHARED_USER;               // ❌ same object
  user.cart.push('Backpack');
  return user.cart.length === 1;
}
function testAddJacket() {
  const user = SHARED_USER;               // ❌ sees the previous test's data
  user.cart.push('Jacket');
  return user.cart.length === 1;
}
console.log('testAddBackpack:', testAddBackpack() ? 'PASS' : 'FAIL');
console.log('testAddJacket  :', testAddJacket() ? 'PASS' : 'FAIL', '← fails because of shared state');

const CLEAN_USER = { username: 'standard_user', cart: [] };
function testIsolated(item) {
  const user = structuredClone(CLEAN_USER); // ✅ fresh copy per test
  user.cart.push(item);
  return user.cart.length === 1;
}
console.log('isolated test 1:', testIsolated('Backpack') ? 'PASS' : 'FAIL');
console.log('isolated test 2:', testIsolated('Jacket') ? 'PASS' : 'FAIL');

// --- Step 8: Preventing mutation ------------------------------------
const FROZEN = Object.freeze({ url: 'https://shop.com', nested: { x: 1 } });
FROZEN.url = 'changed';
FROZEN.nested.x = 99;                     // freeze is shallow too!
console.log('\nfrozen url:', FROZEN.url, '| nested.x:', FROZEN.nested.x, '(freeze is shallow)');
