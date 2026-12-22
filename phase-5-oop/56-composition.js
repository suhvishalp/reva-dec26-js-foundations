// =============================================================
// Topic 56: Composition & Dependency Injection
// Run: node phase-5-oop/56-composition.js
// =============================================================

// A tiny fake page that records actions (to show dependency injection)
function createRecordingPage(name) {
  const actions = [];
  return {
    name,
    actions,
    locator: (selector) => ({
      click: async () => actions.push(`click ${selector}`),
      fill: async (value) => actions.push(`fill ${selector}=${value}`),
      textContent: async () => (selector === '.cart-badge' ? '2' : 'text'),
    }),
    goto: async (url) => actions.push(`goto ${url}`),
  };
}

// --- Step 1: Reusable components ("has a") -------------------------
class HeaderComponent {
  constructor(page) {
    this.cartIcon = page.locator('.cart-icon');
    this.cartBadge = page.locator('.cart-badge');
    this.menuButton = page.locator('#menu');
  }
  async openCart() {
    await this.cartIcon.click();
  }
  async getCartCount() {
    return Number(await this.cartBadge.textContent());
  }
}

class SideMenuComponent {
  constructor(page) {
    this.logoutLink = page.locator('#logout');
    this.menuButton = page.locator('#menu');
  }
  async logout() {
    await this.menuButton.click();
    await this.logoutLink.click();
  }
}

// --- Step 2: Pages COMPOSED of components ------------------------
class InventoryPage {
  constructor(page) {
    this.page = page;                           // injected dependency
    this.header = new HeaderComponent(page);    // InventoryPage HAS A header
    this.menu = new SideMenuComponent(page);    // ...and a side menu
  }
  async addToCart(product) {
    await this.page.locator(`[data-test="add-${product}"]`).click();
  }
}

class ProductDetailPage {
  constructor(page) {
    this.page = page;
    this.header = new HeaderComponent(page);    // same component reused ✅
  }
  async addToCart() {
    await this.page.locator('#add-to-cart').click();
  }
}

async function main() {
  console.log('--- Composition ---');
  const page = createRecordingPage('page-1');
  const inventory = new InventoryPage(page);
  await inventory.addToCart('backpack');
  await inventory.header.openCart();
  console.log('  cart count:', await inventory.header.getCartCount());
  await inventory.menu.logout();
  console.log('  actions:', page.actions);

  const detail = new ProductDetailPage(page);
  await detail.header.openCart();
  console.log('  ProductDetailPage reuses HeaderComponent ✅');

  // --- Step 3: Dependency injection ---------------------------------
  console.log('\n--- Dependency injection ---');
  // ❌ Hard-coded dependency: the class creates its own page (inflexible, untestable)
  class BadLoginPage {
    constructor() {
      this.page = createRecordingPage('hard-coded');  // can't swap it out
    }
  }
  // ✅ Injected dependency: the caller decides which page to use
  class LoginPage {
    constructor(page) {
      this.page = page;
    }
    async login(user, pass) {
      await this.page.locator('#user').fill(user);
      await this.page.locator('#pass').fill(pass);
      await this.page.locator('#login').click();
    }
  }

  // The same class works with different pages (e.g. two browser contexts)
  const adminPage = createRecordingPage('admin-context');
  const buyerPage = createRecordingPage('buyer-context');
  await new LoginPage(adminPage).login('admin', 'admin123');
  await new LoginPage(buyerPage).login('buyer', 'buyer123');
  console.log(`  ${adminPage.name}:`, adminPage.actions);
  console.log(`  ${buyerPage.name}:`, buyerPage.actions);

  // --- Step 4: Injecting other dependencies (config, logger) -----------
  console.log('\n--- Injecting config & logger ---');
  class CheckoutPage {
    constructor(page, { baseUrl, logger = console.log } = {}) {
      this.page = page;
      this.baseUrl = baseUrl;
      this.log = logger;
    }
    async open() {
      this.log(`  opening ${this.baseUrl}/checkout`);
      await this.page.goto(`${this.baseUrl}/checkout`);
    }
  }
  const logs = [];
  const checkout = new CheckoutPage(createRecordingPage('p'), {
    baseUrl: 'https://qa.shop.com',
    logger: (msg) => logs.push(msg.trim()),   // injected test logger
  });
  await checkout.open();
  console.log('  captured logs:', logs);

  // --- Step 5: 🎭 A "page manager" composing all page objects ----------
  console.log('\n--- PageManager (composition root) ---');
  class PageManager {
    constructor(page) {
      this.page = page;
      this.loginPage = new LoginPage(page);
      this.inventoryPage = new InventoryPage(page);
    }
  }
  const pm = new PageManager(createRecordingPage('pm'));
  await pm.loginPage.login('standard_user', 'secret_sauce');
  await pm.inventoryPage.addToCart('backpack');
  console.log('  actions:', pm.page.actions);

  // --- Step 6: 🎭 How Playwright fixtures inject page objects ------------
  console.log('\n--- Fixture-style injection (simulated) ---');
  const fixtures = {
    page: async (use) => use(createRecordingPage('fixture-page')),
    loginPage: async ({ page }, use) => use(new LoginPage(page)),
  };
  // Simplified runner that builds { page, loginPage } and passes it in
  async function test(title, fn) {
    await fixtures.page(async (page) => {
      await fixtures.loginPage({ page }, async (loginPage) => {
        console.log(`  ▶ ${title}`);
        await fn({ page, loginPage });
        console.log('   ', page.actions);
      });
    });
  }
  await test('login via injected page object', async ({ loginPage }) => {
    await loginPage.login('admin', 'admin123');
  });
}

main();
