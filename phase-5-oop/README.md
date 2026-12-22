# Phase 5: Object-Oriented JavaScript

**Objective:** Prepare for the **Page Object Model (POM)** design pattern used in almost every Playwright framework.

| # | Topic | Code file |
|---|-------|-----------|
| 49 | Introduction to OOP | [49-intro-oop.js](49-intro-oop.js) |
| 50 | Classes and constructors | [50-classes-constructors.js](50-classes-constructors.js) |
| 51 | Instance members & `this` | [51-instance-members.js](51-instance-members.js) |
| 52 | Asynchronous methods | [52-async-methods.js](52-async-methods.js) |
| 53 | Encapsulation | [53-encapsulation.js](53-encapsulation.js) |
| 54 | Static members | [54-static-members.js](54-static-members.js) |
| 55 | Inheritance | [55-inheritance.js](55-inheritance.js) |
| 56 | Composition & dependency injection | [56-composition.js](56-composition.js) |
| 🎭 | **Full Page Object Model example** | [pom-example/](pom-example/) |
| 🏋️ | Practice | [practice/exercises.js](practice/exercises.js) → [practice/solutions.js](practice/solutions.js) |

---

## 49. Introduction to OOP

**Object-Oriented Programming** organises code around **objects** that bundle:
- **State**: data (properties), e.g. a page's URL and its locators
- **Behaviour**: actions (methods), e.g. `login()`, `addToCart()`

| Term | Meaning | Analogy |
|------|---------|---------|
| **Class** | A blueprint | The architectural plan of a house |
| **Object / instance** | A thing built from the blueprint | An actual house |
| **Property** | Data stored on the object | Number of rooms |
| **Method** | A function on the object | Open the door |

### The four pillars (in plain words)
| Pillar | Meaning | Topic |
|--------|---------|-------|
| **Encapsulation** | Hide internal details, expose a simple interface | 53 |
| **Abstraction** | Callers use `loginPage.login()` without knowing the selectors | 49–52 |
| **Inheritance** | A class reuses another class's code (`extends`) | 55 |
| **Polymorphism** | Different classes respond to the same method in their own way | 55 |

> 🎭 **Why POM?** Without it, selectors are copy-pasted across dozens of tests. When the UI changes,
> you fix 40 files. With POM, each page's selectors and actions live in **one class**, so you fix one place.

---

## 50. Classes and Constructors

```js
class LoginPage {
  constructor(page) {          // runs automatically when you call `new`
    this.page = page;          // store what the object needs
    this.url = '/login';
  }
}

const loginPage = new LoginPage(page);   // create an instance
```

| Piece | Role |
|-------|------|
| `class Name {}` | Defines the blueprint (PascalCase name) |
| `constructor(...)` | Sets up the new object's initial state. Only one per class |
| `new Name(args)` | Creates a fresh object, runs the constructor with `this` = the new object, returns it |
| `this` | Inside the class, "the current object" |

Key facts:
- Calling a class **without `new`** throws a `TypeError`
- Classes are **not hoisted** (TDZ, see topic 15)
- Each `new` creates an **independent** object
- `typeof LoginPage` is `'function'`: classes are special functions under the hood (prototypes)

---

## 51. Instance Members: Properties, Methods, `this`

```js
class CartPage {
  itemCount = 0;                        // class field (instance property with a default)

  constructor(page) {
    this.page = page;                   // instance property set in the constructor
  }

  addItem() {                           // instance method (shared by all instances)
    this.itemCount++;                   // `this` = the instance the method was called on
    return this;                        // return `this` → enables chaining
  }
}
```

- **Properties** = per-object data (`this.x`)
- **Methods** = defined once on the class and shared by every instance
- Inside methods, always use `this.` to reach properties or call other methods (`this.open()`)

⚠️ Passing a method as a callback loses `this` (`setTimeout(cart.addItem)`). Use an arrow wrapper (`() => cart.addItem()`) or `.bind(cart)`.

---

## 52. Asynchronous Methods

Methods can be `async`, which is exactly how Page Object actions are written:

```js
class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.locator('#username');   // locators are created synchronously
    this.password = page.locator('#password');
    this.loginButton = page.locator('#login');
  }

  async goto() {
    await this.page.goto('/login');
  }

  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}

// In a test
const loginPage = new LoginPage(page);
await loginPage.goto();
await loginPage.login('admin', 'admin123');
```

Rules:
- Every async method returns a Promise, so **callers must `await` it** too
- `await` every Playwright action **inside** the method
- ⚠️ A **constructor can't be `async`**. Do async setup in a separate method (`await page.goto()`, `init()`)
  or a static async factory (`static async create()`)

---

## 53. Encapsulation: Private Fields, Getters and Setters

### Private fields (`#`)
```js
class ApiClient {
  #token;                              // private: only accessible inside the class
  constructor(token) { this.#token = token; }
  #buildHeaders() {                    // private method
    return { Authorization: `Bearer ${this.#token}` };
  }
}
new ApiClient('x').#token;            // ❌ SyntaxError
```

### Getters and setters
Look like properties, act like methods:
```js
class User {
  #email;
  get email() { return this.#email; }                  // user.email
  set email(value) {                                    // user.email = 'x'
    if (!value.includes('@')) throw new Error('Invalid email');
    this.#email = value;
  }
  get displayName() { return `${this.first} ${this.last}`; }  // computed, read-only
}
```

> 🎭 **Playwright connection:** keep raw selectors private and expose meaningful actions/locators.
> Tests should call `loginPage.login()` instead of reaching into `#selectors`.

---

## 54. Static Members

`static` members belong to the **class itself**, not to instances. Call them on the class name.

```js
class TestData {
  static BASE_URL = 'https://shop.com';
  static #counter = 0;

  static uniqueEmail() {
    TestData.#counter++;
    return `user${Date.now()}_${TestData.#counter}@test.com`;
  }
}

TestData.BASE_URL;        // ✅
TestData.uniqueEmail();   // ✅
new TestData().uniqueEmail; // undefined: not on instances
```

Use for: **utility methods** (data generators, formatters), **constants**, **factories** (`static async create()`).

---

## 55. Inheritance: `extends`, `super`, overriding

```js
class BasePage {
  constructor(page) {
    this.page = page;
    this.header = page.locator('.header');
  }
  async navigate(path) { await this.page.goto(path); }
  async getTitle() { return this.page.title(); }
}

class LoginPage extends BasePage {          // LoginPage IS A BasePage
  constructor(page) {
    super(page);                            // ⚠️ MUST call super() before using `this`
    this.loginButton = page.locator('#login');
  }
  async navigate() {                        // override the parent's method
    await super.navigate('/login');         // ...and still reuse it
  }
}
```

| Keyword | Meaning |
|---------|---------|
| `extends` | Inherit all methods/properties from the parent |
| `super(args)` | Call the parent constructor (required in child constructors, before `this`) |
| `super.method()` | Call the parent's version of an overridden method |
| `instanceof` | `loginPage instanceof BasePage` → `true` |

> 🎭 **Playwright connection:** a `BasePage` holds things shared by every page: header, footer, navigation menu,
> `waitForPageLoad()`, `takeScreenshot()`. Every page class extends it.
> ⚠️ Keep hierarchies shallow (1–2 levels). Deep inheritance becomes hard to follow.

---

## 56. Composition & Dependency Injection

**Composition** = building objects **from other objects** ("has a") instead of inheriting ("is a").

```js
class HeaderComponent {
  constructor(page) {
    this.cartIcon = page.locator('.cart');
  }
  async openCart() { await this.cartIcon.click(); }
}

class InventoryPage {
  constructor(page) {
    this.page = page;
    this.header = new HeaderComponent(page);  // InventoryPage HAS A header
  }
}
await inventoryPage.header.openCart();
```

**Dependency injection** = giving an object what it needs **through its constructor** instead of creating it inside.
That's why every Page Object receives `page`:

```js
class LoginPage {
  constructor(page) {       // 👈 the dependency is INJECTED
    this.page = page;
  }
}
```

Benefits: the same class works with any page/browser/context; it's testable (you can inject a fake page, as we do
in these notes!); and responsibilities stay clear.

| Inheritance ("is a") | Composition ("has a") |
|---|---|
| `LoginPage extends BasePage` | `InventoryPage` has a `HeaderComponent` |
| Shares code via a parent | Shares code via reusable parts |
| Rigid if deep | Flexible ✅ (prefer it for UI components) |

> 🎭 **Playwright connection:** Playwright **fixtures** take this one step further: they inject ready-made
> page objects into your tests:
> ```js
> const test = base.extend({
>   loginPage: async ({ page }, use) => { await use(new LoginPage(page)); },
> });
> test('login', async ({ loginPage }) => { await loginPage.login('admin', 'admin123'); });
> ```

---

## 🎭 Full POM Example

[pom-example/](pom-example/) contains a complete mini framework running against the fake page:

```
pom-example/
├── pages/
│   ├── BasePage.js          ← shared behaviour (inheritance parent)
│   ├── LoginPage.js         ← extends BasePage
│   ├── InventoryPage.js     ← extends BasePage + HAS A HeaderComponent (composition)
│   ├── CartPage.js          ← extends BasePage + HAS A HeaderComponent
│   └── HeaderComponent.js   ← reusable UI component
├── fake-browser.js          ← simulated Playwright page for a small shop
├── mini-test.js             ← a tiny test()/expect() runner built from plain JS
└── login.test.js            ← tests using the page objects (incl. data-driven + beforeEach)
```

Things to notice in `login.test.js`:
- `async ({ page }) => {}`: parameter destructuring of the fixtures object (topic 27)
- `for (const { username, password, error } of invalidLogins)`: data-driven tests (topic 24/25)
- `new LoginPage(page)`: dependency injection (topic 56)
- `await` on every page-object call (topic 42)
- One test fails **on purpose** so you can see what a failure report looks like
Run it: `node phase-5-oop/pom-example/login.test.js`

## 🏋️ Practice
[practice/exercises.js](practice/exercises.js): build `BasePage`, `LoginPage` and `CartPage` classes with async methods,
private fields, a static helper, inheritance and composition.

## ✅ Self-check questions
1. What's the difference between a class and an instance?
2. What does `new` do, step by step?
3. Why can't a constructor be `async`, and what do you do instead?
4. Why must `super()` come before `this` in a child constructor?
5. Why does every Page Object take `page` in its constructor?
6. When would you choose composition over inheritance?
