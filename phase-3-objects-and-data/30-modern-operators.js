// =============================================================
// Topic 30: Modern Operators: optional chaining ?. and nullish ??
// Run: node phase-3-objects-and-data/30-modern-operators.js
// =============================================================

// A typical API response where some data may be missing
const response = {
  status: 200,
  data: {
    user: { id: 1, name: 'admin', settings: { theme: 'dark', notifications: 0 } },
    orders: [{ id: 'ORD-1', total: 49.99 }],
  },
};
const emptyResponse = { status: 404, data: null };

// --- Step 1: The problem ------------------------------------------
console.log('--- The problem ---');
try {
  console.log(emptyResponse.data.user.name);
} catch (error) {
  console.log(`${error.name}: ${error.message}`);
}

// Old fix: long && chains
const oldWay = emptyResponse.data && emptyResponse.data.user && emptyResponse.data.user.name;
console.log('old && chain result:', oldWay);

// --- Step 2: Optional chaining ?. ---------------------------------
console.log('\n--- Optional chaining ---');
console.log('response.data?.user?.name      :', response.data?.user?.name);
console.log('emptyResponse.data?.user?.name :', emptyResponse.data?.user?.name, '(no crash)');

// With arrays (?.[index]) and bracket keys
console.log('first order id                 :', response.data?.orders?.[0]?.id);
console.log('missing order (index 5)        :', response.data?.orders?.[5]?.id);
const key = 'theme';
console.log('dynamic key                    :', response.data?.user?.settings?.[key]);

// With method calls ?.()
const hooks = { onSuccess: () => 'success hook ran' };
console.log('hooks.onSuccess?.()            :', hooks.onSuccess?.());
console.log('hooks.onFailure?.()            :', hooks.onFailure?.(), '(method missing, skipped)');

// --- Step 3: Nullish coalescing ?? -----------------------------------
console.log('\n--- Nullish coalescing ---');
console.log("null ?? 'default'      :", null ?? 'default');
console.log("undefined ?? 'default' :", undefined ?? 'default');
console.log("0 ?? 'default'         :", 0 ?? 'default', '(0 is kept)');
console.log("'' ?? 'default'        :", '' ?? 'default', '(empty string is kept)');
console.log("false ?? 'default'     :", false ?? 'default');

// --- Step 4: ?? vs || (important difference!) ---------------------
console.log('\n--- ?? vs || ---');
const config = { retries: 0, headless: false, baseURL: '' };

console.log('retries  || 2      :', config.retries || 2, '← ❌ 0 replaced!');
console.log('retries  ?? 2      :', config.retries ?? 2, '← ✅ 0 kept');
console.log('headless || true   :', config.headless || true, '← ❌ false replaced!');
console.log('headless ?? true   :', config.headless ?? true, '← ✅ false kept');
console.log('timeout  ?? 30000  :', config.timeout ?? 30000, '(undefined → default)');

// --- Step 5: Combining ?. and ?? -----------------------------------
console.log('\n--- ?. + ?? together ---');
const theme = emptyResponse.data?.user?.settings?.theme ?? 'light';
const notifications = response.data?.user?.settings?.notifications ?? 5;
console.log('theme (missing → light):', theme);
console.log('notifications (0 kept) :', notifications);

// --- Step 6: Logical assignment operators --------------------------
console.log('\n--- ??=  ||=  &&= ---');
const options = { timeout: undefined, retries: 0, name: '' };
options.timeout ??= 30000;     // assign only if null/undefined
options.retries ??= 3;         // stays 0
options.name ||= 'unnamed';    // assign if falsy
console.log(options);

// --- Step 7: 🎭 Playwright-style usage ---------------------------------
console.log('\n--- Playwright-style config ---');
const env = { CI: undefined, WORKERS: undefined, BASE_URL: undefined }; // pretend process.env
const playwrightConfig = {
  retries: env.CI ? 2 : 0,
  workers: Number(env.WORKERS ?? 4),
  use: { baseURL: env.BASE_URL ?? 'https://www.saucedemo.com' },
};
console.log(playwrightConfig);

// Reading an API response safely
const loginBody = { data: { token: 'abc123' } };       // await response.json()
const authToken = loginBody?.data?.token ?? 'NO_TOKEN';
console.log('token:', authToken);
