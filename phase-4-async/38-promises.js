// =============================================================
// Topic 38: Promises (pending, fulfilled, rejected, resolve, reject)
// Run: node phase-4-async/38-promises.js
// =============================================================
const util = require('node:util');
const show = (p) => util.inspect(p);   // shows the promise's internal state

// --- Step 1: Creating a promise ----------------------------------
// new Promise(executor). The executor runs IMMEDIATELY and receives
// two functions: resolve (success) and reject (failure).
console.log('--- Creating a promise ---');
const loginPromise = new Promise((resolve, reject) => {
  console.log('  executor runs immediately, starting login...');
  setTimeout(() => {
    resolve({ token: 'abc123' });      // → FULFILLED with this value
  }, 300);
});

// --- Step 2: Observing the states --------------------------------
console.log('  right away   :', show(loginPromise));   // Promise { <pending> }
setTimeout(() => {
  console.log('  after 400ms  :', show(loginPromise)); // Promise { { token: 'abc123' } }
}, 400);

// --- Step 3: A rejected promise ----------------------------------
const failedPromise = new Promise((resolve, reject) => {
  setTimeout(() => reject(new Error('Invalid credentials')), 100);
});
failedPromise.catch(() => {});          // handled (see topic 39), avoids a crash
setTimeout(() => {
  console.log('\n--- Rejected ---');
  console.log('  state:', show(failedPromise));
}, 200);

// --- Step 4: A promise settles only ONCE --------------------------
const onceOnly = new Promise((resolve, reject) => {
  resolve('first');
  resolve('second');            // ignored
  reject(new Error('third'));   // ignored
});
setTimeout(() => {
  console.log('\n--- Settles once ---');
  console.log('  ', show(onceOnly), '← only "first" counts');
}, 500);

// --- Step 5: Wrapping a callback API in a promise ---------------
// This is how old callback APIs get "promisified".
function delay(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}
function checkStock(product) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (product === 'Backpack') resolve({ product, inStock: 5 });
      else reject(new Error(`${product} is out of stock`));
    }, 100);
  });
}

// --- Step 6: Shortcuts ---------------------------------------------
const alreadyDone = Promise.resolve('instant value');
const alreadyFailed = Promise.reject(new Error('instant failure'));
alreadyFailed.catch(() => {});

setTimeout(() => {
  console.log('\n--- Shortcuts ---');
  console.log('  Promise.resolve →', show(alreadyDone));
  console.log('  Promise.reject  →', show(alreadyFailed).split('\n')[0], '...');
}, 600);

// --- Step 7: Consuming (preview of topic 39) ----------------------
setTimeout(() => {
  console.log('\n--- Getting the value out (preview) ---');
  checkStock('Backpack').then((r) => console.log('  ✅', r));
  checkStock('Hat').catch((e) => console.log('  ❌', e.message));
  delay(50, 'delayed hello').then((v) => console.log('  ⏰', v));
}, 700);

// --- Step 8: 🎭 Playwright methods return promises ------------------
setTimeout(() => {
  const { createFakePage } = require('./fake-page');
  const page = createFakePage({ verbose: false });
  const result = page.goto('https://shop.com');   // no await!
  console.log('\n--- Playwright preview ---');
  console.log('  page.goto() returned:', show(result), '← a promise, not a result');
  console.log('  That is why we write: await page.goto(...)');
}, 1000);
