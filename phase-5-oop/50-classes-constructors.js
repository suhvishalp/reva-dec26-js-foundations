// =============================================================
// Topic 50: Classes and Constructors (class, constructor, new)
// Run: node phase-5-oop/50-classes-constructors.js
// =============================================================

// --- Step 1: Declaring a class ------------------------------------
class User {
  // The constructor runs automatically when `new User(...)` is called
  constructor(username, password, role = 'customer') {
    console.log(`  constructor running for ${username}`);
    this.username = username;   // `this` = the brand-new object being built
    this.password = password;
    this.role = role;
    this.createdAt = '2024-01-15';
  }
}

// --- Step 2: Creating instances with `new` -------------------------
console.log('--- Creating instances ---');
const admin = new User('admin', 'admin123', 'admin');
const customer = new User('john', 'john123');          // role uses the default
console.log(admin);
console.log(customer);

// What `new` does, step by step:
//   1. creates an empty object {}
//   2. links it to User.prototype (so it gets the class's methods)
//   3. runs the constructor with `this` = that new object
//   4. returns the object automatically

// --- Step 3: Each instance is independent ------------------------
console.log('\n--- Independent instances ---');
customer.role = 'vip';
console.log('admin.role   :', admin.role);
console.log('customer.role:', customer.role);
console.log('admin === customer:', admin === customer);

// --- Step 4: instanceof & typeof ----------------------------------
console.log('\n--- Type checks ---');
console.log('admin instanceof User:', admin instanceof User);
console.log('typeof User          :', typeof User, '(classes are special functions)');
console.log('admin.constructor.name:', admin.constructor.name);

// --- Step 5: Forgetting `new` is an error --------------------------
console.log('\n--- Without new ---');
try {
  User('x', 'y');
} catch (error) {
  console.log(`  ${error.name}: ${error.message}`);
}

// --- Step 6: Validating in the constructor -------------------------
console.log('\n--- Constructor validation ---');
class Product {
  constructor(name, price) {
    if (!name) throw new Error('Product name is required');
    if (typeof price !== 'number' || price < 0) throw new Error(`Invalid price: ${price}`);
    this.name = name;
    this.price = price;
  }
}
console.log(' ', new Product('Backpack', 29.99));
try {
  new Product('Hat', -5);
} catch (error) {
  console.log('  ❌', error.message);
}

// --- Step 7: Passing an options object to the constructor ----------
console.log('\n--- Options object ---');
class BrowserConfig {
  constructor({ browser = 'chromium', headless = true, viewport = { width: 1280, height: 720 } } = {}) {
    this.browser = browser;
    this.headless = headless;
    this.viewport = viewport;
  }
}
console.log(' ', new BrowserConfig());
console.log(' ', new BrowserConfig({ browser: 'firefox', headless: false }));

// --- Step 8: 🎭 The Page Object constructor shape ----------------------
console.log('\n--- Page Object constructor ---');
const fakePage = { locator: (selector) => ({ selector }) };  // stands in for Playwright's page

class LoginPage {
  constructor(page) {
    this.page = page;                                    // injected dependency
    this.username = page.locator('#username');           // locators built once
    this.password = page.locator('#password');
    this.loginButton = page.locator('#login');
  }
}
const loginPage = new LoginPage(fakePage);
console.log(' ', loginPage.username, loginPage.password, loginPage.loginButton);

// --- Step 9: Classes are NOT hoisted ---------------------------------
try {
  new CheckoutPage();
} catch (error) {
  console.log(`\n  Using a class before its declaration → ${error.name}`);
}
class CheckoutPage {}
