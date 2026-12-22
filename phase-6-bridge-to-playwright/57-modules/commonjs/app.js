// =============================================================
// Topic 57a: CommonJS module: IMPORTING with require()
// Run: node phase-6-bridge-to-playwright/57-modules/commonjs/app.js
// =============================================================

// 1. Import specific things with destructuring
const { calculateTax, formatPrice, Cart } = require('./math-utils');

// 2. Or import the whole module object
const mathUtils = require('./math-utils');

// 3. Built-in Node modules (prefix 'node:')
const path = require('node:path');

// 4. JSON files can be required directly
const testData = require('../../../phase-3-objects-and-data/data/users.json');

console.log('--- Using imported functions ---');
const cart = new Cart().add('Backpack', 29.99).add('Bike Light', 9.99);
console.log('total :', formatPrice(cart.total()));
console.log('tax   :', formatPrice(calculateTax(cart.total())));
console.log('whole module keys:', Object.keys(mathUtils));
console.log('TAX_RATE exported?', 'TAX_RATE' in mathUtils, '(kept private)');

console.log('\n--- Built-in module ---');
console.log('this file name:', path.basename(__filename));

console.log('\n--- JSON via require ---');
console.log('users in JSON:', testData.users.map((u) => u.username));

// Modules are cached: requiring twice gives the SAME object
console.log('\nsame object on second require?', require('./math-utils') === mathUtils);

// 🎭 Playwright (CommonJS style):
//   const { test, expect } = require('@playwright/test');
//   const { LoginPage } = require('../pages/LoginPage');
