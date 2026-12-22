// =============================================================
// Topic 34: Synchronous Execution & the Call Stack
// Run: node phase-4-async/34-synchronous.js
// =============================================================

// --- Step 1: Top to bottom, one line at a time --------------------
console.log('--- Execution order ---');
console.log('1. Open browser');
console.log('2. Go to login page');
console.log('3. Enter credentials');
console.log('4. Click login');
// Always prints 1, 2, 3, 4. Each line waits for the previous one.

// --- Step 2: Function calls and the call stack --------------------
console.log('\n--- Call stack ---');
function logStack(name, depth) {
  console.log(`${'  '.repeat(depth)}→ entered ${name} (stack depth ${depth + 1})`);
}

function clickLogin() {
  logStack('clickLogin', 2);
  console.log('      ...clicking');
  console.log('    ← leaving clickLogin');
}
function submitForm() {
  logStack('submitForm', 1);
  clickLogin();                  // pushes clickLogin on top of submitForm
  console.log('  ← leaving submitForm');
}
function runTest() {
  logStack('runTest', 0);
  submitForm();                  // pushes submitForm on top of runTest
  console.log('← leaving runTest');
}
runTest();
// Stack: [runTest] → [runTest, submitForm] → [runTest, submitForm, clickLogin]
//        then pops in reverse: clickLogin, submitForm, runTest

// --- Step 3: See the real stack in an error ------------------------
console.log('\n--- Stack trace ---');
function level3() { throw new Error('Something failed deep inside'); }
function level2() { level3(); }
function level1() { level2(); }
try {
  level1();
} catch (error) {
  // The stack trace lists the call stack at the moment of the error
  console.log(error.stack.split('\n').slice(0, 4).join('\n'));
}

// --- Step 4: Blocking: synchronous code freezes everything --------
console.log('\n--- Blocking ---');
function blockFor(ms) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    // busy-waiting: nothing else can run during this loop
  }
}
setTimeout(() => console.log('⏰ timer (scheduled for 0ms) finally ran'), 0);
console.log('Blocking the thread for 500ms...');
const start = Date.now();
blockFor(500);
console.log(`Unblocked after ${Date.now() - start}ms. The timer could NOT run during that time.`);

// --- Step 5: Stack overflow (too many nested calls) ---------------
console.log('\n--- Stack overflow ---');
function recurseForever(n) {
  return recurseForever(n + 1);
}
try {
  recurseForever(0);
} catch (error) {
  console.log(`${error.name}: ${error.message}`);
}

// 👉 Key idea: JavaScript has ONE call stack. If each browser action were
// synchronous (taking seconds), your whole program would freeze.
// That's why Playwright actions are ASYNCHRONOUS (next topic).
