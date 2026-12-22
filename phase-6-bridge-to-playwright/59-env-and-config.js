// =============================================================
// Topic 59: Environment Variables & Configuration
// Run:      node phase-6-bridge-to-playwright/59-env-and-config.js
// Try:      TEST_ENV=prod HEADED=true node phase-6-bridge-to-playwright/59-env-and-config.js
// =============================================================

// --- Step 1: Reading environment variables ------------------------
// process.env is an object of strings set OUTSIDE your code.
console.log('--- process.env ---');
console.log('HOME/USERPROFILE set?', Boolean(process.env.HOME || process.env.USERPROFILE));
console.log('TEST_ENV =', process.env.TEST_ENV ?? '(not set)');

// ⚠️ Values are ALWAYS strings (or undefined)
process.env.DEMO_FLAG = 'false';
console.log("process.env.DEMO_FLAG = 'false' → truthy?", Boolean(process.env.DEMO_FLAG), '← the string "false" is truthy!');
const demoFlag = process.env.DEMO_FLAG === 'true';
console.log('correct boolean parse →', demoFlag);

// --- Step 2: An environment config map -------------------------------
console.log('\n--- Environment config ---');
const ENVIRONMENTS = {
  dev: { baseURL: 'http://localhost:3000', apiURL: 'http://localhost:4000' },
  qa: { baseURL: 'https://qa.shop.com', apiURL: 'https://qa-api.shop.com' },
  prod: { baseURL: 'https://shop.com', apiURL: 'https://api.shop.com' },
};

const envName = process.env.TEST_ENV ?? 'qa';
const env = ENVIRONMENTS[envName];
if (!env) {
  throw new Error(`Unknown TEST_ENV "${envName}". Use one of: ${Object.keys(ENVIRONMENTS).join(', ')}`);
}

const config = {
  env: envName,
  ...env,
  headless: process.env.HEADED !== 'true',
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  timeout: Number(process.env.TIMEOUT ?? 30000),
};
console.log(config);

// --- Step 3: Required secrets ------------------------------------------
console.log('\n--- Required secrets ---');
function requireEnv(name, fallbackForDemo) {
  const value = process.env[name] ?? fallbackForDemo;
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}
const password = requireEnv('TEST_PASSWORD', 'demo-only-password'); // real code: no fallback!
console.log('password loaded:', '*'.repeat(password.length), '(never log real secrets)');

// --- Step 4: .env files ------------------------------------------------
console.log('\n--- .env files ---');
console.log('A .env file (in .gitignore!) might contain:');
console.log('  TEST_ENV=qa\n  TEST_USERNAME=standard_user\n  TEST_PASSWORD=secret_sauce');
console.log('Load it with:  node --env-file=.env script.js   (built into Node 20.6+)');
console.log('or the dotenv package:  require("dotenv").config()');

// --- Step 5: 🎭 How playwright.config.js uses this ----------------------
console.log('\n--- playwright.config.js (excerpt) ---');
console.log(`module.exports = defineConfig({
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  use: {
    baseURL: process.env.BASE_URL ?? '${config.baseURL}',
    headless: process.env.HEADED !== 'true',
  },
});`);
