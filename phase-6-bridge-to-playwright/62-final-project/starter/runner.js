// =============================================================
// 🏁 Final Project: STARTER
// Run: node phase-6-bridge-to-playwright/62-final-project/starter/runner.js
// Read ../README.md for the full requirements.
// =============================================================
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const { createPage } = require('../../../phase-5-oop/pom-example/fake-browser');
const { LoginPage } = require('../../../phase-5-oop/pom-example/pages/LoginPage');
const { InventoryPage } = require('../../../phase-5-oop/pom-example/pages/InventoryPage');
const { CartPage } = require('../../../phase-5-oop/pom-example/pages/CartPage');

// STEP 1: load the JSON test data and pick the environment
//   const data = require('../data/scenarios.json');
//   const envName = process.env.TEST_ENV ?? 'qa';
// TODO

// STEP 2: a small helper class
//   class TestHelpers {
//     static #runId = Date.now();             // private static field
//     static get runId() { ... }
//     static assert(condition, message) { if (!condition) throw new Error(message); }
//   }
// TODO

// STEP 3: async function runScenario(scenario) → returns { name, status, durationMs, error? }
//   - const page = createPage(); create LoginPage / InventoryPage / CartPage
//   - await loginPage.open(); await loginPage.login(username, password)  (destructure user!)
//   - if scenario.expectLoginError → check getErrorMessage() with new RegExp(...)
//   - else → addProductsToCart, check header.getCartCount() === expectedCartCount,
//            open the cart and check getItemNames() equals scenario.products
//   - try / catch / finally (measure duration in finally)
// TODO

// STEP 4: async function runSmokeCheck(name) → throws on failure
//   'login page loads'                → open LoginPage, check the login button is visible
//   'inventory shows 4 products'      → log in, check getProductNames().length === 4
//   'cart is reachable without login' → new CartPage(page).open(), check url ends with /cart
// TODO

// STEP 5: main()
//   - for...of over scenarios with await (sequential), print ✅/❌ lines
//   - await Promise.allSettled(smokeChecks.map(runSmokeCheck)) (concurrent), print results
//   - summary with filter / map / reduce (passed, failed, slowest)
//   - write the JSON report to path.join(os.tmpdir(), 'final-project-report.json')
// TODO

async function main() {
  console.log('Final project starter: implement the TODO steps!');
}

main();
