// =============================================================
// Phase 2 Practice: SOLUTIONS
// Run: node phase-2-functions/practice/solutions.js
// =============================================================

// ---------------- Exercise 1 ----------------
function login(username, password = 'secret_sauce') {
  return [
    `fill #user-name with ${username}`,
    `fill #password with ${password}`,
    'click #login-button',
  ];
}
console.log('=== Exercise 1 ===');
console.log(login('standard_user'));
console.log(login('problem_user', 'abc'));

// ---------------- Exercise 2 ----------------
function formatPriceDecl(amount, currency = '$') {
  return `${currency}${amount.toFixed(2)}`;
}
const formatPriceExpr = function (amount, currency = '$') {
  return `${currency}${amount.toFixed(2)}`;
};
const formatPriceArrow = (amount, currency = '$') => `${currency}${amount.toFixed(2)}`;

console.log('\n=== Exercise 2 ===');
console.log(formatPriceDecl(19.989), formatPriceExpr(5), formatPriceArrow(100, '€'));

// ---------------- Exercise 3 ----------------
const tests = [];

function test(title, fn) {
  tests.push({ title, fn });
}

function expectToBe(actual, expected) {
  if (actual !== expected) {
    throw new Error(`Expected ${JSON.stringify(expected)} but received ${JSON.stringify(actual)}`);
  }
}

function run() {
  let passed = 0;
  let failed = 0;
  for (const { title, fn } of tests) {
    try {
      fn();
      passed++;
      console.log(`✅ ${title}`);
    } catch (error) {
      failed++;
      console.log(`❌ ${title}: ${error.message}`);
    }
  }
  console.log(`${passed} passed, ${failed} failed`);
}

console.log('\n=== Exercise 3 ===');
test('title is correct', () => expectToBe('Swag Labs', 'Swag Labs'));
test('cart has 2 items', () => expectToBe(Number('2'), 2));
test('price is 29.99', () => expectToBe(29.99 * 1, '29.99')); // fails: number vs string
run();

// ---------------- Exercise 4 ----------------
function createUserFactory(prefix) {
  let count = 0;
  return () => {
    count++;
    const username = `${prefix}_${count}`;
    return { username, email: `${username}@test.com` };
  };
}

console.log('\n=== Exercise 4 ===');
const makeAdmin = createUserFactory('admin');
const makeBuyer = createUserFactory('buyer');
console.log(makeAdmin(), makeAdmin(), makeBuyer());
