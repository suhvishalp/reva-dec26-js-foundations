// =============================================================
// Topic 7: Strings
// Run: node phase-1-foundation/07-strings.js
// =============================================================

// --- Step 1: Creating strings -------------------------------------
const single = 'single quotes';
const double = "double quotes";
const backtick = `backticks (template literal)`;
console.log(single, '|', double, '|', backtick);

// --- Step 2: Template literals ------------------------------------
console.log('\n--- Template literals ---');
const baseUrl = 'https://shop.example.com';
const productId = 42;
const username = 'admin';

console.log(`Logged in as ${username}`);
console.log(`Product URL: ${baseUrl}/products/${productId}`);
console.log(`Expressions work too: 2 + 3 = ${2 + 3}`);
console.log(`Status: ${productId > 40 ? 'in range' : 'out of range'}`);

const report = `
Test Report
-----------
User   : ${username}
Product: ${productId}
`;
console.log(report);

// --- Step 3: length and indexing -----------------------------------
console.log('--- length & indexing ---');
const title = 'Swag Labs';
console.log('length   :', title.length);
console.log('first    :', title[0]);
console.log('last     :', title[title.length - 1]);
console.log('at(-1)   :', title.at(-1));

// --- Step 4: trim(): remove surrounding whitespace ---------------
console.log('\n--- trim() ---');
const rawText = '   \n  Welcome, admin!  \t ';
console.log(`raw      : "${rawText}"`);
console.log(`trim     : "${rawText.trim()}"`);
console.log(`trimStart: "${'  hi  '.trimStart()}"`);
console.log(`trimEnd  : "${'  hi  '.trimEnd()}"`);

// --- Step 5: Case conversion --------------------------------------
console.log('\n--- case ---');
console.log('LOGIN SUCCESSFUL'.toLowerCase());
console.log('order confirmed'.toUpperCase());
// Case-insensitive comparison:
console.log("'Admin'.toLowerCase() === 'admin' →", 'Admin'.toLowerCase() === 'admin');

// --- Step 6: Searching: includes, startsWith, endsWith, indexOf -----
console.log('\n--- searching ---');
const message = 'Epic sadface: Username and password do not match';
console.log('includes("do not match") :', message.includes('do not match'));
console.log('includes("DO NOT MATCH") :', message.includes('DO NOT MATCH'), '(case-sensitive!)');
console.log('startsWith("Epic")       :', message.startsWith('Epic'));
console.log('endsWith("match")        :', message.endsWith('match'));
console.log('indexOf("sadface")       :', message.indexOf('sadface'));
console.log('indexOf("happy")         :', message.indexOf('happy'), '(-1 = not found)');

const currentUrl = 'https://shop.example.com/inventory.html';
console.log('URL contains /inventory  :', currentUrl.includes('/inventory'));

// --- Step 7: split(): string → array -----------------------------
console.log('\n--- split() ---');
console.log("'a,b,c'.split(',') →", 'a,b,c'.split(','));
const fullName = 'John Michael Doe';
const [firstName, , lastName] = fullName.split(' ');
console.log('First:', firstName, '| Last:', lastName);
console.log('URL parts:', currentUrl.split('/'));
console.log('Characters:', 'abc'.split(''));
// and back again with join()
console.log("['2024','01','15'].join('-') →", ['2024', '01', '15'].join('-'));

// --- Step 8: replace() and replaceAll() --------------------------
console.log('\n--- replace() ---');
const price = '$1,299.99';
console.log('replace("$", "")      →', price.replace('$', ''));
console.log('replace(",", "") only first →', '1,000,000'.replace(',', ''));
console.log('replaceAll(",", "")   →', '1,000,000'.replaceAll(',', ''));
console.log('regex /[$,]/g         →', price.replace(/[$,]/g, ''));

// --- Step 9: substring() and slice() -------------------------------
console.log('\n--- substring() / slice() ---');
const orderText = 'Order ID: ORD-12345';
console.log('substring(10)      →', orderText.substring(10));
console.log('substring(10, 13)  →', orderText.substring(10, 13));
console.log('slice(-5)          →', orderText.slice(-5), '(negative = from the end)');
const orderNumber = orderText.split('-')[1];
console.log('split approach     →', orderNumber);

// --- Step 10: Other helpful methods ---------------------------------
console.log('\n--- other helpers ---');
console.log("'7'.padStart(3, '0') →", '7'.padStart(3, '0'));
console.log("'ab'.repeat(3)       →", 'ab'.repeat(3));
console.log("'Hello'.charAt(1)    →", 'Hello'.charAt(1));

// --- Step 11: Strings are immutable ---------------------------------
let status = 'pending';
status.toUpperCase();              // ignored
console.log('\nImmutable:', status);
status = status.toUpperCase();     // reassign
console.log('Reassigned:', status);

// --- Playwright preview: normalising UI text --------------------------
console.log('\n--- Playwright preview ---');
const alertText = '\n   Thank you for your ORDER!   \n';
const normalised = alertText.trim().toLowerCase();
console.log('Normalised alert:', normalised);
console.log('Contains "thank you for your order"?', normalised.includes('thank you for your order'));
