// =============================================================
// Topic 37: Asynchronous Callbacks & Callback Hell
// Run: node phase-4-async/37-async-callbacks.js
// =============================================================

// --- Step 1: Delayed execution with a callback ---------------------
// The function can't RETURN the result (it isn't ready yet),
// so it CALLS BACK with the result later.
function fetchUser(id, callback) {
  console.log(`  requesting user ${id}...`);
  setTimeout(() => {
    callback({ id, name: 'admin' });
  }, 200);
}

console.log('--- Callback with delayed result ---');
fetchUser(1, (user) => {
  console.log('  received:', user);
});
console.log('  (this line runs BEFORE the user arrives)');

// --- Step 2: Why you can't just return an async result -------------
function fetchUserBroken(id) {
  let result;
  setTimeout(() => {
    result = { id, name: 'admin' };
  }, 100);
  return result;                       // returns before the timer fires!
}
console.log('  broken version returns:', fetchUserBroken(1));

// --- Step 3: Error-first callbacks (Node.js convention) ------------
// callback(error, result): error is null on success
function login(username, password, callback) {
  setTimeout(() => {
    if (password === 'secret') callback(null, { token: `token-for-${username}` });
    else callback(new Error('Invalid credentials'));
  }, 100);
}

setTimeout(() => {
  console.log('\n--- Error-first callbacks ---');
  login('admin', 'secret', (err, result) => {
    if (err) return console.log('  ❌', err.message);
    console.log('  ✅', result.token);
  });
  login('admin', 'wrong', (err, result) => {
    if (err) return console.log('  ❌', err.message);
    console.log('  ✅', result.token);
  });
}, 300);

// --- Step 4: Callback hell (the pyramid of doom) -------------------
// Fake browser API in callback style
const delay = 80;
function openBrowser(cb) { setTimeout(() => cb(null, 'browser'), delay); }
function newPage(browser, cb) { setTimeout(() => cb(null, 'page'), delay); }
function goto(page, url, cb) { setTimeout(() => cb(null), delay); }
function fill(page, sel, val, cb) { setTimeout(() => cb(null), delay); }
function click(page, sel, cb) {
  setTimeout(() => (sel === '#missing' ? cb(new Error(`${sel} not found`)) : cb(null)), delay);
}

setTimeout(() => {
  console.log('\n--- Callback hell ---');
  openBrowser((err, browser) => {
    if (err) return console.log(err);
    console.log('  1. browser opened');
    newPage(browser, (err, page) => {
      if (err) return console.log(err);
      console.log('    2. page created');
      goto(page, '/login', (err) => {
        if (err) return console.log(err);
        console.log('      3. navigated');
        fill(page, '#user', 'admin', (err) => {
          if (err) return console.log(err);
          console.log('        4. username filled');
          fill(page, '#pass', 'secret', (err) => {
            if (err) return console.log(err);
            console.log('          5. password filled');
            click(page, '#login', (err) => {
              if (err) return console.log(err);
              console.log('            6. clicked login 😵 look at this indentation!');
              console.log('\n  Problems: deep nesting, repeated error checks, hard to read & maintain.');
              console.log('  Solution → Promises (topic 38) and async/await (topic 41).');
            });
          });
        });
      });
    });
  });
}, 600);

// --- Preview: the same flow with async/await (after topic 42) -----
// const browser = await openBrowser();
// const page = await newPage(browser);
// await goto(page, '/login');
// await fill(page, '#user', 'admin');
// await fill(page, '#pass', 'secret');
// await click(page, '#login');
