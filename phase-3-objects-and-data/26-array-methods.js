// =============================================================
// Topic 26: Array Processing: map, filter, find, some, every,
//           includes, reduce (+ findIndex, sort, chaining)
// Run: node phase-3-objects-and-data/26-array-methods.js
// =============================================================

const products = [
  { name: 'Backpack', price: 29.99, inStock: true, category: 'bags' },
  { name: 'Bike Light', price: 9.99, inStock: true, category: 'accessories' },
  { name: 'Bolt T-Shirt', price: 15.99, inStock: false, category: 'clothing' },
  { name: 'Fleece Jacket', price: 49.99, inStock: true, category: 'clothing' },
  { name: 'Onesie', price: 7.99, inStock: true, category: 'clothing' },
];

// --- Step 1: map(): transform every item (same length) -------------
console.log('--- map ---');
const names = products.map((p) => p.name);
const pricesWithTax = products.map((p) => +(p.price * 1.08).toFixed(2));
console.log('names        :', names);
console.log('with 8% tax  :', pricesWithTax);

// 🎭 Converting UI price text to numbers
const priceTexts = ['$29.99', '$9.99', '$15.99'];        // allTextContents()
const priceNumbers = priceTexts.map((t) => parseFloat(t.replace('$', '')));
console.log('parsed prices:', priceNumbers);

// --- Step 2: filter(): keep items that match ------------------------
console.log('\n--- filter ---');
const inStock = products.filter((p) => p.inStock);
const cheap = products.filter((p) => p.price < 20);
console.log('in stock :', inStock.map((p) => p.name));
console.log('under $20:', cheap.map((p) => p.name));

// --- Step 3: find() / findIndex(): first match ---------------------
console.log('\n--- find / findIndex ---');
const jacket = products.find((p) => p.name === 'Fleece Jacket');
const missing = products.find((p) => p.name === 'Hat');
console.log('find jacket :', jacket);
console.log('find hat    :', missing, '(undefined when nothing matches)');
console.log('index of T-Shirt:', products.findIndex((p) => p.name.includes('T-Shirt')));

// --- Step 4: some() / every(): yes/no questions ---------------------
console.log('\n--- some / every ---');
console.log('some out of stock?   :', products.some((p) => !p.inStock));
console.log('every price > 0?     :', products.every((p) => p.price > 0));
console.log('every item in stock? :', products.every((p) => p.inStock));

// --- Step 5: includes(): exact value present? -----------------------
console.log('\n--- includes ---');
console.log("names.includes('Onesie') :", names.includes('Onesie'));
console.log("names.includes('onesie') :", names.includes('onesie'), '(case-sensitive)');

// --- Step 6: reduce(): combine everything into ONE value ----------
console.log('\n--- reduce ---');
//                       accumulator, current item     starting value
const total = products.reduce((sum, p) => sum + p.price, 0);
console.log('total price:', total.toFixed(2));

const mostExpensive = products.reduce((max, p) => (p.price > max.price ? p : max));
console.log('most expensive:', mostExpensive.name);

// Group by category
const byCategory = products.reduce((groups, p) => {
  groups[p.category] = groups[p.category] || [];
  groups[p.category].push(p.name);
  return groups;
}, {});
console.log('grouped:', byCategory);

// Count test results
const results = ['pass', 'fail', 'pass', 'skip', 'pass'];
const counts = results.reduce((acc, r) => {
  acc[r] = (acc[r] || 0) + 1;
  return acc;
}, {});
console.log('result counts:', counts);

// --- Step 7: Chaining methods ---------------------------------------
console.log('\n--- chaining ---');
const affordableClothingNames = products
  .filter((p) => p.category === 'clothing')
  .filter((p) => p.inStock)
  .map((p) => `${p.name} ($${p.price})`);
console.log(affordableClothingNames);

// --- Step 8: 🎭 Realistic assertions --------------------------------
console.log('\n--- Playwright-style assertions ---');
function expectEqual(actual, expected, label) {
  const pass = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(`${pass ? '✅' : '❌'} ${label}`);
}

// Sort "Price (low to high)" check
const uiPrices = [7.99, 9.99, 15.99, 29.99, 49.99];
expectEqual(uiPrices, [...uiPrices].sort((a, b) => a - b), 'prices sorted low → high');

// Every product name starts with a capital letter
console.log(
  products.every((p) => /^[A-Z]/.test(p.name)) ? '✅' : '❌',
  'all names capitalised'
);

// Cart total equals sum of item prices
const cartItems = [29.99, 9.99];
const displayedTotal = 39.98;
expectEqual(+cartItems.reduce((a, b) => a + b, 0).toFixed(2), displayedTotal, 'cart total matches');

// --- Step 9: Original array is unchanged ----------------------------
console.log('\nOriginal still has', products.length, 'products (map/filter/find do not mutate)');
