// Real Playwright test file. Numbers refer to the Week 1 topics.
import { test, expect } from '@playwright/test';              // 57 named imports
import { LoginPage } from '../pages/LoginPage.js';            // 57 import a class
import { validUser, invalidUsers } from '../data/users.js';   // 57 test data module

test.describe('Login', () => {                                // 17 callback
  let loginPage;                                              // 3 let (assigned in the hook)

  test.beforeEach(async ({ page }) => {                       // 41 async, 27 destructuring
    loginPage = new LoginPage(page);                          // 50 new, 56 DI
    await loginPage.goto();                                   // 52 async method, 42 await
  });

  test('valid user can log in', async ({ page }) => {
    await loginPage.login(validUser.username, validUser.password); // 19 dot notation
    await expect(page).toHaveURL(/inventory/);                // 32 regex, web-first → await
    await expect(page.locator('.title')).toHaveText('Products');
  });

  for (const { username, password, error } of invalidUsers) { // 25 for...of, 27 destructuring
    test(`shows error for "${username || 'empty username'}"`, async () => { // 7 template, 5 ||
      await loginPage.login(username, password);
      await expect(loginPage.errorMessage).toHaveText(error);
    });
  }

  test('inventory has 6 products sorted A→Z', async ({ page }) => {
    await loginPage.login(validUser.username, validUser.password);
    const names = await page.locator('.inventory_item_name').allTextContents(); // 23 array
    expect(names).toHaveLength(6);                            // plain value: no await
    expect(names).toEqual([...names].sort());                 // 28 spread copy, 29 reference
  });
});
