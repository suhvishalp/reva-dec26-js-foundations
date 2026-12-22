// =============================================================
// Topic 21: Object Methods & the `this` keyword
// Run: node phase-3-objects-and-data/21-object-methods.js
// =============================================================

// --- Step 1: A method uses `this` to reach its own object ---------
const cart = {
  owner: 'standard_user',
  items: [],

  addItem(name, price) {
    this.items.push({ name, price });     // this === cart
    return this.items.length;
  },

  removeItem(name) {
    this.items = this.items.filter((item) => item.name !== name);
  },

  getTotal() {
    let total = 0;
    for (const item of this.items) total += item.price;
    return Number(total.toFixed(2));
  },

  describe() {
    return `${this.owner}'s cart: ${this.items.length} item(s), total $${this.getTotal()}`;
  },
};

// --- Step 2: Method invocation ------------------------------------
console.log('--- Method invocation ---');
cart.addItem('Backpack', 29.99);
cart.addItem('Bike Light', 9.99);
cart.addItem('Fleece Jacket', 49.99);
console.log(cart.describe());
cart.removeItem('Bike Light');
console.log(cart.describe());

// --- Step 3: `this` is decided by HOW the function is called ---------
console.log('\n--- this depends on the call ---');
const loginPage = {
  url: '/login',
  open() {
    return `Opening ${this?.url}`;
  },
};
console.log('loginPage.open() →', loginPage.open());   // this = loginPage

const detached = loginPage.open;                       // copied without the object
console.log('detached()       →', detached(), '← `this` is lost!');

const fixed = loginPage.open.bind(loginPage);          // bind locks `this`
console.log('bound()          →', fixed());

// --- Step 4: Arrow functions don't have their own `this` -----------
console.log('\n--- Arrow functions & this ---');
const badPage = {
  title: 'Products',
  getTitle: () => this?.title,               // ❌ `this` here is NOT badPage
};
const goodPage = {
  title: 'Products',
  getTitle() { return this.title; },         // ✅
};
console.log('arrow method  :', badPage.getTitle());
console.log('regular method:', goodPage.getTitle());

// ...but arrows are PERFECT inside methods (they borrow the method's `this`)
const report = {
  suite: 'Checkout',
  tests: ['add item', 'pay'],
  print() {
    this.tests.forEach((t) => console.log(`  [${this.suite}] ${t}`)); // this = report ✅
  },
};
report.print();

// --- Step 5: Method chaining (return this) ---------------------------
console.log('\n--- Chaining ---');
const form = {
  values: {},
  fill(field, value) {
    this.values[field] = value;
    return this;                             // returning `this` enables chaining
  },
  submit() {
    console.log('  Submitting:', this.values);
    return this;
  },
};
form.fill('firstName', 'John').fill('lastName', 'Doe').fill('zip', '73301').submit();

// --- Step 6: 🎭 Preview: an object-based "page object" ----------------
console.log('\n--- Object-based page object (classes come in Phase 5) ---');
const inventoryPage = {
  selectors: { title: '.title', cartBadge: '.shopping_cart_badge' },
  addToCart(product) {
    const id = product.toLowerCase().replaceAll(' ', '-');
    console.log(`  click [data-test="add-to-cart-${id}"]`);
  },
  checkTitle() {
    console.log(`  expect(${this.selectors.title}).toHaveText('Products')`);
  },
};
inventoryPage.checkTitle();
inventoryPage.addToCart('Sauce Labs Backpack');
