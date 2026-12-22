// =============================================================
// Topic 11: Function Parameters (default & rest)
// Run: node phase-2-functions/11-function-parameters.js
// =============================================================

// --- Step 1: Missing arguments are undefined ----------------------
console.log('--- Missing arguments ---');
function add(a, b) {
  console.log(`  a=${a}, b=${b}`);
  return a + b;
}
console.log('add(5, 3) =', add(5, 3));
console.log('add(5)    =', add(5), '← b is undefined');
console.log('add(1, 2, 3) =', add(1, 2, 3), '← extra argument is ignored');

// --- Step 2: Default parameters -----------------------------------
console.log('\n--- Default parameters ---');
function navigate(path, timeout = 30000, waitUntil = 'load') {
  console.log(`goto ${path} | timeout=${timeout} | waitUntil=${waitUntil}`);
}
navigate('/login');
navigate('/cart', 5000);
navigate('/checkout', undefined, 'networkidle'); // undefined → default is used
navigate('/home', null);                          // null → NOT replaced by default!

// Defaults can use earlier parameters
function createUser(firstName, lastName, email = `${firstName}.${lastName}@test.com`.toLowerCase()) {
  return { firstName, lastName, email };
}
console.log(createUser('John', 'Doe'));
console.log(createUser('Jane', 'Doe', 'custom@mail.com'));

// --- Step 3: Rest parameters --------------------------------------
console.log('\n--- Rest parameters ---');
function sum(...numbers) {          // numbers is a REAL array
  console.log('  numbers =', numbers, '| isArray:', Array.isArray(numbers));
  let total = 0;
  for (const n of numbers) total += n;
  return total;
}
console.log('sum()           =', sum());
console.log('sum(1, 2)       =', sum(1, 2));
console.log('sum(1, 2, 3, 4) =', sum(1, 2, 3, 4));

// Rest must be LAST: regular params first, then the rest
function logTest(testName, status, ...tags) {
  console.log(`[${status}] ${testName}  tags: ${tags.length ? tags.join(', ') : 'none'}`);
}
logTest('Login works', 'PASS', '@smoke', '@regression');
logTest('Logout works', 'PASS');
// function bad(...rest, last) {} // ❌ SyntaxError: Rest parameter must be last

// --- Step 4: Options object (very common Playwright style) --------
// Instead of many positional parameters, pass one object with defaults.
console.log('\n--- Options object ---');
function click(selector, options = {}) {
  const timeout = options.timeout ?? 30000;   // ?? covered in topic 30
  const force = options.force ?? false;
  console.log(`click("${selector}") timeout=${timeout} force=${force}`);
}
click('#login');
click('#login', { timeout: 5000 });
click('#login', { force: true });
// Real Playwright: await page.click('#login', { timeout: 5000, force: true });

// --- Step 5: Parameters are local variables -----------------------
console.log('\n--- Parameters are local copies (for primitives) ---');
function increment(count) {
  count = count + 1;
  return count;
}
let attempts = 1;
console.log('increment(attempts) →', increment(attempts));
console.log('attempts is still   →', attempts);
