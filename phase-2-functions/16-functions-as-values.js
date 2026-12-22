// =============================================================
// Topic 16: Functions as Values (first-class functions)
// Run: node phase-2-functions/16-functions-as-values.js
// =============================================================

// --- Step 1: Assigning a function to a variable ------------------
console.log('--- Assigning ---');
function sayHello() {
  return 'Hello!';
}
const greetFn = sayHello;          // no () → we copy the FUNCTION, not its result
console.log('greetFn() →', greetFn());
console.log('same function?', greetFn === sayHello);

// --- Step 2: Storing functions in objects and arrays ---------------
console.log('\n--- Storing in objects & arrays ---');
const actions = {
  click: (selector) => `clicked ${selector}`,
  fill: (selector, value) => `filled ${selector} with "${value}"`,
};
console.log(actions.click('#login'));
console.log(actions['fill']('#username', 'admin'));

const steps = [
  () => 'open browser',
  () => 'navigate to login',
  () => 'enter credentials',
];
steps.forEach((step, i) => console.log(`Step ${i + 1}: ${step()}`));

// Look-up table instead of a long switch
const validators = {
  email: (v) => v.includes('@'),
  zip: (v) => /^\d{5}$/.test(v),
  required: (v) => v.trim().length > 0,
};
console.log('email valid?', validators.email('a@b.com'));
console.log('zip valid?  ', validators.zip('1234'));

// --- Step 3: Passing functions as arguments ------------------------
console.log('\n--- Passing as arguments ---');
function runTwice(fn) {
  fn();
  fn();
}
runTwice(() => console.log('  hi!'));

function measure(label, fn) {
  const start = Date.now();
  const result = fn();
  console.log(`  ${label} took ${Date.now() - start}ms → ${result}`);
}
measure('sum to 1e6', () => {
  let s = 0;
  for (let i = 0; i < 1e6; i++) s += i;
  return s;
});

// ⚠️ Classic mistake: passing the RESULT instead of the function
function logMessage() {
  console.log('  logMessage called');
  return 'done';
}
console.log('Passing logMessage (correct):');
runTwice(logMessage);
console.log('Passing logMessage() (wrong): it runs once immediately, then runTwice gets a string');
try {
  runTwice(logMessage());
} catch (error) {
  console.log(`  ${error.name}: ${error.message}`);
}

// --- Step 4: Returning functions from functions --------------------
console.log('\n--- Returning functions ---');
function makeMultiplier(factor) {
  return (x) => x * factor;
}
const double = makeMultiplier(2);
const triple = makeMultiplier(3);
console.log('double(5) =', double(5));
console.log('triple(5) =', triple(5));

function createLogger(prefix) {
  return (message) => console.log(`[${prefix}] ${message}`);
}
const info = createLogger('INFO');
const error = createLogger('ERROR');
info('Test started');
error('Element not found');

// --- Step 5: Functions have properties too -------------------------
console.log('\n--- Function properties ---');
console.log('makeMultiplier.name   =', makeMultiplier.name);
console.log('makeMultiplier.length =', makeMultiplier.length, '(number of parameters)');
