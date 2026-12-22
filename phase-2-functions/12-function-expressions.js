// =============================================================
// Topic 12: Function Expressions (named & anonymous)
// Run: node phase-2-functions/12-function-expressions.js
// =============================================================

// --- Step 1: Function declaration (for comparison) ---------------
function addDeclaration(a, b) {
  return a + b;
}

// --- Step 2: Anonymous function expression ------------------------
// The function itself has no name; the VARIABLE holds it.
const addExpression = function (a, b) {
  return a + b;
};

// --- Step 3: Named function expression ----------------------------
// The inner name is only visible inside the function (good for recursion
// and clearer stack traces when something fails).
const factorial = function fact(n) {
  return n <= 1 ? 1 : n * fact(n - 1);
};

console.log('--- All three work the same way when called ---');
console.log('addDeclaration(2, 3) =', addDeclaration(2, 3));
console.log('addExpression(2, 3)  =', addExpression(2, 3));
console.log('factorial(5)         =', factorial(5));

// --- Step 4: The .name property ---------------------------------
console.log('\n--- .name property ---');
console.log('addDeclaration.name :', addDeclaration.name);
console.log('addExpression.name  :', addExpression.name, '(inferred from the variable)');
console.log('factorial.name      :', factorial.name, '(the inner name)');

// --- Step 5: Anonymous functions passed directly ------------------
console.log('\n--- Anonymous functions as arguments ---');
const browsers = ['chromium', 'firefox', 'webkit'];
browsers.forEach(function (browser, index) {
  console.log(`${index + 1}. ${browser}`);
});

// --- Step 6: Why named functions help when debugging --------------
console.log('\n--- Stack traces ---');
const failingStep = function clickCheckoutButton() {
  throw new Error('Element not found');
};
try {
  failingStep();
} catch (error) {
  // The stack trace mentions "clickCheckoutButton", which is easy to find
  console.log(error.stack.split('\n').slice(0, 2).join('\n'));
}

// --- Step 7: Expressions can be chosen at runtime ----------------
console.log('\n--- Choosing a function at runtime ---');
const isCI = false;
const logger = isCI
  ? function (msg) { console.log(`[CI] ${msg}`); }
  : function (msg) { console.log(`[LOCAL] ${msg}`); };
logger('Starting tests');

// --- Step 8: Immediately Invoked Function Expression (IIFE) -------
// Runs once, right away. Common in older code to create a private scope.
(function () {
  const secret = 'only visible in here';
  console.log('\nIIFE ran:', secret);
})();
