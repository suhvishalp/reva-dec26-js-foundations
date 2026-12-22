// =============================================================
// Topic 36: Timers: setTimeout, setInterval, clearing timers
// Run: node phase-4-async/36-timers.js
// =============================================================

const t0 = Date.now();
const elapsed = () => `${String(Date.now() - t0).padStart(4)}ms`;

// --- Step 1: setTimeout: run once after a delay -------------------
console.log(`${elapsed()} scheduling timers...`);
setTimeout(() => console.log(`${elapsed()} setTimeout 500ms fired`), 500);
setTimeout(() => console.log(`${elapsed()} setTimeout 100ms fired`), 100);

// Passing arguments to the callback
setTimeout((name, role) => console.log(`${elapsed()} hello ${name} (${role})`), 200, 'admin', 'manager');

// --- Step 2: clearTimeout: cancel before it fires -----------------
const cancelled = setTimeout(() => console.log('❌ you will never see this'), 300);
clearTimeout(cancelled);
console.log(`${elapsed()} cancelled one timer`);

// --- Step 3: setInterval: repeat until cleared -----------------------
let polls = 0;
const pollId = setInterval(() => {
  polls++;
  console.log(`${elapsed()} polling for element... attempt ${polls}`);
  if (polls === 3) {
    clearInterval(pollId);                  // ⚠️ always stop intervals!
    console.log(`${elapsed()} element found, interval cleared`);
  }
}, 150);

// --- Step 4: The delay is a MINIMUM, not a guarantee ---------------
setTimeout(() => {
  const scheduled = Date.now();
  setTimeout(() => console.log(`${elapsed()} 0ms timer actually waited ${Date.now() - scheduled}ms (blocked by sync code)`), 0);
  const end = Date.now() + 100;
  while (Date.now() < end) {} // block for 100ms
}, 600);

// --- Step 5: A promise-based sleep helper ---------------------------
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

setTimeout(async () => {
  console.log(`\n${elapsed()} --- sleep() with await ---`);
  console.log(`${elapsed()} step 1`);
  await sleep(200);
  console.log(`${elapsed()} step 2 (after sleeping 200ms)`);
}, 800);

// --- Step 6: 🎭 A polling helper (like Playwright's auto-waiting) ----
// Playwright automatically retries until an element is ready, up to a timeout.
// Here's a simplified version built from timers:
function waitFor(conditionFn, { timeout = 1000, interval = 100 } = {}) {
  return new Promise((resolve, reject) => {
    const start = Date.now();
    const id = setInterval(() => {
      if (conditionFn()) {
        clearInterval(id);
        resolve(`condition met after ${Date.now() - start}ms`);
      } else if (Date.now() - start >= timeout) {
        clearInterval(id);
        reject(new Error(`Timeout ${timeout}ms exceeded`));
      }
    }, interval);
  });
}

setTimeout(async () => {
  console.log(`\n${elapsed()} --- waitFor (auto-wait simulation) ---`);
  let spinnerVisible = true;
  setTimeout(() => (spinnerVisible = false), 350);         // spinner disappears at ~350ms

  console.log(`${elapsed()}`, await waitFor(() => !spinnerVisible));
  try {
    await waitFor(() => false, { timeout: 300 });           // never true
  } catch (error) {
    console.log(`${elapsed()} ${error.message}`);
  }
  console.log('\n👉 In Playwright prefer auto-waiting & expect(...).toBeVisible()');
  console.log('   over page.waitForTimeout(ms), because fixed sleeps make tests slow and flaky.');
}, 1100);
