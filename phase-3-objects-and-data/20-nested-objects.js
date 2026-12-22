// =============================================================
// Topic 20: Nested Objects (hierarchical test data)
// Run: node phase-3-objects-and-data/20-nested-objects.js
// =============================================================

// --- Step 1: A realistic nested test-data object ------------------
const testData = {
  environment: 'qa',
  baseUrl: 'https://qa.shop.com',
  users: {
    admin: { username: 'admin', password: 'admin123', permissions: ['read', 'write', 'delete'] },
    customer: { username: 'john', password: 'john123', permissions: ['read'] },
  },
  checkout: {
    shipping: {
      firstName: 'John',
      lastName: 'Doe',
      address: { street: '123 Main St', city: 'Austin', zip: '73301' },
    },
    payment: { method: 'card', last4: '4242' },
  },
};

// --- Step 2: Accessing nested values with dots --------------------
console.log('--- Dot chains ---');
console.log('admin username :', testData.users.admin.username);
console.log('shipping city  :', testData.checkout.shipping.address.city);
console.log('payment last4  :', testData.checkout.payment.last4);

// --- Step 3: Mixing dot & bracket notation ------------------------
console.log('\n--- Dynamic access ---');
const role = 'customer';
console.log(`${role} password:`, testData.users[role].password);
console.log("testData['checkout']['shipping']['firstName']:", testData['checkout']['shipping']['firstName']);

// --- Step 4: Arrays inside objects ---------------------------------
console.log('\n--- Arrays inside objects ---');
console.log('admin permissions      :', testData.users.admin.permissions);
console.log('first admin permission :', testData.users.admin.permissions[0]);
console.log('admin can delete?      :', testData.users.admin.permissions.includes('delete'));
console.log('customer can delete?   :', testData.users.customer.permissions.includes('delete'));

// --- Step 5: Storing a nested reference in a variable ---------------
console.log('\n--- Shortcut variables ---');
const address = testData.checkout.shipping.address;
console.log(`Fill address: ${address.street}, ${address.city} ${address.zip}`);

// --- Step 6: Updating nested values --------------------------------
testData.checkout.shipping.address.zip = '78701';
testData.users.guest = { username: 'guest', password: '', permissions: [] }; // add a whole new user
console.log('\nUpdated zip :', testData.checkout.shipping.address.zip);
console.log('Users now   :', Object.keys(testData.users));

// --- Step 7: The danger: missing intermediate objects -------------
console.log('\n--- Missing levels crash ---');
try {
  console.log(testData.checkout.billing.address.city); // billing doesn't exist
} catch (error) {
  console.log(`${error.name}: ${error.message}`);
}
console.log('Safe with ?. →', testData.checkout.billing?.address?.city); // topic 30

// --- Step 8: Pretty-print nested objects ---------------------------
console.log('\n--- Full structure (JSON.stringify with indentation) ---');
console.log(JSON.stringify(testData.checkout, null, 2));
