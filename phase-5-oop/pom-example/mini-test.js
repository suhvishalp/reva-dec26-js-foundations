// =============================================================
// mini-test.js: a tiny imitation of @playwright/test
// test(), test.describe(), test.beforeEach(), expect(), run()
// Built ONLY from JavaScript you've learned in Phases 1–5.
// =============================================================
const { createPage } = require('./fake-browser');

const tests = [];
const beforeEachHooks = [];
let currentSuite = '';

function test(title, fn) {
  tests.push({ title: currentSuite ? `${currentSuite} › ${title}` : title, fn });
}
test.describe = (name, fn) => {
  currentSuite = name;
  fn();                       // registers the tests inside
  currentSuite = '';
};
test.beforeEach = (fn) => beforeEachHooks.push(fn);

// expect(actual).toBe(expected), etc. Each matcher throws on failure.
function expect(actual) {
  const fail = (msg) => {
    throw new Error(msg);
  };
  return {
    toBe: (expected) => actual === expected || fail(`expected ${JSON.stringify(expected)}, received ${JSON.stringify(actual)}`),
    toEqual: (expected) =>
      JSON.stringify(actual) === JSON.stringify(expected) ||
      fail(`expected ${JSON.stringify(expected)}, received ${JSON.stringify(actual)}`),
    toContain: (item) => actual.includes(item) || fail(`expected ${JSON.stringify(actual)} to contain ${JSON.stringify(item)}`),
    toMatch: (regex) => regex.test(actual) || fail(`expected "${actual}" to match ${regex}`),
    toBeGreaterThan: (n) => actual > n || fail(`expected ${actual} > ${n}`),
  };
}

async function run() {
  let passed = 0;
  for (const { title, fn } of tests) {
    const page = createPage();              // fresh page per test = isolation
    const fixtures = { page };
    const start = Date.now();
    try {
      for (const hook of beforeEachHooks) await hook(fixtures);
      await fn(fixtures);                   // your async ({ page }) => {...}
      passed++;
      console.log(`  ✅ ${title} (${Date.now() - start}ms)`);
    } catch (error) {
      console.log(`  ❌ ${title}\n       ${error.message}`);
    }
  }
  console.log(`\n  ${passed} passed, ${tests.length - passed} failed`);
}

module.exports = { test, expect, run };
