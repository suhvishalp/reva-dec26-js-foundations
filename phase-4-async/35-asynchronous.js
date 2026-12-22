// =============================================================
// Topic 35: Asynchronous Execution (blocking vs non-blocking)
// Run: node phase-4-async/35-asynchronous.js
// =============================================================
const fs = require('node:fs');

// --- Step 1: Async code runs LATER -----------------------------------
console.log('--- Order of execution ---');
console.log('1. Start');
setTimeout(() => {
  console.log('3. Timer callback (async)');
}, 0);
console.log('2. End of synchronous code');
// Output: 1, 2, 3. Even a 0ms timer waits for the synchronous code to finish.

// --- Step 2: Blocking vs non-blocking file reads ------------------
setTimeout(() => {
  console.log('\n--- Blocking (sync) read ---');
  console.log('before readFileSync');
  const text = fs.readFileSync(__filename, 'utf8');  // waits right here
  console.log(`after readFileSync (${text.length} chars). Nothing else ran meanwhile.`);

  console.log('\n--- Non-blocking (async) read ---');
  console.log('before readFile');
  fs.promises.readFile(__filename, 'utf8').then((content) => {
    console.log(`readFile finished (${content.length} chars). Arrived later!`);
  });
  console.log('after readFile call. We did NOT wait; the program continued.');
}, 10);

// --- Step 3: A restaurant analogy -------------------------------------
// Synchronous waiter: takes one order, stands in the kitchen until it's cooked,
//                     serves it, and only then takes the next order. 😴
// Asynchronous waiter: takes an order, hands it to the kitchen, takes more orders,
//                      and serves each dish when the kitchen says it's ready. 🚀
// JavaScript is the asynchronous waiter. The "kitchen" is the runtime
// (Node.js / browser) doing timers, network and file work in the background.

// --- Step 4: Simulating independent slow operations ---------------
setTimeout(() => {
  console.log('\n--- Several async operations at once ---');
  const started = Date.now();
  const simulate = (name, ms) =>
    setTimeout(() => console.log(`  ${name} done after ~${Date.now() - started}ms`), ms);
  simulate('load images (300ms)', 300);
  simulate('fetch user (100ms)', 100);
  simulate('fetch cart (200ms)', 200);
  console.log('  all three started immediately, finishing in order of speed:');
}, 50);

// --- Step 5: 🎭 Why Playwright is asynchronous ----------------------
setTimeout(() => {
  console.log('\n--- Playwright context ---');
  console.log('Your test (Node.js) ──"click #login"──▶ Browser');
  console.log('                    ◀──── "done" ──────');
  console.log('The browser needs time, so page.click() returns a Promise (an IOU).');
  console.log('You use `await` to wait for that IOU before the next step (topics 38–42).');
}, 600);
