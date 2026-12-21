# Phase 1: JavaScript Foundation

**Objective:** Understand how JavaScript code is written and executed.

| # | Topic | Code file |
|---|-------|-----------|
| 1 | Introduction to JavaScript | [01-introduction.js](01-introduction.js) |
| 2 | Development environment | [02-dev-environment.js](02-dev-environment.js) |
| 3 | Variables and constants | [03-variables.js](03-variables.js) |
| 4 | Data types | [04-data-types.js](04-data-types.js) |
| 5 | Operators | [05-operators.js](05-operators.js) |
| 6 | Type conversion | [06-type-conversion.js](06-type-conversion.js) |
| 7 | Strings | [07-strings.js](07-strings.js) |
| 8 | Conditional statements | [08-conditionals.js](08-conditionals.js) |
| 9 | Loops | [09-loops.js](09-loops.js) |
| 🏋️ | Practice | [practice/exercises.js](practice/exercises.js) → [practice/solutions.js](practice/solutions.js) |

---

## 1. Introduction to JavaScript

### What is JavaScript?
JavaScript (JS) is a programming language that first ran only inside web browsers to make pages interactive.
Today it also runs on servers, in desktop apps and in **test automation tools like Playwright**.

### JavaScript vs ECMAScript
| Term | Meaning |
|------|---------|
| **ECMAScript (ES)** | The official *specification*: the rulebook that says how the language must behave |
| **JavaScript** | The language that *implements* that specification |
| **ES6 / ES2015** | The big 2015 update that added `let`, `const`, arrow functions, classes, promises, modules |
| **ES2017** | Added `async`/`await`, which you'll use in every Playwright test |

A new ECMAScript version comes out every year (ES2020, ES2021, …).

### JavaScript engines
An **engine** is the program that reads your JS code and runs it.

| Engine | Used in |
|--------|---------|
| **V8** | Chrome, Edge, **Node.js** |
| **SpiderMonkey** | Firefox |
| **JavaScriptCore** | Safari (WebKit) |

> Playwright drives exactly these three browser families: **Chromium, Firefox and WebKit**.

### Browser runtime vs Node.js runtime
A **runtime** is the engine plus extra tools (APIs) around it.

| | Browser | Node.js |
|---|---------|---------|
| Runs | Inside a web page | On your computer / CI server |
| Extra APIs | `window`, `document`, DOM, `alert()` | `fs` (files), `process`, `require`/`import` |
| Used for | Website behaviour | Servers, CLI tools, **Playwright tests** |

> 🎭 **Playwright connection**
> Your test code runs in **Node.js**. It *sends commands* to a real browser. That's why
> `document.querySelector()` does **not** work directly in a test file (there is no `document` in Node),
> and why you use `page.locator()` instead.

---

## 2. Development Environment

### Step by step
1. **Install Node.js** (LTS) from nodejs.org. That gives you `node` (runs JS) and `npm` (installs packages).
2. **Verify** in a terminal:
   ```bash
   node -v
   npm -v
   ```
3. **Install VS Code**, then open your project folder.
4. **Open the integrated terminal**: `` Ctrl+` `` (Windows/Linux) or `` Cmd+` `` (Mac).
5. **Create** a file `hello.js`:
   ```js
   console.log('Hello, Playwright cohort!');
   ```
6. **Run** it:
   ```bash
   node hello.js
   ```

### Useful terminal commands
| Command | What it does |
|---------|--------------|
| `pwd` | Show the current folder |
| `ls` (Mac/Linux) / `dir` (Windows) | List files |
| `cd folder-name` / `cd ..` | Move into a folder / go up one |
| `node file.js` | Run a JS file |
| `node` | Start the REPL (type JS line by line, `.exit` to quit) |
| `npm init -y` | Create a `package.json` |
| `npm install <pkg>` | Install a package |

### Recommended VS Code extensions
- **Playwright Test for VSCode** (official, from Microsoft)
- **ESLint**: catches mistakes such as a missing `await`
- **Prettier**: auto-formatting

### console methods
```js
console.log('normal output');
console.error('error output');
console.table([{ user: 'admin', role: 'admin' }]);
```

> 🎭 **Playwright connection:** `npm init playwright@latest` sets up a project and
> `npx playwright test` runs your tests. Both use the Node and npm you install here.

---

## 3. Variables and Constants

A **variable** is a named box that stores a value.

```js
let attempts = 0;           // can be reassigned
const baseUrl = 'https://example.com'; // cannot be reassigned
var oldStyle = 'avoid';     // legacy, don't use
```

| Keyword | Reassign? | Scope | Hoisting | Use it? |
|---------|-----------|-------|----------|---------|
| `const` | ❌ | Block `{ }` | TDZ (see topic 15) | ✅ **Default choice** |
| `let`   | ✅ | Block `{ }` | TDZ | ✅ When value must change |
| `var`   | ✅ | Function | Hoisted as `undefined` | ❌ Legacy code only |

### Important: `const` does not mean "frozen"
```js
const user = { name: 'admin' };
user.name = 'guest';   // ✅ allowed: we changed the CONTENTS
// user = {};          // ❌ TypeError: we tried to REASSIGN the variable
```

### Naming conventions
| Style | Example | Used for |
|-------|---------|----------|
| camelCase | `loginButton`, `expectedTitle` | variables, functions |
| PascalCase | `LoginPage`, `CartPage` | classes (Page Objects) |
| UPPER_SNAKE_CASE | `BASE_URL`, `DEFAULT_TIMEOUT` | constants that never change |

Rules: names can't start with a number, can't contain spaces or `-`, can't be reserved words (`class`, `return`, …),
and they are **case-sensitive** (`user` ≠ `User`).

Write descriptive names: `expectedErrorMessage` beats `msg2`.

> 🎭 **Playwright connection:** almost everything in a test is a `const`:
> ```js
> const loginButton = page.locator('#login');
> const expectedTitle = 'Dashboard';
> ```

---

## 4. Data Types

JavaScript has **7 primitive types** plus **objects**.

| Type | Example | Notes |
|------|---------|-------|
| `string` | `'admin'`, `"text"`, `` `template` `` | Text |
| `number` | `42`, `19.99`, `-1`, `NaN`, `Infinity` | Integers and decimals are the same type |
| `boolean` | `true`, `false` | Yes/no |
| `undefined` | `let x;` | Declared but not given a value |
| `null` | `let x = null;` | Intentionally "no value" |
| `bigint` | `9007199254740993n` | Very large integers |
| `symbol` | `Symbol('id')` | Unique identifiers (rare in tests) |
| `object` | `{}`, `[]`, functions, `null`* | Collections and complex data |

Use `typeof` to check a type:
```js
typeof 'hello'   // 'string'
typeof 42        // 'number'
typeof null      // 'object'  ← famous JS bug, kept for compatibility
typeof []        // 'object'  → use Array.isArray([]) instead
```

### undefined vs null
- `undefined`: JavaScript says "nothing has been assigned here yet"
- `null`: **you** say "this is empty on purpose"

### Decimal surprise
```js
0.1 + 0.2 === 0.3          // false! (0.30000000000000004)
(0.1 + 0.2).toFixed(2)     // '0.30'
```

> 🎭 **Playwright connection:** text read from the page is **always a string**.
> `await page.locator('.price').textContent()` returns `'$19.99'`, not the number `19.99`.
> You must convert it before doing maths (topic 6).

---

## 5. Operators

### Arithmetic
`+  -  *  /  %  **  ++  --`
```js
10 % 3   // 1   (remainder, handy for "is even?" checks)
2 ** 3   // 8   (power)
```

### Assignment
`=  +=  -=  *=  /=  %=`
```js
let total = 0;
total += 19.99;   // same as total = total + 19.99
```

### Comparison
`===  !==  >  <  >=  <=` (and the loose `==  !=`, see topic 6)

### Logical
| Operator | Meaning | Example |
|----------|---------|---------|
| `&&` | AND: both must be true | `isLoggedIn && isAdmin` |
| `\|\|` | OR: at least one true | `isAdmin \|\| isManager` |
| `!` | NOT: flips a boolean | `!isVisible` |

**Short-circuiting:** `&&` stops at the first falsy value, `||` stops at the first truthy value.
```js
const browser = process.env.BROWSER || 'chromium'; // default value pattern
```

> 🎭 **Playwright connection:** `test.skip(browserName === 'webkit' && isMobile, 'Not supported')`
> uses comparison and logical operators to decide when a test should run.

---

## 6. Type Conversion

### Explicit conversion (you do it on purpose) ✅
```js
Number('42')          // 42
Number('$19.99')      // NaN  ← must clean the string first
parseFloat('19.99 USD') // 19.99 (reads until it hits a non-number)
parseInt('3 items')   // 3
String(100)           // '100'
Boolean('')           // false
```

### Implicit coercion (JavaScript does it for you) ⚠️
```js
'5' + 2    // '52'  (+ with a string joins text)
'5' - 2    // 3     (- forces numbers)
'5' * '2'  // 10
```

### `==` vs `===`
| | `==` (loose) | `===` (strict) |
|---|---|---|
| Converts types first? | Yes | No |
| `5 == '5'` | `true` | `false` |
| `0 == false` | `true` | `false` |
| `null == undefined` | `true` | `false` |

**Rule: always use `===` and `!==`.** Playwright's `expect(x).toBe(y)` is also strict.

### Truthy and falsy
Only **8 values are falsy**. Everything else is truthy.

```
false   0   -0   0n   ''   null   undefined   NaN
```

Surprises: `'0'`, `'false'`, `[]`, `{}` are all **truthy**.

> 🎭 **Playwright connection:**
> ```js
> const priceText = await page.locator('.price').textContent(); // '$1,299.99'
> const price = parseFloat(priceText.replace(/[$,]/g, ''));    // 1299.99
> expect(price).toBeGreaterThan(1000);
> ```

---

## 7. Strings

### Template literals
Use backticks to put variables straight into text:
```js
const user = 'admin';
console.log(`Logged in as ${user}`);
const url = `${baseUrl}/products/${productId}`;
```
They can also span multiple lines.

### Essential methods (strings are **immutable**, so each method returns a NEW string)
| Method | Example | Result |
|--------|---------|--------|
| `.length` | `'admin'.length` | `5` |
| `.trim()` | `'  Welcome  '.trim()` | `'Welcome'` |
| `.toLowerCase()` / `.toUpperCase()` | `'Login'.toLowerCase()` | `'login'` |
| `.includes()` | `'Welcome admin'.includes('admin')` | `true` |
| `.startsWith()` / `.endsWith()` | `url.startsWith('https')` | `true` |
| `.split()` | `'a,b,c'.split(',')` | `['a','b','c']` |
| `.replace()` / `.replaceAll()` | `'$19.99'.replace('$', '')` | `'19.99'` |
| `.substring(start, end)` | `'ORD-12345'.substring(4)` | `'12345'` |
| `.slice(start, end)` | `'filename.png'.slice(-3)` | `'png'` |
| `.indexOf()` | `'hello'.indexOf('l')` | `2` |
| `.padStart()` | `'7'.padStart(3, '0')` | `'007'` |

> 🎭 **Playwright connection:** UI text often has extra spaces and line breaks.
> Normalise it before comparing:
> ```js
> const message = (await page.locator('.alert').textContent()).trim();
> expect(message.toLowerCase()).toContain('success');
> ```

---

## 8. Conditional Statements

### if / else if / else
```js
if (statusCode === 200) {
  console.log('OK');
} else if (statusCode === 404) {
  console.log('Not found');
} else {
  console.log('Other status');
}
```

### switch
Best when you compare **one value** against many fixed options. Don't forget `break`.
```js
switch (browserName) {
  case 'chromium': console.log('Chrome/Edge'); break;
  case 'firefox':  console.log('Firefox');     break;
  case 'webkit':   console.log('Safari');      break;
  default:         console.log('Unknown');
}
```
`switch` uses strict comparison (`===`).

### Ternary operator
A one-line if/else that **returns a value**:
```js
const env = isCI ? 'ci' : 'local';
```
Don't nest ternaries. Use if/else when there's more than one condition.

> 🎭 **Playwright connection:**
> ```js
> const baseURL = process.env.ENV === 'prod' ? 'https://shop.com' : 'https://staging.shop.com';
> ```

---

## 9. Loops

| Loop | Use when |
|------|----------|
| `for (let i = 0; i < n; i++)` | You know how many times, or need the index |
| `while (condition)` | Repeat until something changes (retry logic) |
| `do { } while (condition)` | Run **at least once**, then check |
| `for...of` | Loop over array values (topic 25, used most in tests) |

### break and continue
- `break`: exit the loop immediately
- `continue`: skip to the next iteration

```js
for (let i = 1; i <= 5; i++) {
  if (i === 2) continue; // skip 2
  if (i === 4) break;    // stop at 4
  console.log(i);        // 1, 3
}
```

### Avoid infinite loops
Always make sure the condition eventually becomes false (e.g. a max-attempts counter).

> 🎭 **Playwright connection:** retry loops are a classic pattern (although Playwright's
> auto-waiting means you rarely need to write one yourself):
> ```js
> let attempts = 0;
> while (attempts < 3 && !loggedIn) { attempts++; /* try again */ }
> ```

---

## 🏋️ Practice

Open [practice/exercises.js](practice/exercises.js), complete each `TODO`, then run:
```bash
node phase-1-foundation/practice/exercises.js
```
Compare with [practice/solutions.js](practice/solutions.js) only after you've tried.

1. **Validate login credentials**: check username/password and return a message
2. **Compare expected vs actual values**: report PASS/FAIL with strict equality
3. **Validate product prices**: convert price text to numbers and check ranges

## ✅ Self-check questions
1. Where does Playwright test code run: in the browser or in Node.js?
2. Why should `const` be your default?
3. What does `'10' + 5` give? What about `'10' - 5`?
4. Name all 8 falsy values.
5. Why is `textContent()` output a string, and how do you turn `'$49.50'` into `49.5`?
