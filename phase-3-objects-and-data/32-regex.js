// =============================================================
// Topic 32: Regular Expressions (pattern matching & dynamic text)
// Run: node phase-3-objects-and-data/32-regex.js
// =============================================================

// --- Step 1: Creating a regex -------------------------------------
const literal = /login/i;                         // /pattern/flags
const constructed = new RegExp('login', 'i');     // from a string (dynamic)
console.log('--- Creating ---');
console.log(literal, constructed);

// --- Step 2: test(): does it match? (true/false) -------------------
console.log('\n--- test() ---');
console.log('/login/.test("Login page")  :', /login/.test('Login page'), '(case-sensitive)');
console.log('/login/i.test("Login page") :', /login/i.test('Login page'), '(i = ignore case)');

// --- Step 3: Building blocks, one at a time ----------------------
console.log('\n--- Building blocks ---');
const examples = [
  [/\d/, 'abc1', 'digit somewhere'],
  [/^\d+$/, '12345', 'only digits'],
  [/^\d+$/, '123a5', 'only digits'],
  [/^\d{5}$/, '73301', 'exactly 5 digits (US zip)'],
  [/^[A-Z]/, 'Products', 'starts with capital letter'],
  [/\s/, 'two words', 'contains whitespace'],
  [/^\w+$/, 'user_01', 'letters, digits, underscore only'],
  [/colou?r/, 'color', '? = optional u'],
  [/^https:\/\//, 'https://shop.com', 'starts with https://'],
  [/\.(png|jpg)$/, 'logo.png', 'ends with .png or .jpg'],
];
for (const [regex, input, meaning] of examples) {
  console.log(`${String(regex).padEnd(16)} "${input}"`.padEnd(36), regex.test(input), `← ${meaning}`);
}

// --- Step 4: Validation patterns ----------------------------------
console.log('\n--- Validators ---');
const patterns = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^\d{3}-\d{3}-\d{4}$/,
  orderId: /^ORD-\d{5}$/,
  price: /^\$\d{1,3}(,\d{3})*\.\d{2}$/,
  strongPassword: /^(?=.*[A-Z])(?=.*\d).{8,}$/,
};
console.log('email   a@b.com          :', patterns.email.test('a@b.com'));
console.log('email   invalid@         :', patterns.email.test('invalid@'));
console.log('phone   512-555-0199     :', patterns.phone.test('512-555-0199'));
console.log('orderId ORD-48213        :', patterns.orderId.test('ORD-48213'));
console.log('price   $1,299.99        :', patterns.price.test('$1,299.99'));
console.log('password Secret123       :', patterns.strongPassword.test('Secret123'));

// --- Step 5: match(): extract text --------------------------------
console.log('\n--- match() & capture groups ---');
const confirmation = 'Thank you! Your order ORD-48213 has been placed.';
const match = confirmation.match(/ORD-(\d+)/);
console.log('full match    :', match[0]);
console.log('capture group :', match[1]);

const totalText = 'Total: $1,299.99';
const amount = totalText.match(/[\d,]+\.\d{2}/)[0];
console.log('extracted amount:', amount, '→', parseFloat(amount.replace(/,/g, '')));

// Named groups
const dateMatch = '2024-01-15'.match(/(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/);
console.log('named groups  :', dateMatch.groups);

// g flag → all matches
console.log('all numbers   :', 'Item 1: $5, Item 2: $12, Item 3: $30'.match(/\d+/g));

// No match → null (guard it!)
const none = 'no order here'.match(/ORD-\d+/);
console.log('no match gives:', none, '→ safe access:', none?.[0] ?? 'not found');

// --- Step 6: replace() with regex ---------------------------------
console.log('\n--- replace() ---');
console.log("'$1,299.99' remove $ and , :", '$1,299.99'.replace(/[$,]/g, ''));
console.log("collapse whitespace       :", 'Hello    \n   World'.replace(/\s+/g, ' '));
console.log("mask card number          :", '4242424242424242'.replace(/\d(?=\d{4})/g, '*'));

// --- Step 7: Dynamic patterns with new RegExp ---------------------
console.log('\n--- Dynamic patterns ---');
const username = 'standard_user';
const welcomePattern = new RegExp(`welcome,?\\s+${username}`, 'i');  // note the double \\
console.log(welcomePattern, '→', welcomePattern.test('Welcome, standard_user!'));

// Escape user input before putting it into a regex
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const productName = 'Test.allTheThings() T-Shirt (Red)';
console.log('escaped:', new RegExp(escapeRegex(productName)).test(`Item: ${productName}`));

// --- Step 8: 🎭 How Playwright uses regex -----------------------------
console.log('\n--- Playwright usage (simulated) ---');
const currentUrl = 'https://www.saucedemo.com/inventory.html';
const pageTitle = 'Swag Labs';
console.log('toHaveURL(/.*inventory/)     →', /.*inventory/.test(currentUrl));
console.log('toHaveTitle(/swag labs/i)    →', /swag labs/i.test(pageTitle));
console.log('toHaveText(/ORD-\\d{5}/)      →', /ORD-\d{5}/.test(confirmation));
console.log("getByRole('button', { name: /log ?in/i }) matches 'Log In'?", /log ?in/i.test('Log In'));
// Real code:
//   await expect(page).toHaveURL(/.*inventory/);
//   await expect(page.locator('.complete-header')).toHaveText(/thank you/i);
