// =============================================================
// Topic 2: Development Environment
// Run: node phase-1-foundation/02-dev-environment.js
// Try:  node phase-1-foundation/02-dev-environment.js chromium --headed
// =============================================================

// --- Step 1: How a .js file is executed --------------------------
// 1. You type `node file.js` in the terminal
// 2. Node reads the file from top to bottom
// 3. V8 compiles and runs each statement
// 4. Output appears in the terminal
console.log('Step 1: This file is being executed by Node.js');

// --- Step 2: Where am I? -----------------------------------------
console.log('\n--- File & folder info ---');
console.log('Current file  :', __filename);
console.log('Current folder:', __dirname);
console.log('Terminal cwd  :', process.cwd());

// --- Step 3: Command-line arguments ------------------------------
// process.argv = [pathToNode, pathToFile, ...yourArguments]
// Playwright CLI uses arguments the same way: npx playwright test --headed --project=chromium
console.log('\n--- Command-line arguments ---');
const args = process.argv.slice(2);
console.log('Arguments you passed:', args.length ? args : '(none)');

// --- Step 4: Environment variables -------------------------------
// Real projects keep secrets/config in environment variables, not in code.
// Try running:   BROWSER=firefox node phase-1-foundation/02-dev-environment.js
console.log('\n--- Environment variables ---');
console.log('BROWSER =', process.env.BROWSER || '(not set, defaulting to chromium)');
console.log('CI      =', process.env.CI || '(not set, running locally)');

// --- Step 5: Useful console methods ------------------------------
console.log('\n--- console methods ---');
console.info('console.info  → informational message');
console.warn('console.warn  → warning message');
console.error('console.error → error message (goes to stderr)');

console.table([
  { tool: 'node', purpose: 'runs JavaScript files' },
  { tool: 'npm', purpose: 'installs packages (like @playwright/test)' },
  { tool: 'npx', purpose: 'runs package commands (npx playwright test)' },
]);

// Measure how long something takes (handy for slow test steps)
console.time('loop');
let sum = 0;
for (let i = 0; i < 1_000_000; i++) sum += i;
console.timeEnd('loop');

// --- Step 6: The REPL --------------------------------------------
// Type `node` with no file to start an interactive prompt. Try:
//   > 2 + 2
//   > 'admin'.toUpperCase()
//   > .exit
