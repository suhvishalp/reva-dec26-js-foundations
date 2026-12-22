// =============================================================
// fake-page.js: a tiny SIMULATED Playwright page (no browser needed)
// -------------------------------------------------------------
// Every method returns a Promise and takes real time, like real Playwright.
// Used by the Phase 4 examples so you can see async behaviour.
//
// The "app" behind it: a login form.
//   valid credentials → username 'admin', password 'admin123'
//   after login, '.welcome' shows 'Welcome, admin!'
// =============================================================

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function createFakePage({ verbose = true, speed = 1 } = {}) {
  const state = {
    url: 'about:blank',
    loaded: false,
    fields: {},
    loggedIn: false,
    closed: false,
  };

  const log = (...args) => verbose && console.log('   [browser]', ...args);

  function ensureOpen(action) {
    if (state.closed) {
      throw new Error(`${action}: Target page, context or browser has been closed`);
    }
  }

  function ensureLoaded(action, selector) {
    if (!state.loaded) {
      throw new Error(`${action}: waiting for locator('${selector}') failed, page has not loaded yet`);
    }
  }

  const page = {
    state,

    async goto(url) {
      ensureOpen('page.goto');
      log(`navigating to ${url} ...`);
      state.loaded = false;
      await sleep(300 * speed);
      ensureOpen('page.goto');
      state.url = url;
      state.loaded = true;
      log(`loaded ${url}`);
    },

    url() {
      return state.url;
    },

    async title() {
      ensureOpen('page.title');
      await sleep(20 * speed);
      return state.loggedIn ? 'Dashboard' : state.loaded ? 'Login' : '';
    },

    locator(selector) {
      return {
        selector,

        async fill(value) {
          ensureOpen('locator.fill');
          ensureLoaded('locator.fill', selector);
          log(`typing "${value}" into ${selector} ...`);
          await sleep(150 * speed);
          ensureOpen('locator.fill');
          state.fields[selector] = value;
        },

        async click() {
          ensureOpen('locator.click');
          ensureLoaded('locator.click', selector);
          log(`clicking ${selector} ...`);
          await sleep(100 * speed);
          ensureOpen('locator.click');
          if (selector === '#login') {
            const user = state.fields['#username'] ?? '';
            const pass = state.fields['#password'] ?? '';
            state.loggedIn = user === 'admin' && pass === 'admin123';
            if (state.loggedIn) state.url = '/dashboard';
            log(state.loggedIn ? 'login successful ✅' : `login FAILED (username="${user}", password="${pass}")`);
          }
        },

        async textContent() {
          ensureOpen('locator.textContent');
          await sleep(50 * speed);
          if (selector === '.welcome') return state.loggedIn ? 'Welcome, admin!' : '';
          if (selector === '.error') return !state.loggedIn && state.loaded ? 'Invalid credentials' : '';
          return state.fields[selector] ?? '';
        },

        async isVisible() {
          ensureOpen('locator.isVisible');
          await sleep(30 * speed);
          if (selector === '.welcome') return state.loggedIn;
          return state.loaded;
        },
      };
    },

    async close() {
      state.closed = true;
      log('page closed');
    },
  };

  return page;
}

// A simplified test runner: creates a page, runs your async test function
// with { page }, then closes the page (just like Playwright does).
async function runTest(title, testFn, options = {}) {
  const page = createFakePage(options);
  console.log(`\n▶ ${title}`);
  const start = Date.now();
  try {
    await testFn({ page });
    console.log(`✅ PASSED: ${title} (${Date.now() - start}ms)`);
  } catch (error) {
    console.log(`❌ FAILED: ${title}: ${error.message}`);
  } finally {
    await page.close();
  }
}

// A minimal async web-first assertion (like expect(locator).toHaveText())
async function expectText(locator, expected) {
  const actual = await locator.textContent();
  if (actual !== expected) {
    throw new Error(`expect(${locator.selector}).toHaveText("${expected}"): received "${actual}"`);
  }
}

module.exports = { createFakePage, runTest, expectText, sleep };
