# Phase 3: Objects and Test Data Management

**Objective:** Learn to represent and manage test data: users, products, config, API responses.

| # | Topic | Code file |
|---|-------|-----------|
| 19 | Objects | [19-objects.js](19-objects.js) |
| 20 | Nested objects | [20-nested-objects.js](20-nested-objects.js) |
| 21 | Object methods & `this` | [21-object-methods.js](21-object-methods.js) |
| 22 | Object utilities | [22-object-utilities.js](22-object-utilities.js) |
| 23 | Arrays | [23-arrays.js](23-arrays.js) |
| 24 | Arrays of objects | [24-arrays-of-objects.js](24-arrays-of-objects.js) |
| 25 | Iterating collections | [25-iterating.js](25-iterating.js) |
| 26 | Array processing | [26-array-methods.js](26-array-methods.js) |
| 27 | Destructuring ⭐ | [27-destructuring.js](27-destructuring.js) |
| 28 | Spread and rest | [28-spread-rest.js](28-spread-rest.js) |
| 29 | Value vs reference | [29-value-vs-reference.js](29-value-vs-reference.js) |
| 30 | Modern operators `?.` `??` | [30-modern-operators.js](30-modern-operators.js) |
| 31 | JSON | [31-json.js](31-json.js) + [data/users.json](data/users.json) |
| 32 | Regular expressions | [32-regex.js](32-regex.js) |
| 33 | Set and Map | [33-set-map.js](33-set-map.js) |
| 🏋️ | Practice: data-driven testing | [practice/exercises.js](practice/exercises.js) → [practice/solutions.js](practice/solutions.js) |

---

## 19. Objects

An **object** groups related data as **key: value** pairs (called **properties**).

```js
const user = {
  username: 'standard_user',
  password: 'secret_sauce',
  isActive: true,
  'favourite-color': 'blue',   // keys with special characters need quotes
};
```

### Reading and writing properties
| Notation | Example | When to use |
|----------|---------|-------------|
| Dot | `user.username` | Normal case: key is a valid identifier you know in advance |
| Bracket | `user['favourite-color']`, `user[key]` | Key has special chars **or** is stored in a variable |

```js
user.email = 'a@b.com';      // add
user.isActive = false;       // update
delete user.password;        // remove
'email' in user;             // true: check if a key exists
user.missing;                // undefined (no error)
```

### Shorthand properties
```js
const username = 'admin';
const role = 'manager';
const account = { username, role };   // same as { username: username, role: role }
```

> 🎭 **Playwright connection:** test data, config and locator maps are objects:
> ```js
> const selectors = { username: '#user-name', password: '#password', login: '#login-button' };
> await page.fill(selectors.username, user.username);
> ```
> `playwright.config.js` exports one big object: `{ testDir, timeout, use: { baseURL, headless } }`.

---

## 20. Nested Objects

Objects can contain objects and arrays, which lets you model hierarchical test data.

```js
const testData = {
  env: 'qa',
  users: {
    admin:    { username: 'admin', password: 'admin123' },
    customer: { username: 'john',  password: 'john123' },
  },
  checkout: { address: { city: 'Austin', zip: '73301' } },
};

testData.users.admin.username;        // 'admin'
testData.checkout.address.zip;        // '73301'
testData['users']['customer'].password;
const role = 'admin';
testData.users[role].password;        // dynamic access
```

⚠️ Accessing deeper into something that doesn't exist **crashes**:
`testData.payment.card` → `TypeError: Cannot read properties of undefined`. The fix is optional chaining (topic 30).

---

## 21. Object Methods and `this`

A **method** is a function stored as an object property. Inside it, **`this`** refers to
**the object the method was called on** (the object before the dot).

```js
const cart = {
  items: [],
  addItem(name) {                  // method shorthand
    this.items.push(name);         // this === cart
    return this.items.length;
  },
  count() {
    return this.items.length;
  },
};
cart.addItem('Backpack');          // this = cart
```

### Rules of `this`
| How it's called | `this` is |
|-----------------|-----------|
| `obj.method()` | `obj` |
| `const f = obj.method; f()` | `undefined` (lost!) |
| Arrow function | `this` from the surrounding code (arrows have no own `this`) |

👉 **Use regular/shorthand methods in objects and classes, not arrows**, when you need `this`.

> 🎭 **Playwright connection:** in a Page Object, `this.page` and `this.loginButton` are exactly this concept (Phase 5).

---

## 22. Object Utilities

| Method | Returns | Example result |
|--------|---------|----------------|
| `Object.keys(obj)` | Array of keys | `['username', 'password']` |
| `Object.values(obj)` | Array of values | `['admin', 'admin123']` |
| `Object.entries(obj)` | Array of `[key, value]` pairs | `[['username','admin'], ...]` |
| `Object.fromEntries(arr)` | Object from pairs | reverse of `entries` |
| `Object.assign(target, src)` | Copies properties | merging (older style) |
| `Object.freeze(obj)` | Makes properties read-only | protect constants |

```js
for (const [field, value] of Object.entries(formData)) {
  console.log(`fill ${field} with ${value}`);   // fill every form field in one loop
}
```

---

## 23. Arrays

An **array** is an ordered list. Indexes start at **0**.

```js
const browsers = ['chromium', 'firefox', 'webkit'];
browsers[0];                 // 'chromium'
browsers.length;             // 3
browsers[browsers.length - 1]; // last item
browsers.at(-1);             // last item (modern)
```

### Adding and removing
| Method | Does | Changes original? |
|--------|------|-------------------|
| `push(x)` | Add to end | ✅ |
| `pop()` | Remove from end | ✅ |
| `unshift(x)` | Add to start | ✅ |
| `shift()` | Remove from start | ✅ |
| `splice(i, n, ...items)` | Remove/insert at index | ✅ |
| `slice(start, end)` | Copy a portion | ❌ |
| `concat(arr)` | Join arrays | ❌ |
| `indexOf(x)` / `includes(x)` | Search | ❌ |
| `sort()` / `reverse()` | Reorder | ✅ (use `toSorted()` for a copy) |
| `join(sep)` | Array → string | ❌ |

⚠️ `sort()` sorts **as strings** by default: `[10, 9, 1].sort()` → `[1, 10, 9]`. For numbers use `sort((a, b) => a - b)`.

> 🎭 **Playwright connection:** `await page.locator('.item-name').allTextContents()` returns an **array of strings**.
> Sorting tests compare that array with a sorted copy.

---

## 24. Arrays of Objects

The **most common test-data structure**: one object per test case.

```js
const users = [
  { username: 'standard_user',   password: 'secret_sauce', shouldLogin: true },
  { username: 'locked_out_user', password: 'secret_sauce', shouldLogin: false },
];
users[1].username;   // 'locked_out_user'
```

You'll filter it, find in it and loop over it to generate tests (data-driven testing).

---

## 25. Iterating Collections

| Loop | Iterates over | Use for |
|------|---------------|---------|
| `for...of` | **Values** of arrays, strings, Sets, Maps | ✅ Arrays (and works with `await`!) |
| `for...in` | **Keys** of an object | Objects (prefer `Object.entries`) |
| `forEach(cb)` | Array values, via a callback | Short synchronous loops (no `break`, **no `await`**) |
| classic `for` | Indexes | Need the index or custom stepping |

```js
for (const user of users) { }             // values
for (const key in user) { }               // keys
users.forEach((user, index) => { });      // callback
for (const [i, user] of users.entries()) { } // index + value with for...of
```

⚠️ Don't use `for...in` on arrays: it gives string indexes (`'0'`, `'1'`) and can include unexpected keys.

> 🎭 **Playwright connection:** data-driven tests are generated with `for...of`:
> ```js
> for (const { username, password } of users) {
>   test(`login as ${username}`, async ({ page }) => { ... });
> }
> ```

---

## 26. Array Processing

These methods take a **callback** (Phase 2!) and don't change the original array.

| Method | Returns | Question it answers |
|--------|---------|---------------------|
| `map(fn)` | New array, same length | "Transform every item" |
| `filter(fn)` | New array, possibly shorter | "Which items match?" |
| `find(fn)` | First match or `undefined` | "Give me *the* item that…" |
| `findIndex(fn)` | Index or `-1` | "Where is it?" |
| `some(fn)` | `true`/`false` | "Does **at least one** match?" |
| `every(fn)` | `true`/`false` | "Do **all** match?" |
| `includes(x)` | `true`/`false` | "Is this exact value present?" |
| `reduce(fn, start)` | Single value | "Combine everything into one" (sum, count, group) |

```js
const prices = [29.99, 9.99, 15.99];
prices.map(p => p * 2);
prices.filter(p => p < 20);
prices.find(p => p > 10);
prices.some(p => p > 25);           // true
prices.every(p => p > 0);           // true
prices.reduce((sum, p) => sum + p, 0); // 55.97
```

**Chaining:** `products.filter(p => p.inStock).map(p => p.name)`

> 🎭 **Playwright connection:**
> ```js
> const prices = (await page.locator('.price').allTextContents())
>   .map(t => parseFloat(t.replace('$', '')));
> const sorted = [...prices].sort((a, b) => a - b);
> expect(prices).toEqual(sorted);   // verify "Price low → high" sorting
> ```

---

## 27. Destructuring ⭐

Destructuring **unpacks** values from objects/arrays into variables.

### Object destructuring (matched by **name**)
```js
const user = { username: 'admin', password: 'admin123', role: 'manager' };
const { username, password } = user;
const { role: userRole } = user;            // rename
const { email = 'none@test.com' } = user;   // default
const { address: { city } = {} } = user;    // nested (with safe default)
```

### Array destructuring (matched by **position**)
```js
const [first, second] = ['chromium', 'firefox', 'webkit'];
const [, , third] = ['a', 'b', 'c'];       // skip items
let a = 1, b = 2;
[a, b] = [b, a];                           // swap
```

### Parameter destructuring ⭐⭐: the key to Playwright fixtures
```js
// Without destructuring
function login(credentials) {
  console.log(credentials.username, credentials.password);
}
// With parameter destructuring
function login({ username, password }) {
  console.log(username, password);
}
login({ username: 'admin', password: 'admin123' });
```

> 🎭 **Playwright connection: this is what `{ page }` means!**
> ```js
> test('Verify login', async ({ page }) => {
>   // Playwright calls your function with a FIXTURES OBJECT:
>   //   yourFn({ page, context, browser, browserName, request, ... })
>   // { page } pulls out just the `page` property.
> });
> test('multi', async ({ page, browserName }) => { ... });  // grab several
> ```

---

## 28. Spread and Rest (`...`)

Same three dots, opposite jobs:
- **Spread** *expands* an array or object into individual items: used on the **right** side / in calls
- **Rest** *collects* the remaining items into one: used on the **left** side / in parameters

```js
// Spread: copy & merge
const copy = [...browsers];
const all = [...desktop, ...mobile];
const merged = { ...defaults, ...overrides };   // later keys win
const updated = { ...user, password: 'new' };   // copy + change one field
Math.max(...[3, 9, 2]);                          // spread into arguments

// Rest: extract
const { password, ...safeUser } = user;          // everything except password
const [head, ...tail] = [1, 2, 3, 4];
function log(first, ...others) { }
```

> 🎭 **Playwright connection:** `playwright.config.js` uses spread for device presets:
> ```js
> projects: [{ name: 'Mobile Safari', use: { ...devices['iPhone 13'] } }]
> ```
> Test-data builders: `const user = { ...defaultUser, ...overrides }`.

---

## 29. Value vs Reference

| | Primitives (string, number, boolean…) | Objects (objects, arrays, functions) |
|---|---|---|
| Stored as | The value itself | A **reference** (address) to the data |
| `b = a` copies | The value | The **reference** (both point to the SAME object) |
| `===` compares | Values | References (are they the *same* object?) |

```js
const original = { name: 'admin' };
const alias = original;
alias.name = 'hacker';
console.log(original.name);   // 'hacker' 😱 same object!

{ a: 1 } === { a: 1 }          // false (two different objects)
```

### Shallow vs deep copy
| Technique | Depth |
|-----------|-------|
| `{ ...obj }`, `[...arr]`, `Object.assign({}, obj)` | **Shallow**: nested objects are still shared |
| `structuredClone(obj)` | **Deep**: fully independent ✅ |
| `JSON.parse(JSON.stringify(obj))` | Deep, but loses functions, Dates, `undefined` |

> 🎭 **Playwright connection:** if tests share one test-data object and one test mutates it,
> other tests break unpredictably (flaky!). Copy before modifying: `const user = structuredClone(baseUser)`.
> This is also why `expect(a).toBe(b)` fails for two equal-looking objects. Use **`toEqual`** for deep comparison.

---

## 30. Modern Operators: `?.` and `??`

### Optional chaining `?.`
Safely reads deep properties. Returns `undefined` instead of crashing.
```js
response.data?.user?.address?.city   // undefined if any link is missing
users?.[0]?.name                     // arrays
config.onFail?.()                    // call only if it exists
```

### Nullish coalescing `??`
Gives a default **only** for `null` or `undefined`, unlike `||`, which also replaces `0`, `''` and `false`.
```js
const retries = config.retries ?? 2;   // 0 stays 0 ✅
const retries2 = config.retries || 2;  // 0 becomes 2 ❌
```

Also: `??=`, `||=`, `&&=` (logical assignment): `options.timeout ??= 30000;`

> 🎭 **Playwright connection:** `retries: process.env.CI ? 2 : 0`, `workers: process.env.WORKERS ?? undefined`,
> reading optional fields from API responses: `const token = body?.data?.token;`

---

## 31. JSON

**JSON** (JavaScript Object Notation) is a **text format** for data: API responses, config files, test data files.

JSON rules (stricter than JS objects):
- Keys **must** be in double quotes: `{"name": "admin"}`
- Strings use **double quotes only**
- No functions, `undefined`, comments or trailing commas
- Values: string, number, boolean, null, array, object

| Method | Converts | Example |
|--------|----------|---------|
| `JSON.stringify(obj)` | Object → JSON string | Sending a request body, logging |
| `JSON.stringify(obj, null, 2)` | Pretty-printed | Readable logs/files |
| `JSON.parse(text)` | JSON string → object | Reading responses/files |

```js
const users = require('./data/users.json');   // Node can load JSON files directly
const text = fs.readFileSync('data.json', 'utf8');
const data = JSON.parse(text);
```
⚠️ `JSON.parse` throws on invalid JSON, so wrap it in `try/catch` when the input is untrusted.

> 🎭 **Playwright connection:**
> ```js
> const response = await request.post('/api/login', { data: { username, password } });
> const body = await response.json();          // parses JSON for you
> expect(body.token).toBeTruthy();
> ```
> Test data often lives in `testdata/users.json` and is imported into test files.

---

## 32. Regular Expressions

A **regex** is a pattern for matching text. Written between slashes: `/pattern/flags`.

### Cheat sheet
| Pattern | Matches |
|---------|---------|
| `abc` | literal "abc" |
| `.` | any character |
| `\d` / `\D` | digit / non-digit |
| `\w` | letter, digit or `_` |
| `\s` | whitespace |
| `[abc]` / `[^abc]` | one of / none of |
| `[a-z0-9]` | ranges |
| `*` `+` `?` | 0+, 1+, 0 or 1 |
| `{3}` `{2,5}` | exact count / range |
| `^` / `$` | start / end of string |
| `( )` | capture group |
| `\.` `\$` | escape special characters |

| Flag | Meaning |
|------|---------|
| `i` | case-insensitive |
| `g` | global (all matches) |

### Methods
```js
/^\d{5}$/.test('73301');                     // true/false
'Order #ORD-48213'.match(/ORD-(\d+)/)[1];    // '48213' (capture group)
'Total: $1,299.99'.match(/[\d,.]+/)[0];      // '1,299.99'
'a1b2c3'.match(/\d/g);                       // ['1','2','3']
'$1,299'.replace(/[$,]/g, '');               // '1299'
new RegExp(`welcome ${name}`, 'i');          // dynamic pattern
```

> 🎭 **Playwright connection:** regex is used **everywhere** in Playwright assertions for dynamic text:
> ```js
> await expect(page).toHaveURL(/.*inventory/);
> await expect(page).toHaveTitle(/swag labs/i);
> await expect(page.locator('.order-id')).toHaveText(/ORD-\d{5}/);
> page.getByRole('button', { name: /log in/i });
> ```

---

## 33. Collections: Set and Map

### Set: unique values
```js
const tags = new Set(['@smoke', '@login', '@smoke']);
tags.size;            // 2 (duplicates removed)
tags.add('@cart'); tags.has('@login'); tags.delete('@login');
const unique = [...new Set(array)];   // de-duplicate an array
```

### Map: key/value pairs with any key type
```js
const results = new Map();
results.set('login', 'passed');
results.get('login');     // 'passed'
results.has('cart');      // false
results.size;
for (const [test, status] of results) { }
```

| | Object | Map |
|---|---|---|
| Key types | strings/symbols | **anything** |
| Keeps insertion order | mostly | ✅ always |
| Size | `Object.keys(o).length` | `map.size` |
| Best for | fixed structured data | dynamic lookups, counters, caches |

> 🎭 **Playwright connection:** check that a product list has **no duplicates**:
> `expect(new Set(names).size).toBe(names.length)`.

---

## 🏋️ Practice: Data-Driven Testing

```js
const users = [
  { username: 'admin', password: 'admin123' },
  { username: 'customer', password: 'customer123' },
];

for (const { username, password } of users) {
  console.log(username, password);
}
```

See [practice/exercises.js](practice/exercises.js) for the full data-driven exercise set.

## ✅ Self-check questions
1. When must you use bracket notation instead of dot notation?
2. What's the difference between `map`, `filter` and `find`?
3. Explain `async ({ page }) => {}` in terms of parameter destructuring.
4. Why does `{ ...user }` not fully protect nested data? What does?
5. `config.retries || 2` vs `config.retries ?? 2` when retries is `0`: what happens in each?
6. Write a regex that matches an order ID like `ORD-12345`.
