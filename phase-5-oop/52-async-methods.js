// =============================================================
// Topic 52: Asynchronous Methods inside Classes
// Run: node phase-5-oop/52-async-methods.js
// =============================================================
const { createFakePage } = require('../phase-4-async/fake-page');

// --- Step 1: The LoginPage from the course outline -----------------
class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.locator('#username');      // sync: just creates a locator
    this.password = page.locator('#password');
    this.loginButton = page.locator('#login');
    this.welcomeMessage = page.locator('.welcome');
  }

  async goto() {
    await this.page.goto('https://example.com/login');
  }

  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }

  async getWelcomeText() {
    return this.welcomeMessage.textContent();      // returns a promise; the caller awaits it
  }

  async isLoggedIn() {
    return this.welcomeMessage.isVisible();
  }
}

async function main() {
  // --- Step 2: Using async methods in a test (await every call!) ----
  console.log('--- Using the LoginPage ---');
  const page = createFakePage();
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('admin', 'admin123');
  console.log('  welcome text:', await loginPage.getWelcomeText());
  console.log('  logged in?  :', await loginPage.isLoggedIn());

  // --- Step 3: Async methods return promises -----------------------
  console.log('\n--- Without await ---');
  const result = loginPage.getWelcomeText();
  console.log('  getWelcomeText() without await →', result);
  await result;

  // --- Step 4: A constructor cannot be async ------------------------
  // class Bad { async constructor() {} }   // ❌ SyntaxError: Class constructor may not be an async method
  console.log('\n--- Async setup: static factory pattern ---');
  class DashboardPage {
    constructor(page) {
      this.page = page;
    }
    static async open(page) {               // async "constructor" replacement
      const instance = new DashboardPage(page);
      await page.goto('https://example.com/dashboard');
      return instance;
    }
    async getTitle() {
      return this.page.title();
    }
  }
  const dashboard = await DashboardPage.open(createFakePage({ verbose: false }));
  console.log('  dashboard ready, title:', await dashboard.getTitle());

  // --- Step 5: Async methods calling other async methods -------------
  console.log('\n--- Composing async methods ---');
  class AuthFlow {
    constructor(page) {
      this.loginPage = new LoginPage(page);
    }
    async loginAs(username, password) {
      await this.loginPage.goto();                 // await inside
      await this.loginPage.login(username, password);
      return this.loginPage.isLoggedIn();
    }
  }
  const flow = new AuthFlow(createFakePage({ verbose: false }));
  console.log('  admin/admin123 →', await flow.loginAs('admin', 'admin123'));
  const flow2 = new AuthFlow(createFakePage({ verbose: false }));
  console.log('  admin/wrong    →', await flow2.loginAs('admin', 'wrong'));

  // --- Step 6: Error handling inside async methods ---------------------
  console.log('\n--- Errors inside async methods ---');
  const neverOpened = new LoginPage(createFakePage({ verbose: false }));
  try {
    await neverOpened.login('admin', 'admin123');   // page never navigated
  } catch (error) {
    console.log('  ❌', error.message);
  }
}

main();
