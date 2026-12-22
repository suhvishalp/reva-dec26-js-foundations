# Phase 2: Functions and Reusability

**Objective:** Understand how automation steps can be turned into reusable functions, and why
Playwright passes a function to `test()`.

| # | Topic | Code file |
|---|-------|-----------|
| 10 | Function fundamentals | [10-function-fundamentals.js](10-function-fundamentals.js) |
| 11 | Function parameters | [11-function-parameters.js](11-function-parameters.js) |
| 12 | Function expressions | [12-function-expressions.js](12-function-expressions.js) |
| 13 | Arrow functions | [13-arrow-functions.js](13-arrow-functions.js) |
| 14 | Scope | [14-scope.js](14-scope.js) |
| 15 | Hoisting | [15-hoisting.js](15-hoisting.js) |
| 16 | Functions as values | [16-functions-as-values.js](16-functions-as-values.js) |
| 17 | Callback functions | [17-callbacks.js](17-callbacks.js) |
| 18 | Closures | [18-closures.js](18-closures.js) |
| 🏋️ | Practice | [practice/exercises.js](practice/exercises.js) → [practice/solutions.js](practice/solutions.js) |

> 🎯 **The big goal of this phase:** by the end you should be able to read this line and explain every part of it:
> ```js
> test('Verify login', () => {
>   console.log('Executing login test');
> });
> ```
> `test` is a **function**. We **call** it with two **arguments**: a string, and an **arrow function**
> (a **callback**). `test` keeps the callback and runs it later, when the test runner is ready.

---

## 10. Function Fundamentals

A **function** is a named, reusable block of code. Write it once, use it many times.

```js
// Declaration
function greet(name) {          // name = PARAMETER (placeholder)
  return `Hello, ${name}!`;     // return = send a value back
}

// Invocation (calling)
const message = greet('admin'); // 'admin' = ARGUMENT (real value)
console.log(message);
```

| Term | Meaning |
|------|---------|
| **Declaration** | Defining the function with `function name() {}` |
| **Invocation / call** | Running it with `name()`. Without `()` it does not run! |
| **Parameter** | The variable name in the definition |
| **Argument** | The actual value passed when calling |
| **Return value** | What the function hands back. With no `return`, you get `undefined` |

### Key rules
- `return` **stops** the function immediately.
- A function should do **one thing** and have a name that is a verb: `login()`, `calculateTotal()`, `isValidEmail()`.
- `greet` (the function itself) is not the same as `greet()` (the result of calling it).

> 🎭 **Playwright connection:** repeated steps become helper functions:
> ```js
> async function login(page, username, password) {
>   await page.fill('#username', username);
>   await page.fill('#password', password);
>   await page.click('#login');
> }
> ```

---

## 11. Function Parameters

### Missing arguments become `undefined`
```js
function add(a, b) { return a + b; }
add(5);     // NaN, because b is undefined
```

### Default parameters
```js
function openPage(url, timeout = 30000) { ... }
openPage('/home');          // timeout = 30000
openPage('/home', 5000);    // timeout = 5000
openPage('/home', undefined); // default used
openPage('/home', null);    // null is used (default NOT applied)
```

### Rest parameters (`...`)
Collects **any number** of arguments into a real array. It must be the **last** parameter.
```js
function logSteps(testName, ...steps) {
  console.log(testName, steps);   // steps is an array
}
logSteps('Checkout', 'add item', 'open cart', 'pay');
```

> 🎭 **Playwright connection:** many Playwright methods take an **options object** with defaults, such as
> `page.click(selector, { timeout: 5000 })`. Your helper functions can use defaults the same way.

---

## 12. Function Expressions

A function can be stored in a variable. That's a **function expression**.

```js
// Anonymous function expression
const add = function (a, b) {
  return a + b;
};

// Named function expression (the name shows up in error stack traces)
const multiply = function multiplyNumbers(a, b) {
  return a * b;
};
```

| | Declaration | Expression |
|---|---|---|
| Syntax | `function name() {}` | `const name = function () {}` |
| Hoisted? (topic 15) | ✅ Can call before definition | ❌ Can't |
| Can be anonymous? | ❌ | ✅ |

An **anonymous function** has no name. You'll pass them around all the time:
```js
setTimeout(function () { console.log('later'); }, 1000);
```

---

## 13. Arrow Functions

A shorter syntax introduced in ES6, and **the style Playwright uses everywhere**.

```js
// Regular
const square = function (x) { return x * x; };

// Arrow, explicit return (curly braces → you MUST write return)
const square2 = (x) => { return x * x; };

// Arrow, implicit return (no braces → the expression is returned automatically)
const square3 = (x) => x * x;

// One parameter: parentheses optional
const double = x => x * 2;

// No parameters: empty parentheses required
const sayHi = () => 'hi';

// Returning an object implicitly: wrap it in ( )
const makeUser = (name) => ({ name, role: 'tester' });
```

### Common mistake ❌
```js
const add = (a, b) => { a + b };   // returns undefined! Braces need `return`
```

### Arrow vs regular functions
| | Regular | Arrow |
|---|---|---|
| Own `this` | ✅ | ❌ (uses the surrounding `this`) |
| Good for object methods | ✅ | ❌ |
| Good for callbacks | ✅ | ✅✅ (shorter) |
| Hoisted | Declarations only | ❌ |

> 🎭 **Playwright connection:**
> ```js
> test('Verify login', async ({ page }) => {   // arrow function
>   const names = await page.locator('.item').allTextContents();
>   const upper = names.map(n => n.toUpperCase()); // implicit-return arrow
> });
> ```

---

## 14. Scope

**Scope** decides *where* a variable can be seen.

| Scope | Created by | Visible |
|-------|-----------|---------|
| **Global** | Declared outside every function/block | Everywhere |
| **Function** | Declared inside a function | Only inside that function |
| **Block** | `let`/`const` inside `{ }` (if, for, …) | Only inside that block |

```js
const BASE_URL = 'https://shop.com';    // global

function runTest() {
  const testName = 'login';             // function scope
  if (true) {
    const step = 'click';               // block scope
    console.log(BASE_URL, testName, step); // ✅ all visible
  }
  // console.log(step);                 // ❌ ReferenceError
}
```

**Scope chain:** when JS looks for a variable it checks the current scope first, then the outer one, and so on out to global.
Inner scopes can see outer variables. Outer scopes **cannot** see inner ones.

**Shadowing:** an inner variable with the same name hides the outer one.

> 🎭 **Playwright connection:** each `test()` callback has its own scope, so variables in one test don't leak into another.
> Shared setup goes in an outer scope, for example `test.describe` or `beforeEach`.

---

## 15. Hoisting

Before running your code, JavaScript scans it and registers declarations. This is called **hoisting**.

| Declaration | Hoisted? | Before its line you get… |
|-------------|----------|---------------------------------|
| `function foo() {}` | ✅ Fully | Works, so you can call it |
| `var x` | ✅ Name only | `undefined` |
| `let x` / `const x` | ⚠️ Hoisted, but in the **TDZ** | `ReferenceError` |
| `const f = () => {}` | ⚠️ TDZ (it's a const) | `ReferenceError` |
| `class A {}` | ⚠️ TDZ | `ReferenceError` |

### Temporal Dead Zone (TDZ)
The span from the start of the scope until the `let`/`const` line. Touching the variable in that span throws an error.
That's a **good** thing: it catches bugs that `var` would hide.

```js
console.log(a);   // undefined   (var)
var a = 1;

console.log(b);   // ReferenceError: Cannot access 'b' before initialization
let b = 2;
```

**Best practice:** declare before you use, and prefer `const`/`let`.

---

## 16. Functions as Values ("first-class functions")

In JavaScript, functions are values, just like numbers and strings. You can:

```js
// 1. Assign them to variables
const log = console.log;

// 2. Store them in objects and arrays
const actions = { click: () => 'clicked', fill: () => 'filled' };

// 3. Pass them to other functions
function runTwice(fn) { fn(); fn(); }
runTwice(() => console.log('hi'));

// 4. Return them from functions
function makeGreeter(greeting) {
  return (name) => `${greeting}, ${name}`;
}
const hello = makeGreeter('Hello');
hello('admin');   // 'Hello, admin'
```

⚠️ `runTwice(sayHi)` passes the function. `runTwice(sayHi())` passes the **result** of calling it (usually a bug).

---

## 17. Callback Functions

A **callback** is a function you pass to another function, so that function can **call it back** later.
A function that takes or returns functions is a **higher-order function**.

```js
function runStep(stepName, action) {   // higher-order function
  console.log(`▶ ${stepName}`);
  action();                            // calling the callback
  console.log(`✔ ${stepName} done`);
}

runStep('Open login page', () => {
  console.log('   navigating...');
});
```

### Built-in higher-order functions you'll use daily
`setTimeout(cb, ms)`, `array.forEach(cb)`, `array.map(cb)`, `array.filter(cb)`, `array.find(cb)` (Phase 3).

### 🎭 This is exactly how `test()` works
```js
// A simplified version of what Playwright does internally
const tests = [];
function test(title, callback) {
  tests.push({ title, callback });      // store it, don't run it yet
}

test('Verify login', () => {
  console.log('Executing login test');
});

// later, the runner calls each callback
for (const t of tests) t.callback();
```

**Why pass a function instead of just writing the code?** Because the test runner needs to control **when** your
code runs: after setting up the browser, with timeouts, retries, reporting and cleanup around it. Hooks like
`test.beforeEach(callback)` and `test.afterEach(callback)` work the same way.

---

## 18. Closures

A **closure** is a function that **remembers the variables from the place it was created**, even after
that outer function has finished running.

```js
function createCounter() {
  let count = 0;                 // private variable
  return () => {
    count++;                     // still has access!
    return count;
  };
}

const next = createCounter();
next(); // 1
next(); // 2   ← count survived between calls
```

### Why closures matter
- **Private state:** `count` can't be changed from outside
- **Function factories:** build customised functions (`makeGreeter('Hello')`)
- **Callbacks** that use variables from the surrounding test

> 🎭 **Playwright connection:** every time your test callback uses a variable from outside it, that's a closure:
> ```js
> const BASE_URL = 'https://shop.com';
> test('home', async ({ page }) => {
>   await page.goto(BASE_URL);   // the callback "closes over" BASE_URL
> });
> ```
> Closures are also handy for generating unique test data (`const nextEmail = createEmailGenerator()`).

---

## 🏋️ Practice

[practice/exercises.js](practice/exercises.js):
1. Convert repeated login steps into a reusable function with default parameters
2. Write the same function as a declaration, an expression and an arrow function
3. Build a mini `test()` / `runTests()` runner using callbacks
4. Build a unique test-data generator with closures

## ✅ Self-check questions
1. What's the difference between a parameter and an argument?
2. What does `const add = (a, b) => { a + b }` return, and why?
3. Why can you call a function declaration before its line, but not an arrow function stored in a `const`?
4. In `test('x', () => {...})`, what is the callback, and who calls it?
5. What is a closure? Give a testing example.
