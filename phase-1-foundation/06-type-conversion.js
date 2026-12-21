// =============================================================
// Topic 6: Type Conversion & Coercion, == vs ===, truthy/falsy
// Run: node phase-1-foundation/06-type-conversion.js
// =============================================================

// --- Step 1: Explicit conversion → String ------------------------
console.log('--- To String ---');
console.log("String(123)       →", JSON.stringify(String(123)));
console.log("(19.5).toString() →", JSON.stringify((19.5).toString()));
console.log("String(true)      →", JSON.stringify(String(true)));
console.log("String(null)      →", JSON.stringify(String(null)));

// --- Step 2: Explicit conversion → Number ------------------------
console.log('\n--- To Number ---');
console.log("Number('42')        →", Number('42'));
console.log("Number('  42  ')    →", Number('  42  '), '(spaces trimmed)');
console.log("Number('')          →", Number(''), '← careful!');
console.log("Number('42px')      →", Number('42px'), '(whole string must be numeric)');
console.log("parseInt('42px')    →", parseInt('42px'), '(reads until non-digit)');
console.log("parseFloat('19.99 USD') →", parseFloat('19.99 USD'));
console.log("parseInt('3.99')    →", parseInt('3.99'), '(drops decimals)');
console.log("Number(true)        →", Number(true));
console.log("+'7'                →", +'7', '(unary plus shortcut)');

// --- Step 3: Explicit conversion → Boolean -----------------------
console.log('\n--- To Boolean ---');
console.log("Boolean('admin') →", Boolean('admin'));
console.log("Boolean('')      →", Boolean(''));
console.log("Boolean(0)       →", Boolean(0));
console.log("!!'text'         →", !!'text', '(double-NOT shortcut)');

// --- Step 4: Implicit coercion (JS converts silently) ------------
console.log('\n--- Implicit coercion ---');
console.log("'5' + 2   →", '5' + 2, "  (+ with a string = concatenation)");
console.log("'5' - 2   →", '5' - 2, "   (- forces number)");
console.log("'5' * '2' →", '5' * '2');
console.log("true + 1  →", true + 1);
console.log("'Total: ' + 10 + 5 →", 'Total: ' + 10 + 5, '← left to right!');
console.log("'Total: ' + (10 + 5) →", 'Total: ' + (10 + 5));

// --- Step 5: == vs === --------------------------------------------
console.log('\n--- == vs === ---');
const cases = [
  [5, '5'],
  [0, false],
  ['', false],
  [null, undefined],
  [null, 0],
];
for (const [a, b] of cases) {
  console.log(
    `${JSON.stringify(a)} == ${JSON.stringify(b)}`.padEnd(22),
    String(a == b).padEnd(6),
    '| ===', a === b
  );
}
console.log('👉 Always use === (Playwright expect().toBe() is strict too)');

// --- Step 6: Truthy and falsy -------------------------------------
console.log('\n--- The 8 falsy values ---');
const falsyValues = [false, 0, -0, 0n, '', null, undefined, NaN];
for (const value of falsyValues) {
  console.log(String(value).padEnd(10), '→', value ? 'truthy' : 'falsy');
}

console.log('\n--- Surprising truthy values ---');
const surprising = ['0', 'false', ' ', [], {}];
for (const value of surprising) {
  console.log(JSON.stringify(value).padEnd(10), '→', value ? 'truthy' : 'falsy');
}

// --- Step 7: Playwright-style example: validating price text -----
console.log('\n--- Playwright preview: price text from the page ---');
const priceText = '$1,299.99';                     // what textContent() returns
const cleaned = priceText.replace('$', '').replace(',', '');
const price = parseFloat(cleaned);
console.log('Raw text:', priceText, '→ cleaned:', cleaned, '→ number:', price);
console.log('Is price > 1000?', price > 1000);

const cartBadge = '3';                            // badge text
console.log("cartBadge === 3         →", cartBadge === 3);
console.log("Number(cartBadge) === 3 →", Number(cartBadge) === 3);

// Empty text check (truthy/falsy in action)
const errorText = '';
if (!errorText) {
  console.log('No error message displayed ✅');
}
