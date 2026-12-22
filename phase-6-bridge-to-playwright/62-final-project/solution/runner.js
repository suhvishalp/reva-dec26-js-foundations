// =============================================================
// 🏁 Final Project: SOLUTION
// Run: node phase-6-bridge-to-playwright/62-final-project/solution/runner.js
// Try: TEST_ENV=prod node phase-6-bridge-to-playwright/62-final-project/solution/runner.js
// =============================================================
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const { createPage } = require('../../../phase-5-oop/pom-example/fake-browser');
const { LoginPage } = require('../../../phase-5-oop/pom-example/pages/LoginPage');
const { InventoryPage } = require('../../../phase-5-oop/pom-example/pages/InventoryPage');
const { CartPage } = require('../../../phase-5-oop/pom-example/pages/CartPage');

// ---------- STEP 1: test data + environment (31, 59) ----------
const data = require('../data/scenarios.json');
const envName = process.env.TEST_ENV ?? 'qa';
const env = data.environments[envName];
if (!env) throw new Error(`Unknown TEST_ENV "${envName}"`);

// ---------- STEP 2: helper class (53, 54) ----------
class TestHelpers {
  static #runId = Date.now().toString(36);

  static get runId() {
    return TestHelpers.#runId;
  }

  static assert(condition, message) {
    if (!condition) throw new Error(message);
  }

  static sameList(a, b) {
    return a.length === b.length && a.every((item, i) => item === b[i]);
  }
}

// ---------- STEP 3: one scenario (27, 42, 43, 32) ----------
async function runScenario(scenario) {
  const { name, user: { username, password }, products, expectedCartCount, expectLoginError } = scenario;
  const start = Date.now();
  const result = { name, status: 'passed' };

  try {
    const page = createPage();
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await loginPage.open();
    await loginPage.login(username, password);

    if (expectLoginError) {
      const message = await loginPage.getErrorMessage();
      TestHelpers.assert(new RegExp(expectLoginError, 'i').test(message), `expected error /${expectLoginError}/, got "${message}"`);
      return result;
    }

    await inventoryPage.addProductsToCart(products);
    const count = await inventoryPage.header.getCartCount();
    TestHelpers.assert(count === expectedCartCount, `expected cart count ${expectedCartCount}, got ${count}`);

    await inventoryPage.header.openCart();
    const names = await cartPage.getItemNames();
    TestHelpers.assert(TestHelpers.sameList(names, products), `cart items ${JSON.stringify(names)} != ${JSON.stringify(products)}`);
    return result;
  } catch (error) {
    result.status = 'failed';
    result.error = error.message;
    return result;
  } finally {
    result.durationMs = Date.now() - start;   // runs before the value is returned
  }
}

// ---------- STEP 4: smoke checks (each with its own page) ----------
async function runSmokeCheck(name) {
  const page = createPage();
  const loginPage = new LoginPage(page);

  switch (name) {
    case 'login page loads':
      await loginPage.open();
      TestHelpers.assert(await loginPage.loginButton.isVisible(), 'login button not visible');
      break;
    case 'inventory shows 4 products': {
      await loginPage.open();
      await loginPage.login('standard_user', 'secret_sauce');
      const names = await new InventoryPage(page).getProductNames();
      TestHelpers.assert(names.length === 4, `expected 4 products, got ${names.length}`);
      break;
    }
    case 'cart is reachable without login': {
      const cartPage = new CartPage(page);
      await cartPage.open();
      TestHelpers.assert(cartPage.currentUrl().endsWith('/cart'), `redirected to ${cartPage.currentUrl()}`);
      break;
    }
    default:
      throw new Error(`Unknown smoke check: ${name}`);
  }
  return name;
}

// ---------- STEP 5: main (25, 45, 46, 26, 31) ----------
async function main() {
  console.log(`Environment: ${env.name} | run ${TestHelpers.runId}\n`);

  // Sequential scenarios
  const results = [];
  for (const scenario of data.scenarios) {
    const result = await runScenario(scenario);
    results.push(result);
    const label = `▶ ${result.name} `.padEnd(44, '.');
    const slow = result.durationMs > env.slowMs ? ' 🐢 slow' : '';
    console.log(result.status === 'passed' ? `${label} ✅ (${result.durationMs}ms)${slow}` : `${label} ❌ ${result.error}`);
  }

  // Concurrent smoke checks
  console.log('\nSmoke checks (concurrent):');
  const smokeStart = Date.now();
  const settled = await Promise.allSettled(data.smokeChecks.map(runSmokeCheck));
  settled.forEach((outcome, i) => {
    const name = data.smokeChecks[i];
    console.log(outcome.status === 'fulfilled' ? `  ✅ ${name}` : `  ❌ ${name}: ${outcome.reason.message}`);
  });
  console.log(`  (all ${settled.length} ran together in ${Date.now() - smokeStart}ms)`);

  // Summary
  const passed = results.filter((r) => r.status === 'passed').length;
  const failedNames = results.filter((r) => r.status === 'failed').map((r) => r.name);
  const slowest = results.reduce((max, r) => (r.durationMs > max.durationMs ? r : max));
  console.log(`\nSummary: ${passed} passed, ${failedNames.length} failed | slowest: ${slowest.name} (${slowest.durationMs}ms)`);
  if (failedNames.length) console.log('Failed:', failedNames);

  // JSON report
  const report = {
    runId: TestHelpers.runId,
    environment: envName,
    finishedAt: new Date().toISOString(),
    results,
    smokeChecks: settled.map((o, i) => ({ name: data.smokeChecks[i], status: o.status, error: o.reason?.message })),
  };
  const reportPath = path.join(os.tmpdir(), 'final-project-report.json');
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
  console.log(`Report written to ${reportPath}`);
}

main();
