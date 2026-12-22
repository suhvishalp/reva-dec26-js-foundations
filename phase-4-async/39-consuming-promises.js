// =============================================================
// Topic 39: Consuming Promises: .then(), .catch(), .finally()
// Run: node phase-4-async/39-consuming-promises.js
// =============================================================

function login(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username === 'admin' && password === 'admin123') {
        resolve({ user: username, token: 'abc123' });
      } else {
        reject(new Error(`Login failed for "${username}"`));
      }
    }, 200);
  });
}

// --- Step 1: .then(): handle success --------------------------------
console.log('--- .then() ---');
login('admin', 'admin123').then((result) => {
  console.log('  ✅ logged in:', result);
});

// --- Step 2: .catch(): handle failure --------------------------------
setTimeout(() => {
  console.log('\n--- .catch() ---');
  login('admin', 'wrong')
    .then((result) => console.log('  never runs', result))
    .catch((error) => console.log('  ❌ caught:', error.message));
}, 300);

// --- Step 3: .finally(): always runs ----------------------------------
setTimeout(() => {
  console.log('\n--- .finally() ---');
  login('admin', 'admin123')
    .then((r) => console.log('  success, token =', r.token))
    .catch((e) => console.log('  error =', e.message))
    .finally(() => console.log('  🧹 finally: close browser / take screenshot (success case)'));

  login('guest', 'nope')
    .then((r) => console.log('  success, token =', r.token))
    .catch((e) => console.log('  error =', e.message))
    .finally(() => console.log('  🧹 finally: close browser / take screenshot (failure case)'));
}, 600);

// --- Step 4: then() callbacks are ALWAYS async ------------------------
setTimeout(() => {
  console.log('\n--- .then() is always asynchronous ---');
  console.log('  A: before');
  Promise.resolve('resolved value').then((v) => console.log('  C: then →', v));
  console.log('  B: after (runs before C even though the promise is already resolved)');
}, 1000);

// --- Step 5: .then(onSuccess, onError) form (less common) ---------
setTimeout(() => {
  console.log('\n--- .then(success, error) ---');
  login('x', 'y').then(
    (r) => console.log('  success', r),
    (e) => console.log('  second argument handled:', e.message)
  );
}, 1200);

// --- Step 6: Unhandled rejections ---------------------------------
// If a rejected promise has no .catch(), Node prints an
// "UnhandledPromiseRejection" error and (by default) CRASHES the process.
// Always handle rejections with .catch() or try/catch + await.
setTimeout(() => {
  console.log('\n--- Unhandled rejection (simulated safely) ---');
  process.once('unhandledRejection', (reason) => {
    console.log('  ⚠️ Node detected an unhandled rejection:', reason.message);
  });
  Promise.reject(new Error('nobody caught me'));   // no .catch()!
}, 1500);
