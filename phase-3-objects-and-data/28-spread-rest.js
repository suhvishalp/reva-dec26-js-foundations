// =============================================================
// Topic 28: Spread and Rest (copying, merging, extracting)
// Run: node phase-3-objects-and-data/28-spread-rest.js
// =============================================================

// --- Step 1: Spread arrays: copy & merge ---------------------------
console.log('--- Spread with arrays ---');
const desktop = ['chromium', 'firefox', 'webkit'];
const mobile = ['Pixel 7', 'iPhone 14'];

const copy = [...desktop];
const allDevices = [...desktop, ...mobile];
const withExtra = ['edge', ...desktop, 'opera'];
console.log('copy      :', copy, '| same array?', copy === desktop);
console.log('merged    :', allDevices);
console.log('with extra:', withExtra);

// Spread into function arguments
const prices = [29.99, 9.99, 49.99];
console.log('Math.max(...prices):', Math.max(...prices));

// Spread a string into characters / a Set into an array
console.log("[...'abc']       :", [...'abc']);
console.log('unique via Set   :', [...new Set(['a', 'b', 'a', 'c', 'b'])]);

// --- Step 2: Spread objects: copy & merge ---------------------------
console.log('\n--- Spread with objects ---');
const defaultConfig = { browser: 'chromium', headless: true, timeout: 30000 };
const localOverrides = { headless: false, slowMo: 500 };

const finalConfig = { ...defaultConfig, ...localOverrides }; // later keys WIN
console.log('merged config:', finalConfig);

// Copy and change one field (very common pattern)
const baseUser = { username: 'standard_user', password: 'secret_sauce', role: 'customer' };
const lockedUser = { ...baseUser, username: 'locked_out_user' };
console.log('baseUser  :', baseUser);
console.log('lockedUser:', lockedUser);

// Order matters!
console.log('override first :', { username: 'X', ...baseUser }.username);
console.log('override last  :', { ...baseUser, username: 'X' }.username);

// --- Step 3: 🎭 Test data builder pattern ----------------------------
console.log('\n--- Test data builder ---');
function buildUser(overrides = {}) {
  return {
    firstName: 'Test',
    lastName: 'User',
    email: 'test.user@example.com',
    country: 'US',
    ...overrides,
  };
}
console.log(buildUser());
console.log(buildUser({ country: 'UK', email: 'uk@example.com' }));

// 🎭 playwright.config.js uses this for device emulation:
const devices = { 'iPhone 13': { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } };
const project = { name: 'Mobile Safari', use: { ...devices['iPhone 13'], locale: 'en-US' } };
console.log('project.use:', project.use);

// --- Step 4: Rest in destructuring: extract the remainder ---------
console.log('\n--- Rest in destructuring ---');
const apiUser = { id: 1, username: 'admin', password: 'secret', token: 'abc123' };
const { password, token, ...safeUser } = apiUser;     // remove sensitive fields
console.log('safe to log:', safeUser);

const [firstTest, ...remainingTests] = ['login', 'search', 'cart', 'checkout'];
console.log('first:', firstTest, '| remaining:', remainingTests);

// --- Step 5: Rest parameters (from topic 11) -----------------------
console.log('\n--- Rest parameters ---');
function tagTest(title, ...tags) {
  return `${title} ${tags.map((t) => `@${t}`).join(' ')}`;
}
console.log(tagTest('Login works', 'smoke', 'regression', 'auth'));

// --- Step 6: Spread vs rest summary -------------------------------
console.log('\n--- Summary ---');
console.table([
  { syntax: '[...arr]  / {...obj}', name: 'spread', where: 'right side / call arguments', job: 'expands' },
  { syntax: 'const [a, ...rest]', name: 'rest', where: 'left side (destructuring)', job: 'collects' },
  { syntax: 'function f(...args)', name: 'rest', where: 'parameters', job: 'collects' },
]);

// ⚠️ Spread makes a SHALLOW copy (see topic 29)
const nested = { user: { name: 'admin' } };
const shallow = { ...nested };
shallow.user.name = 'changed';
console.log('\nShallow copy warning → original changed too:', nested.user.name);
