# Phase 4: Asynchronous JavaScript ⭐

**Objective:** Understand how Playwright talks to the browser and why `await` is required.

> ⭐ **This is the most important phase for a Playwright cohort.** Most beginner Playwright bugs
> ("element not found", flaky tests, tests that pass but test nothing) come from misunderstanding async code.

| # | Topic | Code file |
|---|-------|-----------|
| 34 | Synchronous execution | [34-synchronous.js](34-synchronous.js) |
| 35 | Asynchronous execution | [35-asynchronous.js](35-asynchronous.js) |
| 36 | Timers | [36-timers.js](36-timers.js) |
| 37 | Asynchronous callbacks & callback hell | [37-async-callbacks.js](37-async-callbacks.js) |
| 38 | Promises | [38-promises.js](38-promises.js) |
| 39 | Consuming promises | [39-consuming-promises.js](39-consuming-promises.js) |
| 40 | Promise chaining | [40-promise-chaining.js](40-promise-chaining.js) |
| 41 | Async functions | [41-async-functions.js](41-async-functions.js) |
| 42 | Await | [42-await.js](42-await.js) |
| 43 | Error handling | [43-error-handling.js](43-error-handling.js) |
| 44 | Asynchronous error handling | [44-async-error-handling.js](44-async-error-handling.js) |
| 45 | Concurrent execution | [45-concurrent-execution.js](45-concurrent-execution.js) |
| 46 | Promise utilities | [46-promise-utilities.js](46-promise-utilities.js) |
| 47 | Asynchronous loops | [47-async-loops.js](47-async-loops.js) |
| 48 | Event loop | [48-event-loop.js](48-event-loop.js) |
| 🎭 | **What happens when you remove `await`?** | [missing-await-demo.js](missing-await-demo.js) |
| 🏋️ | Practice | [practice/exercises.js](practice/exercises.js) → [practice/solutions.js](practice/solutions.js) |

[fake-page.js](fake-page.js) is a small **simulated Playwright `page`**. Its methods return promises and take
real time, just like the real thing, so you can feel how async code behaves without a browser.

---

## 34. Synchronous Execution

**Synchronous** = one line at a time, top to bottom. Each line **waits** for the previous one to finish.

```js
console.log('1');
console.log('2');
console.log('3');   // always 1, 2, 3
```

### The call stack
JavaScript is **single-threaded**: it has **one call stack**, a to-do pile of functions currently running.
- Calling a function **pushes** it onto the stack
- Returning **pops** it off
- JS can only run what's on top

```js
function c() { console.log('in c'); }
function b() { c(); }
function a() { b(); }
a();
// Stack grows: a → b → c, then unwinds c → b → a
```

If a function never returns (an infinite loop), the stack is stuck and **nothing else can run**.
That's called *blocking*.

---

## 35. Asynchronous Execution

Some operations take **time**: network requests, reading files, timers, and **every browser action Playwright performs**.
If JS waited synchronously for each, everything would freeze.

**Asynchronous** = "start this now, finish it later, and carry on with other work meanwhile."

```js
console.log('1. Start');
setTimeout(() => console.log('2. Timer done'), 0);
console.log('3. End');
// Output: 1, 3, 2   ← the timer callback runs AFTER the synchronous code
```

| Blocking (synchronous) | Non-blocking (asynchronous) |
|------------------------|-----------------------------|
| Waits and freezes everything | Starts the work, continues, handles the result later |
| `fs.readFileSync()`, a long loop | `fs.promises.readFile()`, `fetch()`, `setTimeout`, `page.click()` |

> 🎭 **Playwright connection:** your test (in Node.js) sends a command such as "click #login" to the browser
> **over a connection**. The browser needs time to do it. The command is asynchronous, so it returns a
> **Promise**: a receipt for a result that will arrive later.

---

## 36. Timers

| Function | Does | Cancel with |
|----------|------|-------------|
| `setTimeout(fn, ms)` | Run `fn` once after `ms` milliseconds | `clearTimeout(id)` |
| `setInterval(fn, ms)` | Run `fn` repeatedly every `ms` | `clearInterval(id)` |

```js
const id = setTimeout(() => console.log('later'), 1000);
clearTimeout(id);   // cancelled, never runs

let n = 0;
const poll = setInterval(() => {
  n++;
  if (n === 3) clearInterval(poll);   // ⚠️ always stop intervals
}, 500);
```

- The delay is a **minimum**, not a guarantee. The callback runs only when the call stack is empty.
- `setTimeout(fn, 0)` still runs **after** the current synchronous code.

### A promise-based sleep
```js
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
await sleep(1000);
```

> 🎭 **Playwright connection:** `await page.waitForTimeout(3000)` is a sleep. **Avoid it in real tests**
> (it causes slow and flaky tests). Rely on Playwright's **auto-waiting** and web-first assertions like
> `await expect(locator).toBeVisible()` instead.

---

## 37. Asynchronous Callbacks & Callback Hell

Before promises, async results were delivered through **callbacks**, usually *error-first*: `callback(error, result)`.

```js
function fetchUser(id, callback) {
  setTimeout(() => callback(null, { id, name: 'admin' }), 100);
}
fetchUser(1, (err, user) => { if (err) return; console.log(user); });
```

When step 2 needs step 1's result, step 3 needs step 2's result, and so on, you get **callback hell**, the "pyramid of doom":

```js
openBrowser((err, browser) => {
  newPage(browser, (err, page) => {
    goto(page, '/login', (err) => {
      fill(page, '#user', 'admin', (err) => {
        click(page, '#login', (err) => {
          // 😵 deeply nested, error handling repeated at every level
        });
      });
    });
  });
});
```

Problems: hard to read, repetitive error handling, hard to run things in parallel. **Promises fix this.**

---

## 38. Promises

A **Promise** is an object representing a value that **isn't available yet**: a placeholder for a future result.

### Three states
```
            ┌──── resolve(value) ───▶  FULFILLED  (success, has a value)
PENDING ────┤
            └──── reject(error)  ───▶  REJECTED   (failure, has a reason)
```
- Starts **pending**
- Settles **once**, either fulfilled or rejected, and never changes after that
- "Settled" = fulfilled **or** rejected

### Creating a promise
```js
const loginPromise = new Promise((resolve, reject) => {
  // the "executor" runs immediately
  setTimeout(() => {
    const ok = true;
    if (ok) resolve({ token: 'abc123' });   // fulfil with a value
    else reject(new Error('Login failed')); // reject with an Error
  }, 500);
});
```

Shortcuts: `Promise.resolve(value)` and `Promise.reject(error)`.

> 🎭 **Playwright connection:** you will rarely *create* promises yourself, but **almost every Playwright method returns one**:
> `page.goto()`, `locator.click()`, `locator.fill()`, `locator.textContent()`, `expect(locator).toBeVisible()`, `browser.newPage()`…
> Logging one without `await` prints `Promise { <pending> }`.

---

## 39. Consuming Promises: `.then()`, `.catch()`, `.finally()`

```js
loginPromise
  .then((result) => console.log('Token:', result.token))   // on success
  .catch((error) => console.log('Error:', error.message))  // on failure
  .finally(() => console.log('Cleanup: always runs'));     // either way
```

| Method | Runs when | Receives |
|--------|-----------|----------|
| `.then(fn)` | Fulfilled | The value |
| `.catch(fn)` | Rejected (anywhere earlier in the chain) | The error |
| `.finally(fn)` | Always | Nothing |

Callbacks given to `.then` run **asynchronously**, even if the promise is already resolved.

---

## 40. Promise Chaining

`.then()` **returns a new promise**, so you can chain steps in a flat line instead of nesting.

- Return a **value** from `.then`, and the next `.then` receives it
- Return a **promise**, and the chain **waits** for it, then passes its result along
- **Forget to return**, and the next step receives `undefined` and doesn't wait ❌
- A single `.catch` at the end handles errors from **any** step

```js
openBrowser()
  .then((browser) => newPage(browser))
  .then((page) => page.goto('/login').then(() => page))
  .then((page) => page.fill('#user', 'admin'))
  .catch((error) => console.log('Some step failed:', error.message));
```

Flatter than callbacks, but still noisy. `async`/`await` makes it read like normal code.

---

## 41. Async Functions

Put `async` before a function, and it **always returns a Promise**:

```js
async function getTitle() {
  return 'Swag Labs';          // automatically wrapped: Promise.resolve('Swag Labs')
}
getTitle();                    // Promise { 'Swag Labs' }
getTitle().then(console.log);  // 'Swag Labs'

async function fail() {
  throw new Error('boom');     // becomes a REJECTED promise
}
```

Syntax variants:
```js
async function a() {}
const b = async function () {};
const c = async () => {};
const d = async ({ page }) => {};   // 🎭 the Playwright test callback!
class P { async login() {} }        // async methods (Phase 5)
```

---

## 42. Await

`await` **pauses the async function** until the promise settles, then:
- gives you the **fulfilled value**, or
- **throws** the rejection error (so you can use `try/catch`)

```js
async function run() {
  console.log('A');
  const title = await getTitle();  // pauses HERE, not the whole program
  console.log('B', title);
}
run();
console.log('C');
// Output: A, C, B Swag Labs
```

### Rules
- `await` only works inside an `async` function (or at the top level of an ES module)
- It pauses **only the current async function**. Other code keeps running.
- `await` on a non-promise just returns the value

> 🎭 **Playwright connection: why every line needs `await`**
> ```js
> test('login', async ({ page }) => {
>   await page.goto('https://example.com');
>   await page.locator('#username').fill('admin');
>   await page.locator('#password').fill('admin123');
>   await page.locator('#login').click();
> });
> ```
> Each line must **finish** before the next starts. The page must load before you can type, and you must
> type before you click.

### ❓ What happens when you remove `await`? (run [missing-await-demo.js](missing-await-demo.js))

| Removed from | What goes wrong |
|--------------|-----------------|
| `page.goto(...)` | Next line runs while the page is still loading, so `fill` targets an element that doesn't exist yet → error, or a flaky test |
| `.fill('admin')` | Typing is still in progress when the next step starts. Fields may end up empty or half-filled when login is clicked |
| `.click()` | The test function may **finish before the click happens**. Playwright closes the page, and you get errors like *"Target page, context or browser has been closed"* |
| `expect(locator).toBeVisible()` | 🚨 The worst one: the assertion **never really runs**, so the test **passes even when the app is broken** |
| `textContent()` | You get `Promise { <pending> }` instead of the text, so string comparisons fail |
| The `async` keyword | `await` becomes a **SyntaxError** |

Also: an un-awaited rejected promise can surface as an *unhandled promise rejection* after the test has already ended.

> 💡 Enable the ESLint rule `@typescript-eslint/no-floating-promises` or `playwright/missing-playwright-await` to catch these automatically.

---

## 43. Error Handling: `try`, `catch`, `finally`, `throw`, `Error`

```js
try {
  riskyStep();                       // code that might fail
} catch (error) {
  console.log(error.name, error.message);  // handle it
} finally {
  cleanUp();                         // ALWAYS runs (success or failure)
}
```

### Throwing your own errors
```js
function assertEqual(actual, expected) {
  if (actual !== expected) {
    throw new Error(`Expected ${expected} but got ${actual}`);
  }
}
```
Always throw `Error` objects (not strings): they carry `name`, `message` and `stack`.

### Built-in error types
`Error`, `TypeError` (e.g. calling `undefined()`), `ReferenceError` (unknown variable), `SyntaxError`, `RangeError`.

### Custom errors
```js
class ElementNotFoundError extends Error {
  constructor(selector) {
    super(`Element not found: ${selector}`);
    this.name = 'ElementNotFoundError';
  }
}
```

> 🎭 **Playwright connection:** a failing `expect` **throws**, and that's how the runner knows the test failed.
> You'll see `TimeoutError` when an element never appears. Don't wrap assertions in `try/catch` that
> swallows errors, or failing tests will be reported as passing.

---

## 44. Asynchronous Error Handling

A **rejected promise** is the async version of a thrown error.

| Style | How you handle rejection |
|-------|--------------------------|
| `.then()` chains | `.catch(fn)` |
| `async`/`await` | `try { await ... } catch (e) { }` |

```js
async function login() {
  try {
    await page.click('#login');   // if this rejects...
  } catch (error) {
    console.log('Caught:', error.message);  // ...we land here
    throw error;                  // re-throw so the TEST still fails
  } finally {
    await page.screenshot();      // cleanup / evidence
  }
}
```

### Error propagation
An error thrown deep inside nested async calls **bubbles up** through every `await` until something catches it.
If nothing catches it, the test fails (which is usually what you want).

⚠️ **`try/catch` cannot catch an error from a promise you didn't `await`.**

---

## 45. Concurrent Execution

```js
// Sequential: total time = 1s + 1s + 1s = 3s
const a = await task(1000);
const b = await task(1000);
const c = await task(1000);

// Concurrent: all start together, total ≈ 1s
const [a, b, c] = await Promise.all([task(1000), task(1000), task(1000)]);
```

**Rule of thumb:**
- Steps that **depend on each other** (goto → fill → click) → **sequential** `await`
- Independent operations (several API calls, reading several elements) → **concurrent** with `Promise.all`

> 🎭 **Playwright connection:** the classic concurrent pattern is waiting for an event **while** triggering it:
> ```js
> const [response] = await Promise.all([
>   page.waitForResponse('**/api/login'),  // start listening first
>   page.click('#login'),                  // then trigger
> ]);
> // Modern alternative:
> const responsePromise = page.waitForResponse('**/api/login');
> await page.click('#login');
> const response = await responsePromise;
> ```
> If you `await page.click()` first and *then* start waiting, the response may already be gone.

---

## 46. Promise Utilities

| Utility | Resolves when | Rejects when | Use for |
|---------|---------------|--------------|---------|
| `Promise.all([...])` | **All** fulfil → array of values (same order) | **Any** rejects (fail-fast) | Everything must succeed |
| `Promise.allSettled([...])` | All settle → array of `{status, value \| reason}` | Never | Run all, report each result |
| `Promise.race([...])` | **First to settle** (either way) | First to settle is a rejection | Timeouts |
| `Promise.any([...])` | **First to fulfil** | All reject (`AggregateError`) | First successful source |

```js
// Timeout pattern with race
const withTimeout = (p, ms) =>
  Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('Timeout')), ms))]);
```

---

## 47. Asynchronous Loops

### ✅ `for...of` with `await`: sequential, in order
```js
for (const user of users) {
  await login(user);       // waits for each one before moving to the next
}
```

### ❌ `forEach(async ...)` does NOT wait
```js
users.forEach(async (user) => {
  await login(user);       // forEach ignores the returned promises
});
console.log('done');       // prints BEFORE any login finishes!
```
`forEach` calls your async callback, gets a promise back, **throws it away**, and moves on immediately.
Errors inside it become unhandled rejections.

### ✅ Concurrent: `Promise.all` + `map`
```js
await Promise.all(users.map((user) => login(user)));
```

| Pattern | Waits? | Order | Speed |
|---------|--------|-------|-------|
| `for...of` + `await` | ✅ | Sequential | Slower |
| `Promise.all(arr.map(async...))` | ✅ | Concurrent | Faster |
| `forEach(async...)` | ❌ | Fire and forget | 🐛 Bug |

> 🎭 **Playwright connection:** looping over elements
> ```js
> for (const row of await page.locator('tr').all()) {
>   console.log(await row.textContent());
> }
> ```
> Clicking things **in the same page** must be sequential (`for...of`), because the browser can only do one interaction at a time on a page.

---

## 48. The Event Loop

How can single-threaded JS do async work? The **runtime** (browser or Node) does the waiting, and the
**event loop** decides when callbacks run.

```
 ┌───────────────┐       ┌──────────────────────────┐
 │  CALL STACK   │◀──────│       EVENT LOOP          │
 │ (runs code)   │       │ "Is the stack empty?      │
 └───────────────┘       │  Then run ALL microtasks, │
         │               │  then ONE macrotask."     │
         ▼               └──────────────────────────┘
 ┌───────────────┐          ▲                  ▲
 │ Runtime APIs  │          │                  │
 │ timers, I/O,  │   ┌──────┴────────┐  ┌──────┴─────────┐
 │ network       │──▶│ MICROTASK Q   │  │ TASK (macro) Q │
 └───────────────┘   │ promise .then │  │ setTimeout,    │
                     │ await resume  │  │ setInterval,   │
                     │ queueMicrotask│  │ I/O callbacks  │
                     └───────────────┘  └────────────────┘
```

### Order of execution
1. Run all **synchronous** code (the call stack)
2. Empty the **microtask queue** (promise callbacks, code after `await`)
3. Take **one** task from the **task queue** (`setTimeout` callbacks)
4. Repeat from step 2

```js
console.log('1 sync');
setTimeout(() => console.log('4 timeout (task)'), 0);
Promise.resolve().then(() => console.log('3 promise (microtask)'));
console.log('2 sync');
// 1 sync, 2 sync, 3 promise (microtask), 4 timeout (task)
```

**Microtasks always beat timers**, even `setTimeout(fn, 0)`.

---

## 🏋️ Practice

[practice/exercises.js](practice/exercises.js) uses the simulated page:
1. Fix a broken test that's missing `await`s
2. Convert a `.then()` chain into `async/await`
3. Handle a failing step with `try/catch/finally` and re-throw
4. Compare sequential and `Promise.all` timings
5. Fix a `forEach(async)` bug
6. Predict the event-loop output order

## ✅ Self-check questions
1. What are the three states of a promise?
2. What does an `async` function always return?
3. What exactly does `await` pause: the function or the whole program?
4. Name three things that can go wrong when `await` is removed from a Playwright line.
5. Why doesn't `forEach(async ...)` wait? What do you use instead?
6. When would you use `Promise.all` in a Playwright test?
7. Which runs first: a `setTimeout(fn, 0)` callback or a `.then()` callback?
