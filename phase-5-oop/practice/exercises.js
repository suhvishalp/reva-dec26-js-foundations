// =============================================================
// Phase 5 Practice: Build Page Objects
// Run: node phase-5-oop/practice/exercises.js
// Uses the simulated shop from ../pom-example/fake-browser.js
//   Login page selectors : #user-name, #password, #login-button, [data-test="error"]
//   Inventory selectors  : .title, .inventory_item_name, [data-test="add-to-cart-<id>"]
//   Header selectors     : .shopping_cart_link, .shopping_cart_badge
//   Valid login          : standard_user / secret_sauce
// =============================================================
const { createPage } = require('../pom-example/fake-browser');

// -------------------------------------------------------------
// Exercise 1: BasePage
// -------------------------------------------------------------
// class BasePage
//   constructor(page, path) → store both
//   async open()            → await this.page.goto(this.path)
//   currentUrl()            → return this.page.url()

// TODO

// -------------------------------------------------------------
// Exercise 2: LoginPage extends BasePage
// -------------------------------------------------------------
//   constructor(page) → super(page, '/'), create the 4 locators
//   async login(username, password)
//   async getError() → text of the error locator

// TODO

// -------------------------------------------------------------
// Exercise 3: Header component + InventoryPage (composition)
// -------------------------------------------------------------
// class Header
//   constructor(page) → locators for cart link & badge
//   async getCartCount() → 0 if badge not visible, else Number(badge text)
// class InventoryPage extends BasePage
//   constructor(page) → super(page, '/inventory'), this.header = new Header(page)
//   async addToCart(productId)   e.g. 'backpack' → clicks [data-test="add-to-cart-backpack"]
//   async getProductCount()      → number of .inventory_item_name texts

// TODO

// -------------------------------------------------------------
// Exercise 4: Encapsulation + static
// -------------------------------------------------------------
// class Credentials
//   static #users = { standard: {...}, locked: {...} }  (private static data)
//   static get(type) → returns a COPY of the user, throws Error for unknown types
//   standard → standard_user / secret_sauce, locked → locked_out_user / secret_sauce

// TODO

// -------------------------------------------------------------
// Exercise 5: Write the tests
// -------------------------------------------------------------
// Uncomment once your classes exist. Each should print ✅.
async function main() {
  const check = (label, condition) => console.log(`${condition ? '✅' : '❌'} ${label}`);

  // // Test 1: valid login
  // const page1 = createPage();
  // const login1 = new LoginPage(page1);
  // await login1.open();
  // const { username, password } = Credentials.get('standard');
  // await login1.login(username, password);
  // check('valid login reaches inventory', login1.currentUrl().endsWith('/inventory'));

  // // Test 2: locked user
  // const page2 = createPage();
  // const login2 = new LoginPage(page2);
  // await login2.open();
  // const locked = Credentials.get('locked');
  // await login2.login(locked.username, locked.password);
  // check('locked user sees error', (await login2.getError()).includes('locked out'));

  // // Test 3: cart badge
  // const inventory = new InventoryPage(page1);
  // check('4 products listed', (await inventory.getProductCount()) === 4);
  // await inventory.addToCart('backpack');
  // await inventory.addToCart('onesie');
  // check('cart badge shows 2', (await inventory.header.getCartCount()) === 2);

  // // Test 4: unknown credentials type throws
  // try { Credentials.get('admin'); check('unknown type throws', false); }
  // catch { check('unknown type throws', true); }
}

main();
