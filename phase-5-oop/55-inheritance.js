// =============================================================
// Topic 55: Inheritance (extends, super, method overriding)
// Run: node phase-5-oop/55-inheritance.js
// =============================================================
const { createFakePage } = require('../phase-4-async/fake-page');

// --- Step 1: A base (parent) class with shared behaviour ------------
class BasePage {
  constructor(page, path = '/') {
    this.page = page;
    this.path = path;
    this.baseUrl = 'https://example.com';
  }

  async navigate() {
    console.log(`  [BasePage] navigating to ${this.path}`);
    await this.page.goto(`${this.baseUrl}${this.path}`);
  }

  async getTitle() {
    return this.page.title();
  }

  describe() {
    return `${this.constructor.name} at ${this.path}`;
  }
}

// --- Step 2: Child classes with extends + super ---------------------
class LoginPage extends BasePage {
  constructor(page) {
    super(page, '/login');            // ⚠️ must call super() BEFORE using `this`
    this.username = page.locator('#username');
    this.password = page.locator('#password');
    this.loginButton = page.locator('#login');
  }

  async login(username, password) {   // new method only LoginPage has
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}

class DashboardPage extends BasePage {
  constructor(page) {
    super(page, '/dashboard');
    this.welcome = page.locator('.welcome');
  }

  // --- Step 3: Overriding a parent method ---------------------------
  describe() {
    const parentText = super.describe();   // reuse the parent's version
    return `${parentText} (requires login)`;
  }

  async getWelcomeText() {
    return this.welcome.textContent();
  }
}

async function main() {
  // --- Step 4: Child instances get parent AND child members --------
  console.log('--- Inherited + own methods ---');
  const page = createFakePage({ verbose: false });
  const loginPage = new LoginPage(page);
  await loginPage.navigate();                  // inherited from BasePage
  await loginPage.login('admin', 'admin123');  // LoginPage's own method
  console.log('  title (inherited getTitle):', await loginPage.getTitle());

  const dashboard = new DashboardPage(page);
  console.log('  welcome:', await dashboard.getWelcomeText());

  // --- Step 5: Overriding & polymorphism ------------------------------
  console.log('\n--- Polymorphism: same method, different behaviour ---');
  const pages = [new BasePage(page), loginPage, dashboard];
  for (const p of pages) {
    console.log(' ', p.describe());
  }

  // --- Step 6: instanceof checks the whole chain ----------------------
  console.log('\n--- instanceof ---');
  console.log('  loginPage instanceof LoginPage :', loginPage instanceof LoginPage);
  console.log('  loginPage instanceof BasePage  :', loginPage instanceof BasePage);
  console.log('  loginPage instanceof DashboardPage:', loginPage instanceof DashboardPage);

  // --- Step 7: Forgetting super() --------------------------------------
  console.log('\n--- Forgetting super() ---');
  class BrokenPage extends BasePage {
    constructor(page) {
      // super(page);  ← missing
      try {
        this.x = 1;
      } catch (error) {
        console.log(`  ${error.name}: ${error.message}`);
      }
      super(page);   // (called here only so the object can still be created)
    }
  }
  new BrokenPage(page);

  // --- Step 8: Extending built-ins (custom errors) ----------------------
  console.log('\n--- Extending Error ---');
  class AssertionError extends Error {
    constructor(expected, actual) {
      super(`Expected "${expected}" but received "${actual}"`);
      this.name = 'AssertionError';
    }
  }
  try {
    throw new AssertionError('Dashboard', 'Login');
  } catch (error) {
    console.log(`  ${error.name}: ${error.message} | instanceof Error: ${error instanceof Error}`);
  }

  console.log('\n👉 Keep page hierarchies shallow: BasePage → SpecificPage is usually enough.');
}

main();
