// =============================================================
// Topic 1: Introduction to JavaScript
// Run: node phase-1-foundation/01-introduction.js
// =============================================================

// --- Step 1: Your first JavaScript statement ---------------------
// console.log() prints a value to the terminal.
console.log('Hello from JavaScript!');

// --- Step 2: Which runtime am I in? ------------------------------
// Node.js gives us the global `process` object. A browser does not.
// A browser gives us `window` and `document`. Node does not.
console.log('\n--- Runtime check ---');
console.log('typeof process  :', typeof process);   // 'object' in Node
console.log('typeof window   :', typeof window);    // 'undefined' in Node
console.log('typeof document :', typeof document);  // 'undefined' in Node

// --- Step 3: Information about the Node.js runtime ----------------
console.log('\n--- Node.js runtime info ---');
console.log('Node version      :', process.version);
console.log('V8 engine version :', process.versions.v8); // the same engine Chrome uses
console.log('Operating system  :', process.platform);

// --- Step 4: Why this matters for Playwright ----------------------
// Your TEST code runs here in Node.js. Playwright sends commands to the
// browser for you, which is why we write:
//     await page.locator('#username').fill('admin')
// instead of:
//     document.querySelector('#username').value = 'admin'   // no `document` in Node!
console.log('\n--- Playwright context ---');
const playwrightBrowsers = ['chromium (V8)', 'firefox (SpiderMonkey)', 'webkit (JavaScriptCore)'];
console.log('Playwright can drive:', playwrightBrowsers.join(', '));

// --- Step 5: Statements, comments and semicolons ------------------
// Single-line comment
/*
  Multi-line comment.
  Semicolons are optional in JS, but most teams use them consistently.
*/
const course = 'JavaScript for Playwright';
console.log(`\nWelcome to ${course}!`);
