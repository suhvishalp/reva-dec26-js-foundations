// =============================================================
// Topic 27: Destructuring (object, array, parameter) ⭐
// Run: node phase-3-objects-and-data/27-destructuring.js
// =============================================================

// --- Step 1: Object destructuring: matched by NAME -----------------
console.log('--- Object destructuring ---');
const user = { username: 'admin', password: 'admin123', role: 'manager' };

// Old way
const u1 = user.username;
const p1 = user.password;

// Destructuring way
const { username, password } = user;
console.log(username, password, '| same as', u1, p1);

// Order doesn't matter, names do
const { role, username: name } = user;       // rename username → name
console.log('role:', role, '| renamed:', name);

// Default values (used only when the property is undefined)
const { email = 'no-email@test.com', role: r = 'guest' } = user;
console.log('email default:', email, '| role (exists, so no default):', r);

// --- Step 2: Nested object destructuring ---------------------------
console.log('\n--- Nested destructuring ---');
const order = {
  id: 'ORD-001',
  customer: { firstName: 'John', address: { city: 'Austin', zip: '73301' } },
};
const {
  id,
  customer: {
    firstName,
    address: { city },
  },
} = order;
console.log(id, firstName, city);

// --- Step 3: Array destructuring: matched by POSITION --------------
console.log('\n--- Array destructuring ---');
const browsers = ['chromium', 'firefox', 'webkit'];
const [first, second] = browsers;
const [, , third] = browsers;                // skip with commas
const [a1, b1, c1, d1 = 'edge'] = browsers;  // default for a missing slot
console.log(first, second, third, d1);

// Swap two variables
let x = 1;
let y = 2;
[x, y] = [y, x];
console.log('swapped:', x, y);

// Useful with split()
const [firstName2, lastName2] = 'Jane Doe'.split(' ');
console.log('split + destructure:', firstName2, lastName2);

// --- Step 4: Destructuring in loops --------------------------------
console.log('\n--- In loops ---');
const users = [
  { username: 'admin', password: 'admin123' },
  { username: 'customer', password: 'customer123' },
];
for (const { username, password } of users) {
  console.log(username, password);
}
for (const [key, value] of Object.entries({ timeout: 30000, retries: 2 })) {
  console.log(`${key} = ${value}`);
}

// --- Step 5: Parameter destructuring ⭐⭐ -----------------------------
console.log('\n--- Parameter destructuring ---');

// Without destructuring
function loginOld(credentials) {
  return `login(${credentials.username}, ${credentials.password})`;
}
// With destructuring in the parameter list
function login({ username, password }) {
  return `login(${username}, ${password})`;
}
// With defaults
function openBrowser({ browser = 'chromium', headless = true } = {}) {
  return `launch ${browser} (headless: ${headless})`;
}
console.log(loginOld(users[0]));
console.log(login(users[1]));
console.log(openBrowser({ headless: false }));
console.log(openBrowser());                  // = {} default prevents a crash

// Arrow functions work the same way
const describe = ({ name, price }) => `${name} costs $${price}`;
console.log(describe({ name: 'Backpack', price: 29.99, inStock: true }));

// --- Step 6: 🎭 This is how Playwright fixtures work -----------------
console.log('\n--- How Playwright passes { page } ---');

// A simplified Playwright: the runner builds a FIXTURES OBJECT and
// calls your test function with it.
function test(title, testFn) {
  const fixtures = {
    page: { goto: (url) => `page.goto(${url})` },
    browserName: 'chromium',
    context: '<BrowserContext>',
    request: '<APIRequestContext>',
  };
  console.log(`▶ ${title}`);
  testFn(fixtures);                          // ← one object with everything
}

test('Verify login', ({ page }) => {          // ← pull out only `page`
  console.log('  ', page.goto('/login'));
});

test('Cross-browser check', ({ page, browserName }) => {
  console.log(`   running on ${browserName}:`, page.goto('/'));
});

// Without destructuring you'd have to write:
test('No destructuring', (fixtures) => {
  console.log('  ', fixtures.page.goto('/old-style'));
});

// --- Step 7: Destructuring function return values -----------------
console.log('\n--- Returning multiple values ---');
function getViewport() {
  return { width: 1280, height: 720 };
}
const { width, height } = getViewport();
console.log(`viewport: ${width}x${height}`);
