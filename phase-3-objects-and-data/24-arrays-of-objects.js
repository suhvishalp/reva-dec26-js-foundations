// =============================================================
// Topic 24: Arrays of Objects (multiple sets of test data)
// Run: node phase-3-objects-and-data/24-arrays-of-objects.js
// =============================================================

// --- Step 1: One object per test case -----------------------------
const users = [
  { username: 'standard_user', password: 'secret_sauce', expected: 'success' },
  { username: 'locked_out_user', password: 'secret_sauce', expected: 'locked' },
  { username: 'problem_user', password: 'secret_sauce', expected: 'success' },
  { username: 'invalid_user', password: 'wrong', expected: 'invalid' },
];

// --- Step 2: Accessing items and their properties -----------------
console.log('--- Access ---');
console.log('Total test users   :', users.length);
console.log('First user         :', users[0]);
console.log('Second username    :', users[1].username);
console.log('Last expected      :', users[users.length - 1].expected);

// --- Step 3: Looping over every test case -------------------------
console.log('\n--- Loop ---');
for (const user of users) {
  console.log(`Login as ${user.username.padEnd(16)} → expect ${user.expected}`);
}

// --- Step 4: Products catalogue -----------------------------------
const products = [
  { id: 1, name: 'Sauce Labs Backpack', price: 29.99, inStock: true, category: 'bags' },
  { id: 2, name: 'Sauce Labs Bike Light', price: 9.99, inStock: true, category: 'accessories' },
  { id: 3, name: 'Sauce Labs Bolt T-Shirt', price: 15.99, inStock: false, category: 'clothing' },
  { id: 4, name: 'Sauce Labs Fleece Jacket', price: 49.99, inStock: true, category: 'clothing' },
];

// --- Step 5: Adding, updating and removing records ----------------
console.log('\n--- Modify records ---');
products.push({ id: 5, name: 'Sauce Labs Onesie', price: 7.99, inStock: true, category: 'clothing' });
products[2].inStock = true;                         // restock the T-shirt
console.log('Product count after push:', products.length);
console.log('T-shirt in stock now?   :', products[2].inStock);

// --- Step 6: Quick queries (preview of topic 26) ------------------
console.log('\n--- Queries ---');
const jacket = products.find((p) => p.name.includes('Jacket'));
const clothing = products.filter((p) => p.category === 'clothing');
const names = products.map((p) => p.name);
console.log('Find jacket   :', jacket);
console.log('Clothing count:', clothing.length);
console.log('All names     :', names);

// --- Step 7: Nested arrays of objects (orders with line items) ----
console.log('\n--- Nested: orders → items ---');
const orders = [
  { orderId: 'ORD-001', items: [{ productId: 1, qty: 2 }, { productId: 2, qty: 1 }] },
  { orderId: 'ORD-002', items: [{ productId: 4, qty: 1 }] },
];
for (const order of orders) {
  let orderTotal = 0;
  for (const item of order.items) {
    const product = products.find((p) => p.id === item.productId);
    orderTotal += product.price * item.qty;
  }
  console.log(`${order.orderId}: ${order.items.length} line(s), total $${orderTotal.toFixed(2)}`);
}

// --- Step 8: Display as a table ------------------------------------
console.log('\n--- console.table ---');
console.table(products.map(({ name, price, inStock }) => ({ name, price, inStock })));
