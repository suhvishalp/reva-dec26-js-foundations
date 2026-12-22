// =============================================================
// Topic 54: Static Members (static properties & utility methods)
// Run: node phase-5-oop/54-static-members.js
// =============================================================

// --- Step 1: Static = belongs to the CLASS, not to instances -------
class Config {
  static BASE_URL = 'https://www.saucedemo.com';
  static DEFAULT_TIMEOUT = 30000;
  static BROWSERS = Object.freeze(['chromium', 'firefox', 'webkit']);

  static url(path) {
    return `${Config.BASE_URL}${path}`;
  }
}

console.log('--- Static properties & methods ---');
console.log('  Config.BASE_URL       :', Config.BASE_URL);
console.log('  Config.DEFAULT_TIMEOUT:', Config.DEFAULT_TIMEOUT);
console.log("  Config.url('/cart')   :", Config.url('/cart'));

// Not available on instances
const c = new Config();
console.log('  instance.BASE_URL     :', c.BASE_URL, '(statics are not on instances)');

// --- Step 2: 🎭 Test data generator utility --------------------------
console.log('\n--- Test data utilities ---');
class TestData {
  static #counter = 0;                         // private static

  static uniqueId() {
    TestData.#counter++;
    return `${Date.now().toString(36)}${TestData.#counter}`;
  }

  static uniqueEmail(prefix = 'user') {
    return `${prefix}_${TestData.uniqueId()}@test.com`;
  }

  static randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  static randomItem(array) {
    return array[TestData.randomInt(0, array.length - 1)];
  }

  static futureDate(daysAhead = 7) {
    const date = new Date();
    date.setDate(date.getDate() + daysAhead);
    return date.toISOString().split('T')[0];   // YYYY-MM-DD
  }
}
console.log('  uniqueEmail():', TestData.uniqueEmail());
console.log('  uniqueEmail():', TestData.uniqueEmail('buyer'));
console.log('  randomInt(1, 10):', TestData.randomInt(1, 10));
console.log('  randomItem(browsers):', TestData.randomItem(Config.BROWSERS));
console.log('  futureDate(30):', TestData.futureDate(30));

// --- Step 3: Formatting / parsing helpers -----------------------------
console.log('\n--- Formatting helpers ---');
class PriceUtils {
  static parse(text) {
    return parseFloat(text.replace(/[^0-9.]/g, ''));
  }
  static format(amount, currency = '$') {
    return `${currency}${amount.toFixed(2)}`;
  }
  static isSortedAscending(numbers) {
    return numbers.every((n, i) => i === 0 || numbers[i - 1] <= n);
  }
}
console.log("  parse('$1,299.99')  :", PriceUtils.parse('$1,299.99'));
console.log('  format(7.5)         :', PriceUtils.format(7.5));
console.log('  sorted [1, 5, 9]?   :', PriceUtils.isSortedAscending([1, 5, 9]));
console.log('  sorted [9, 1]?      :', PriceUtils.isSortedAscending([9, 1]));

// --- Step 4: Static factory methods ------------------------------------
console.log('\n--- Static factories ---');
class User {
  constructor(username, password, role) {
    this.username = username;
    this.password = password;
    this.role = role;
  }
  static admin() {
    return new User('admin', 'admin123', 'admin');
  }
  static customer(name = 'john') {
    return new User(name, `${name}123`, 'customer');
  }
  static fromJSON(json) {
    const { username, password, role } = JSON.parse(json);
    return new User(username, password, role);
  }
}
console.log(' ', User.admin());
console.log(' ', User.customer('jane'));
console.log(' ', User.fromJSON('{"username":"guest","password":"","role":"guest"}'));

// --- Step 5: Counting instances with a static property -----------------
console.log('\n--- Tracking instances ---');
class PageObject {
  static instances = 0;
  constructor(name) {
    this.name = name;
    PageObject.instances++;
  }
}
new PageObject('Login');
new PageObject('Cart');
console.log('  PageObject.instances:', PageObject.instances);

// --- When to use static vs instance ---
console.table([
  { use: 'static', when: 'no per-object state needed', example: 'TestData.uniqueEmail(), Config.BASE_URL' },
  { use: 'instance', when: 'needs this.page / object state', example: 'loginPage.login(user, pass)' },
]);
