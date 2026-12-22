// =============================================================
// Phase 3 Practice: SOLUTIONS
// Run: node phase-3-objects-and-data/practice/solutions.js
// =============================================================

function fakeLogin(username, password) {
  const accounts = {
    admin: { password: 'admin123', locked: false },
    customer: { password: 'customer123', locked: false },
    locked: { password: 'locked123', locked: true },
  };
  const account = accounts[username];
  if (!username) return { success: false, message: 'Username is required' };
  if (!account || account.password !== password) return { success: false, message: 'Invalid credentials' };
  if (account.locked) return { success: false, message: 'User is locked out' };
  return { success: true, message: `Welcome, ${username}!` };
}

const users = [
  { username: 'admin', password: 'admin123', expected: { success: true, message: /welcome, admin/i } },
  { username: 'customer', password: 'customer123', expected: { success: true, message: /welcome/i } },
  { username: 'locked', password: 'locked123', expected: { success: false, message: /locked out/ } },
  { username: 'admin', password: 'wrong', expected: { success: false, message: /invalid/i } },
  { username: '', password: 'x', expected: { success: false, message: /required/ } },
];

// ---------------- Exercise 1 ----------------
console.log('=== Exercise 1 ===');
for (const { username, password } of users) {
  console.log(`${username || '(empty)'} / ${password}`);
}

// ---------------- Exercise 2 ----------------
console.log('\n=== Exercise 2 ===');
const results = [];
for (const { username, password, expected } of users) {
  const result = fakeLogin(username, password);
  const passed = result.success === expected.success && expected.message.test(result.message);
  console.log(`${passed ? '✅' : '❌'} login as ${username || '(empty)'}: ${result.message}`);
  results.push({ username, passed });
}

// ---------------- Exercise 3 ----------------
console.log('\n=== Exercise 3 ===');
const passedCount = results.filter((r) => r.passed).length;
const failedNames = results.filter((r) => !r.passed).map((r) => r.username);
const total = results.reduce((count) => count + 1, 0);
console.log(`Total: ${total}, Passed: ${passedCount}, Failed: ${total - passedCount}`);
console.log('Failed tests:', failedNames);
console.log('All tests passed:', results.every((r) => r.passed));
console.log('Any failure:', results.some((r) => !r.passed));

// ---------------- Exercise 4 ----------------
console.log('\n=== Exercise 4 ===');
const baseCheckout = {
  firstName: 'John',
  address: { country: 'US', zip: '73301' },
  items: [{ sku: 'BP-01', qty: 1 }],
};
const ukCheckout = {
  ...baseCheckout,
  address: { ...baseCheckout.address, country: 'UK', zip: 'SW1A 1AA' },
};
console.log('ukCheckout.address  :', ukCheckout.address);
console.log('baseCheckout.address:', baseCheckout.address, '(unchanged ✅)');

const copy = structuredClone(baseCheckout);
copy.items[0].qty = 5;
console.log('copy qty:', copy.items[0].qty, '| original qty:', baseCheckout.items[0].qty);

// ---------------- Exercise 5 ----------------
console.log('\n=== Exercise 5 ===');
const apiResponseText = '{"order":{"id":"ORD-48213","summary":{"total":"$1,234.50"}},"meta":{}}';
const body = JSON.parse(apiResponseText);

const orderId = body.order?.id;
if (/^ORD-\d{5}$/.test(orderId)) console.log('Valid order id:', orderId);

const coupon = body.order?.coupon?.code ?? 'NO_COUPON';
console.log('Coupon:', coupon);

const totalNumber = parseFloat(body.order.summary.total.replace(/[$,]/g, ''));
console.log('Total as number:', totalNumber, typeof totalNumber);
