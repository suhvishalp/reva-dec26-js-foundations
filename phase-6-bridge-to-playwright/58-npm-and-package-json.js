// =============================================================
// Topic 58: npm, package.json and npx
// Run: node phase-6-bridge-to-playwright/58-npm-and-package-json.js
// =============================================================
const fs = require('node:fs');
const path = require('node:path');

// --- Step 1: package.json is just JSON describing the project ------
const pkgPath = path.join(__dirname, '..', 'package.json');
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));

console.log('--- This repository\'s package.json ---');
console.log('name   :', pkg.name);
console.log('engines:', pkg.engines);
console.log('scripts:');
for (const [name, command] of Object.entries(pkg.scripts)) {
  console.log(`  npm run ${name.padEnd(7)} → ${command}`);
}

// --- Step 2: A typical Playwright project's package.json ------------
console.log('\n--- Typical Playwright package.json ---');
const playwrightPkg = {
  name: 'my-playwright-tests',
  version: '1.0.0',
  type: 'commonjs',
  scripts: {
    test: 'playwright test',
    'test:headed': 'playwright test --headed',
    'test:ui': 'playwright test --ui',
    'test:chromium': 'playwright test --project=chromium',
    report: 'playwright show-report',
  },
  devDependencies: {
    '@playwright/test': '^1.49.0',
    '@types/node': '^22.0.0',
  },
};
console.log(JSON.stringify(playwrightPkg, null, 2));

// --- Step 3: Semantic versioning ------------------------------------
console.log('\n--- Version ranges (semver MAJOR.MINOR.PATCH) ---');
console.table([
  { range: '1.49.0', means: 'exactly 1.49.0' },
  { range: '^1.49.0', means: '>= 1.49.0 and < 2.0.0 (default when you npm install)' },
  { range: '~1.49.0', means: '>= 1.49.0 and < 1.50.0 (patches only)' },
  { range: 'latest', means: 'newest published version' },
]);

// --- Step 4: Commands cheat-sheet -------------------------------------
console.log('--- Commands for next week ---');
console.table([
  { command: 'npm init playwright@latest', does: 'scaffold a new Playwright project' },
  { command: 'npm install', does: 'install all dependencies from package.json' },
  { command: 'npm install -D <pkg>', does: 'add a devDependency' },
  { command: 'npx playwright install', does: 'download Chromium, Firefox, WebKit' },
  { command: 'npx playwright test', does: 'run all tests' },
  { command: 'npx playwright test --headed', does: 'run with a visible browser' },
  { command: 'npx playwright test --ui', does: 'interactive UI mode' },
  { command: 'npx playwright test -g "login"', does: 'run tests whose title matches' },
  { command: 'npx playwright show-report', does: 'open the HTML report' },
  { command: 'npx playwright codegen <url>', does: 'record clicks into test code' },
]);

// --- Step 5: What to commit -----------------------------------------
console.log('--- .gitignore for a Playwright project ---');
console.log(['node_modules/', 'test-results/', 'playwright-report/', 'blob-report/', '.env'].join('\n'));
console.log('\n✅ commit package.json AND package-lock.json');
