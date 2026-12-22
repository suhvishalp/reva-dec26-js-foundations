// =============================================================
// Topic 60: Dates, Random and Unique Test Data
// Run: node phase-6-bridge-to-playwright/60-dates-and-test-data.js
// =============================================================
const { randomUUID } = require('node:crypto');

// --- Step 1: Creating dates -------------------------------------------
console.log('--- Creating dates ---');
const now = new Date();
const fixed = new Date('2024-03-15T10:30:00Z');       // ISO string (recommended)
const fromParts = new Date(2024, 0, 15);              // ⚠️ month is 0-based → January
console.log('now       :', now.toISOString());
console.log('fixed     :', fixed.toISOString());
console.log('fromParts :', fromParts.toDateString(), '(month 0 = January!)');
console.log('Date.now():', Date.now(), '(ms since 1 Jan 1970)');

// --- Step 2: Reading parts ----------------------------------------------
console.log('\n--- Reading parts ---');
console.log('year :', fixed.getUTCFullYear());
console.log('month:', fixed.getUTCMonth() + 1, '(add 1 for humans)');
console.log('day  :', fixed.getUTCDate());
console.log('weekday (0=Sun):', fixed.getUTCDay());

// --- Step 3: Formatting -------------------------------------------------
console.log('\n--- Formatting ---');
const pad = (n) => String(n).padStart(2, '0');
function formatDate(date, style = 'YYYY-MM-DD') {
  const y = date.getFullYear();
  const m = pad(date.getMonth() + 1);
  const d = pad(date.getDate());
  return style === 'MM/DD/YYYY' ? `${m}/${d}/${y}` : `${y}-${m}-${d}`;
}
console.log('YYYY-MM-DD :', formatDate(fromParts));
console.log('MM/DD/YYYY :', formatDate(fromParts, 'MM/DD/YYYY'));
console.log('toLocaleDateString en-US:', fixed.toLocaleDateString('en-US', { timeZone: 'UTC' }));
console.log('toLocaleDateString en-GB:', fixed.toLocaleDateString('en-GB', { timeZone: 'UTC' }));

// --- Step 4: Date arithmetic (booking forms, expiry dates) -------------
console.log('\n--- Date arithmetic ---');
function addDays(date, days) {
  const copy = new Date(date);              // don't mutate the original!
  copy.setDate(copy.getDate() + days);
  return copy;
}
const checkIn = addDays(fromParts, 7);
const checkOut = addDays(checkIn, 3);
console.log('check-in :', formatDate(checkIn));
console.log('check-out:', formatDate(checkOut));
const nights = (checkOut - checkIn) / (1000 * 60 * 60 * 24);  // subtracting dates gives ms
console.log('nights   :', nights);
console.log('check-out after check-in?', checkOut > checkIn);

// --- Step 5: Random values ---------------------------------------------
console.log('\n--- Random values ---');
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomItem = (arr) => arr[randomInt(0, arr.length - 1)];
const randomString = (length) =>
  Array.from({ length }, () => 'abcdefghijklmnopqrstuvwxyz0123456789'[randomInt(0, 35)]).join('');
console.log('randomInt(1, 6)   :', randomInt(1, 6));
console.log('randomItem        :', randomItem(['chromium', 'firefox', 'webkit']));
console.log('randomString(8)   :', randomString(8));
console.log('randomUUID()      :', randomUUID());

// --- Step 6: 🎭 A unique test-data factory ----------------------------
console.log('\n--- Unique user factory ---');
function createTestUser(overrides = {}) {
  const id = `${Date.now()}${randomInt(100, 999)}`;
  return {
    firstName: 'Test',
    lastName: `User${id.slice(-4)}`,
    email: `qa+${id}@example.com`,
    password: `Pw!${randomString(10)}`,
    dateOfBirth: formatDate(new Date(1990, randomInt(0, 11), randomInt(1, 28))),
    ...overrides,
  };
}
console.log(createTestUser());
console.log(createTestUser({ firstName: 'Admin' }));

// --- Step 7: Timing a step ------------------------------------------------
console.log('\n--- Measuring duration ---');
const start = performance.now();
for (let i = 0; i < 1e6; i++);
console.log(`loop took ${(performance.now() - start).toFixed(2)}ms`);
