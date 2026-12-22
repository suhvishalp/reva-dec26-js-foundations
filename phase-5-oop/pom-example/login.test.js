// =============================================================
// login.test.js: tests written with the Page Object Model
// Run: node phase-5-oop/pom-example/login.test.js
// -------------------------------------------------------------
// Compare this with what you'll write next week:
//   const { test, expect } = require('@playwright/test');
// The structure is the same; only the import changes!
// =============================================================
const { test, expect, run } = require('./mini-test');
const { LoginPage } = require('./pages/LoginPage');
const { InventoryPage } = require('./pages/InventoryPage');
const { CartPage } = require('./pages/CartPage');

const VALID_USER = { username: 'standard_user', password: 'secret_sauce' };

test.describe('Login', () => {
  test('valid user lands on the inventory page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.open();
    await loginPage.login(VALID_USER.username, VALID_USER.password);

    expect(inventoryPage.currentUrl()).toMatch(/\/inventory$/);
    expect(await inventoryPage.getTitleText()).toBe('Products');
  });

  // Data-driven tests: one test per row (arrays of objects + destructuring)
  const invalidLogins = [
    { username: 'locked_out_user', password: 'secret_sauce', error: /locked out/ },
    { username: 'standard_user', password: 'wrong', error: /do not match/ },
    { username: '', password: 'secret_sauce', error: /Username is required/ },
  ];
  for (const { username, password, error } of invalidLogins) {
    test(`shows an error for "${username || '(empty)'}"`, async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.open();
      await loginPage.login(username, password);
      expect(await loginPage.getErrorMessage()).toMatch(error);
    });
  }
});

test.describe('Inventory & cart', () => {
  // Every test in this suite starts logged in
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(VALID_USER.username, VALID_USER.password);
  });

  test('shows 4 products with positive prices', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const names = await inventoryPage.getProductNames();
    const prices = await inventoryPage.getPrices();

    expect(names.length).toBe(4);
    expect(prices.every((p) => p > 0)).toBe(true);
    expect(new Set(names).size).toBe(names.length);   // no duplicates
  });

  test('adding products updates the cart badge', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addProductsToCart(['Sauce Labs Backpack', 'Sauce Labs Bike Light']);
    expect(await inventoryPage.header.getCartCount()).toBe(2);
  });

  test('cart shows added items and supports removal', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await inventoryPage.addToCart('Sauce Labs Onesie');
    await inventoryPage.addToCart('Sauce Labs Fleece Jacket');
    await inventoryPage.header.openCart();

    expect(await cartPage.getItemNames()).toEqual(['Sauce Labs Onesie', 'Sauce Labs Fleece Jacket']);
    await cartPage.removeItem('Sauce Labs Onesie');
    expect(await cartPage.getItemNames()).toEqual(['Sauce Labs Fleece Jacket']);
    expect(await cartPage.header.getCartCount()).toBe(1);
  });

  // ❌ A deliberately failing test, to show what a failure looks like
  test('DEMO FAILURE: expects the wrong title', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    expect(await inventoryPage.getTitleText()).toBe('Inventory');
  });
});

console.log('Running POM tests...\n');
run();
