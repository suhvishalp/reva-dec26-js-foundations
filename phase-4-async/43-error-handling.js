// =============================================================
// Topic 43: Error Handling: try, catch, finally, throw, Error
// Run: node phase-4-async/43-error-handling.js
// =============================================================

// --- Step 1: An uncaught error stops the program ---------------
// const user = undefined;
// user.name;   // ❌ TypeError, and everything after it would never run

// --- Step 2: try / catch ---------------------------------------------
console.log('--- try / catch ---');
try {
  const user = undefined;
  console.log(user.name);               // throws TypeError
  console.log('never printed');
} catch (error) {
  console.log('  name   :', error.name);
  console.log('  message:', error.message);
}
console.log('  program continues ✅');

// --- Step 3: finally ALWAYS runs ----------------------------------------
console.log('\n--- finally ---');
function runStep(shouldFail) {
  try {
    console.log(`  running step (shouldFail=${shouldFail})`);
    if (shouldFail) throw new Error('step failed');
    return 'step passed';
  } catch (error) {
    return `handled: ${error.message}`;
  } finally {
    console.log('  🧹 finally: cleanup runs (even after return!)');
  }
}
console.log(' ', runStep(false));
console.log(' ', runStep(true));

// --- Step 4: throw your own errors -------------------------------
console.log('\n--- throw ---');
function expectToBe(actual, expected) {
  if (actual !== expected) {
    throw new Error(`Expected: ${JSON.stringify(expected)}\nReceived: ${JSON.stringify(actual)}`);
  }
}
try {
  expectToBe('Swag Labs', 'Swag Labs');
  console.log('  assertion 1 passed');
  expectToBe('Products', 'Inventory');
  console.log('  never printed');
} catch (error) {
  console.log('  assertion failed:\n' + error.message.replace(/^/gm, '    '));
}

// ⚠️ Throw Error objects, not strings (strings have no stack trace)
try { throw 'just a string'; } catch (e) { console.log('  string thrown, e.stack =', e.stack); }

// --- Step 5: Built-in error types ------------------------------------
console.log('\n--- Built-in error types ---');
const errorExamples = [
  () => undefined.click(),                 // TypeError
  () => notDefinedVariable,                // ReferenceError
  () => JSON.parse('{bad json}'),          // SyntaxError
  () => new Array(-1),                     // RangeError
];
for (const fn of errorExamples) {
  try { fn(); } catch (e) { console.log(`  ${e.name.padEnd(15)} ${e.message}`); }
}

// Checking the type with instanceof
try {
  JSON.parse('nope');
} catch (error) {
  if (error instanceof SyntaxError) console.log('  → instanceof SyntaxError: invalid JSON');
}

// --- Step 6: Custom error classes -------------------------------------
console.log('\n--- Custom errors ---');
class ElementNotFoundError extends Error {
  constructor(selector, timeout) {
    super(`Element "${selector}" not found after ${timeout}ms`);
    this.name = 'ElementNotFoundError';
    this.selector = selector;
  }
}
function findElement(selector) {
  if (selector !== '#login') throw new ElementNotFoundError(selector, 5000);
  return { selector };
}
try {
  findElement('#checkout');
} catch (error) {
  console.log(`  ${error.name}: ${error.message}`);
  console.log('  selector property:', error.selector);
  console.log('  instanceof Error?', error instanceof Error);
}

// --- Step 7: Re-throwing: handle what you can, pass on the rest --------
console.log('\n--- Re-throw ---');
function closeCookieBanner(bannerExists) {
  try {
    if (!bannerExists) throw new ElementNotFoundError('#cookie-banner', 1000);
    console.log('  banner closed');
  } catch (error) {
    if (error instanceof ElementNotFoundError) {
      console.log('  no banner, that is fine, continuing');
      return;
    }
    throw error;                          // unexpected errors bubble up
  }
}
closeCookieBanner(true);
closeCookieBanner(false);

// --- Step 8: 🎭 Don't swallow assertion errors! -----------------------
console.log('\n--- Anti-pattern: swallowing failures ---');
function badTest() {
  try {
    expectToBe('Error page', 'Dashboard');
  } catch (e) {
    console.log('  (error hidden in a catch, test will be reported as PASSED 😱)');
  }
}
badTest();
console.log('  👉 Let assertion errors propagate so the test runner marks the test FAILED.');
