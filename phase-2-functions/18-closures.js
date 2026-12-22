// =============================================================
// Topic 18: Closures
// Run: node phase-2-functions/18-closures.js
// =============================================================

// --- Step 1: Lexical scope reminder --------------------------------
// "Lexical" = based on WHERE the code is written.
// An inner function can see variables from the function around it.
console.log('--- Lexical scope ---');
function outer() {
  const message = 'I am from outer';
  function inner() {
    console.log('inner reads:', message);
  }
  inner();
}
outer();

// --- Step 2: A closure keeps access AFTER the outer function returns ---
console.log('\n--- Closure ---');
function createCounter() {
  let count = 0;                    // lives on after createCounter returns
  return function increment() {
    count++;
    return count;
  };
}
const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3

// Each call to createCounter creates a NEW, independent closure
const otherCounter = createCounter();
console.log('otherCounter():', otherCounter(), '← independent, starts at 1');

// --- Step 3: Private state (encapsulation without classes) ---------
console.log('\n--- Private state ---');
function createTestResults() {
  const results = [];               // can't be touched from outside
  return {
    pass: (name) => results.push({ name, status: 'PASS' }),
    fail: (name) => results.push({ name, status: 'FAIL' }),
    summary: () => {
      const passed = results.filter((r) => r.status === 'PASS').length;
      return `${passed}/${results.length} passed`;
    },
  };
}
const tracker = createTestResults();
tracker.pass('login');
tracker.pass('search');
tracker.fail('checkout');
console.log(tracker.summary());
console.log('tracker.results =', tracker.results, '(hidden!)');

// --- Step 4: 🎭 Unique test data generator ---------------------------
console.log('\n--- Unique test data ---');
function createEmailGenerator(domain = 'test.com') {
  let id = 0;
  const runId = 'run42';            // in real tests: Date.now()
  return () => {
    id++;
    return `user_${runId}_${id}@${domain}`;
  };
}
const nextEmail = createEmailGenerator();
console.log(nextEmail());
console.log(nextEmail());
console.log(nextEmail());

// --- Step 5: Function factories --------------------------------------
console.log('\n--- Function factories ---');
function createUrlBuilder(baseUrl) {
  return (path) => `${baseUrl}${path}`;
}
const qaUrl = createUrlBuilder('https://qa.shop.com');
const prodUrl = createUrlBuilder('https://shop.com');
console.log(qaUrl('/login'));
console.log(prodUrl('/login'));

// --- Step 6: Closures in callbacks (you'll do this in every test) ---
console.log('\n--- Closures in callbacks ---');
const BASE_URL = 'https://shop.com';
const expectedTitle = 'Swag Labs';
function test(title, fn) {
  fn();
}
test('home page', () => {
  // This callback "closes over" BASE_URL and expectedTitle
  console.log(`goto ${BASE_URL} and expect title "${expectedTitle}"`);
});

// --- Step 7: Classic gotcha: var in loops ---------------------------
console.log('\n--- var vs let in loops with delayed callbacks ---');
for (var i = 1; i <= 3; i++) {
  setTimeout(() => console.log('var i →', i), 0);   // 4, 4, 4 (one shared i)
}
for (let j = 1; j <= 3; j++) {
  setTimeout(() => console.log('let j →', j), 0);   // 1, 2, 3 (new j each loop)
}
