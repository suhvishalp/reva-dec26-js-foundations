// =============================================================
// Topic 51: Instance Members (properties, methods, this)
// Run: node phase-5-oop/51-instance-members.js
// =============================================================

class ShoppingCart {
  // --- Class fields: instance properties with defaults -------------
  items = [];
  discount = 0;

  constructor(owner) {
    // --- Properties set from constructor arguments ---------------
    this.owner = owner;
  }

  // --- Instance methods ----------------------------------------
  addItem(name, price, qty = 1) {
    this.items.push({ name, price, qty });
    return this;                                 // enables chaining
  }

  removeItem(name) {
    this.items = this.items.filter((item) => item.name !== name);
    return this;
  }

  applyDiscount(percent) {
    this.discount = percent;
    return this;
  }

  getSubtotal() {
    return this.items.reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  getTotal() {
    const subtotal = this.getSubtotal();         // calling another method via `this`
    return Number((subtotal * (1 - this.discount / 100)).toFixed(2));
  }

  getItemCount() {
    return this.items.reduce((count, item) => count + item.qty, 0);
  }

  summary() {
    return `${this.owner}: ${this.getItemCount()} item(s), total $${this.getTotal()}`;
  }
}

// --- Step 1: Using instance members --------------------------------
console.log('--- Instance members ---');
const cart = new ShoppingCart('standard_user');
cart.addItem('Backpack', 29.99);
cart.addItem('Bike Light', 9.99, 2);
console.log(' ', cart.summary());
console.log('  items:', cart.items);

// --- Step 2: Method chaining ----------------------------------------
console.log('\n--- Chaining (methods return this) ---');
const cart2 = new ShoppingCart('problem_user')
  .addItem('Onesie', 7.99)
  .addItem('Fleece Jacket', 49.99)
  .applyDiscount(10)
  .removeItem('Onesie');
console.log(' ', cart2.summary());

// --- Step 3: Each instance has its own properties --------------------
console.log('\n--- Separate state ---');
console.log('  cart items :', cart.items.length, '| cart2 items:', cart2.items.length);

// --- Step 4: Methods are shared (defined once on the prototype) ------
console.log('\n--- Shared methods ---');
console.log('  same addItem function?', cart.addItem === cart2.addItem);
console.log('  own properties:', Object.keys(cart), '(methods are not listed)');

// --- Step 5: Losing `this` --------------------------------------------
console.log('\n--- Losing this ---');
const detachedSummary = cart.summary;
try {
  detachedSummary();
} catch (error) {
  console.log(`  ${error.name}: ${error.message}`);
}
const bound = cart.summary.bind(cart);
console.log('  bound   →', bound());
const wrapped = () => cart.summary();
console.log('  wrapped →', wrapped());

// --- Step 6: Arrow-function class fields keep `this` ------------------
console.log('\n--- Arrow function fields ---');
class Counter {
  count = 0;
  increment = () => {          // arrow field: `this` is always the instance
    this.count++;
    return this.count;
  };
}
const counter = new Counter();
const inc = counter.increment;  // detached, but still works
inc();
inc();
console.log('  counter.count:', counter.count);

// --- Step 7: 🎭 Page Object with instance members ----------------------
console.log('\n--- Page Object ---');
class InventoryPage {
  constructor(page) {
    this.page = page;
    this.title = '.title';
    this.cartBadge = '.shopping_cart_badge';
  }
  addToCartButton(productName) {     // method that BUILDS a selector
    const id = productName.toLowerCase().replaceAll(' ', '-');
    return `[data-test="add-to-cart-${id}"]`;
  }
  addProduct(productName) {
    console.log(`  click ${this.addToCartButton(productName)}`);
  }
}
const inventory = new InventoryPage({});
inventory.addProduct('Sauce Labs Backpack');
inventory.addProduct('Sauce Labs Bike Light');
