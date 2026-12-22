// =============================================================
// Topic 22: Object Utilities: keys, values, entries & friends
// Run: node phase-3-objects-and-data/22-object-utilities.js
// =============================================================

const checkoutForm = {
  firstName: 'John',
  lastName: 'Doe',
  postalCode: '73301',
};

// --- Step 1: Object.keys(): array of property names ---------------
console.log('--- Object.keys ---');
const keys = Object.keys(checkoutForm);
console.log(keys);
console.log('Number of fields:', keys.length);

// --- Step 2: Object.values(): array of values ---------------------
console.log('\n--- Object.values ---');
const values = Object.values(checkoutForm);
console.log(values);
console.log('Any empty field?', values.some((v) => v.trim() === ''));

// --- Step 3: Object.entries(): array of [key, value] pairs --------
console.log('\n--- Object.entries ---');
console.log(Object.entries(checkoutForm));

// 🎭 Fill every form field with ONE loop
console.log('\nFilling the form:');
for (const [field, value] of Object.entries(checkoutForm)) {
  console.log(`  await page.fill('[data-test="${field}"]', '${value}')`);
}

// --- Step 4: Object.fromEntries(): pairs → object ----------------
console.log('\n--- Object.fromEntries ---');
const upperCased = Object.fromEntries(
  Object.entries(checkoutForm).map(([k, v]) => [k, v.toUpperCase()])
);
console.log(upperCased);

// --- Step 5: Counting / summarising with entries -----------------
console.log('\n--- Summarising results ---');
const results = { login: 'passed', search: 'passed', checkout: 'failed', profile: 'skipped' };
for (const [test, status] of Object.entries(results)) {
  const icon = status === 'passed' ? '✅' : status === 'failed' ? '❌' : '⏭️';
  console.log(`  ${icon} ${test}`);
}
const failedTests = Object.keys(results).filter((name) => results[name] === 'failed');
console.log('Failed:', failedTests);

// --- Step 6: Object.assign(): copy/merge properties ----------------
console.log('\n--- Object.assign ---');
const defaults = { headless: true, timeout: 30000, browser: 'chromium' };
const overrides = { headless: false };
const finalConfig = Object.assign({}, defaults, overrides);  // later sources win
console.log(finalConfig);
// Modern equivalent: { ...defaults, ...overrides } (topic 28)

// --- Step 7: Object.freeze(): read-only constants ---------------
console.log('\n--- Object.freeze ---');
const ENV = Object.freeze({ QA: 'https://qa.shop.com', PROD: 'https://shop.com' });
ENV.QA = 'https://hacked.com';      // silently ignored (throws in strict mode)
console.log('ENV.QA still:', ENV.QA);
console.log('isFrozen:', Object.isFrozen(ENV));

// --- Step 8: Comparing object shapes ------------------------------
console.log('\n--- Validating an API response has required fields ---');
const apiResponse = { id: 1, username: 'admin', email: 'a@b.com' };
const requiredFields = ['id', 'username', 'email', 'createdAt'];
const missing = requiredFields.filter((f) => !Object.keys(apiResponse).includes(f));
console.log(missing.length ? `Missing fields: ${missing}` : 'All fields present');
