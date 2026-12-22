// =============================================================
// Phase 5 Practice: SOLUTIONS
// Run: node phase-5-oop/practice/solutions.js
// =============================================================
const { createPage } = require('../pom-example/fake-browser');

// ---------------- Exercise 1 ----------------
class BasePage {
  constructor(page, path) {
    this.page = page;
    this.path = path;
  }
  async open() {
    await this.page.goto(this.path);
  }
  currentUrl() {
    return this.page.url();
  }
}

// ---------------- Exercise 2 ----------------
class LoginPage extends BasePage {
  constructor(page) {
    super(page, '/');
    this.username = page.locator('#user-name');
    this.password = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.error = page.locator('[data-test="error"]');
  }
  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
  async getError() {
    return this.error.textContent();
  }
}

// ---------------- Exercise 3 ----------------
class Header {
  constructor(page) {
    this.cartLink = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }
  async getCartCount() {
    if (!(await this.cartBadge.isVisible())) return 0;
    return Number(await this.cartBadge.textContent());
  }
}

class InventoryPage extends BasePage {
  constructor(page) {
    super(page, '/inventory');
    this.header = new Header(page);
    this.productNames = page.locator('.inventory_item_name');
  }
  async addToCart(productId) {
    await this.page.locator(`[data-test="add-to-cart-${productId}"]`).click();
  }
  async getProductCount() {
    return (await this.productNames.allTextContents()).length;
  }
}

// ---------------- Exercise 4 ----------------
class Credentials {
  static #users = {
    standard: { username: 'standard_user', password: 'secret_sauce' },
    locked: { username: 'locked_out_user', password: 'secret_sauce' },
  };
  static get(type) {
    const user = Credentials.#users[type];
    if (!user) throw new Error(`Unknown credentials type: ${type}`);
    return { ...user };                      // copy, so callers can't mutate the source
  }
}

// ---------------- Exercise 5 ----------------
async function main() {
  const check = (label, condition) => console.log(`${condition ? '✅' : '❌'} ${label}`);

  const page1 = createPage();
  const login1 = new LoginPage(page1);
  await login1.open();
  const { username, password } = Credentials.get('standard');
  await login1.login(username, password);
  check('valid login reaches inventory', login1.currentUrl().endsWith('/inventory'));

  const page2 = createPage();
  const login2 = new LoginPage(page2);
  await login2.open();
  const locked = Credentials.get('locked');
  await login2.login(locked.username, locked.password);
  check('locked user sees error', (await login2.getError()).includes('locked out'));

  const inventory = new InventoryPage(page1);
  check('4 products listed', (await inventory.getProductCount()) === 4);
  await inventory.addToCart('backpack');
  await inventory.addToCart('onesie');
  check('cart badge shows 2', (await inventory.header.getCartCount()) === 2);

  try {
    Credentials.get('admin');
    check('unknown type throws', false);
  } catch {
    check('unknown type throws', true);
  }
}

main();
