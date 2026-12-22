// =============================================================
// Topic 48: The Event Loop (call stack, task queue, microtask queue)
// Run: node phase-4-async/48-event-loop.js
// =============================================================

// --- Step 1: The classic ordering puzzle ---------------------------
// Predict the output BEFORE running!
console.log('--- Puzzle 1 ---');
console.log('1. sync start');

setTimeout(() => console.log('7. setTimeout (task queue)'), 0);

Promise.resolve().then(() => console.log('4. promise.then (microtask queue)'));

queueMicrotask(() => console.log('5. queueMicrotask (microtask queue)'));

(async () => {
  console.log('2. async function body runs synchronously');
  await null;
  console.log('6. code after await (microtask, queued after the two above)');
})();

console.log('3. sync end');

// Order:
//  1. All synchronous code runs first (call stack)
//  2. Call stack empty → run ALL microtasks (promises, code after await)
//  3. Then ONE task from the task queue (setTimeout), then microtasks again, and so on

// --- Step 2: Microtasks scheduled by microtasks still go first --------
setTimeout(() => {
  console.log('\n--- Puzzle 2 ---');
  setTimeout(() => console.log('  D. timeout'), 0);
  Promise.resolve()
    .then(() => {
      console.log('  B. first then');
      return null;
    })
    .then(() => console.log('  C. second then (still before the timeout!)'));
  console.log('  A. sync');
}, 50);

// --- Step 3: Timers in order of delay -----------------------------------
setTimeout(() => {
  console.log('\n--- Puzzle 3 ---');
  setTimeout(() => console.log('  C. timeout 100ms'), 100);
  setTimeout(() => console.log('  B. timeout 10ms'), 10);
  setTimeout(() => console.log('  A. timeout 0ms'), 0);
}, 100);

// --- Step 4: Visualising the loop step by step --------------------------
setTimeout(() => {
  console.log('\n--- Step-by-step walkthrough ---');
  const steps = [
    'Call stack runs:  console.log("start")',
    'setTimeout(cb)    → runtime starts a timer; cb goes to the TASK queue when it expires',
    'promise.then(cb)  → cb goes to the MICROTASK queue when the promise resolves',
    'console.log("end") runs; call stack is now EMPTY',
    'Event loop: drain the MICROTASK queue completely (promise callbacks)',
    'Event loop: take ONE task (timer callback) and run it',
    'Repeat: microtasks → one task → microtasks → ...',
  ];
  steps.forEach((s, i) => console.log(`  ${i + 1}. ${s}`));
}, 300);

// --- Step 5: 🎭 Why this matters for Playwright -------------------------
setTimeout(async () => {
  console.log('\n--- Playwright connection ---');
  console.log('  • `await page.click()` pauses your test function; resuming it is a microtask');
  console.log('    scheduled when the browser replies.');
  console.log('  • While your test is paused, Node is free (no freezing).');
  console.log('  • A long synchronous loop in a test BLOCKS the event loop, so even');
  console.log('    Playwright timeouts cannot fire until it finishes.');

  // Demonstration: a blocked loop delays a timer
  const t = Date.now();
  setTimeout(() => console.log(`  ⏰ 10ms timer actually fired after ${Date.now() - t}ms (blocked)`), 10);
  const end = Date.now() + 200;
  while (Date.now() < end) {}     // 200ms of synchronous work
}, 400);
