// =============================================================
// Topic 49: Introduction to OOP (classes, objects, state, behaviour)
// Run: node phase-5-oop/49-intro-oop.js
// =============================================================

// --- Step 1: The problem: procedural test code ---------------------
// Selectors and steps are scattered and repeated in every test.
console.log('--- Without OOP (procedural) ---');
function testValidLogin() {
  console.log("  fill('#user-name', 'standard_user')");
  console.log("  fill('#password', 'secret_sauce')");
  console.log("  click('#login-button')");
}
function testLockedUser() {
  console.log("  fill('#user-name', 'locked_out_user')");   // same selectors repeated...
  console.log("  fill('#password', 'secret_sauce')");
  console.log("  click('#login-button')");
}
testValidLogin();
testLockedUser();
console.log('  ❌ If #login-button changes, every test must be edited.');

// --- Step 2: Bundling state + behaviour in an object ----------------
console.log('\n--- An object with state & behaviour ---');
const loginPageObject = {
  // STATE (data)
  selectors: { username: '#user-name', password: '#password', button: '#login-button' },
  // BEHAVIOUR (methods)
  login(user, pass) {
    console.log(`  fill('${this.selectors.username}', '${user}')`);
    console.log(`  fill('${this.selectors.password}', '${pass}')`);
    console.log(`  click('${this.selectors.button}')`);
  },
};
loginPageObject.login('standard_user', 'secret_sauce');

// --- Step 3: A class: a blueprint for many objects -----------------
console.log('\n--- A class (blueprint) and instances (objects) ---');
class Car {
  constructor(brand, color) {
    this.brand = brand;      // state
    this.color = color;
    this.speed = 0;
  }
  accelerate(amount) {       // behaviour
    this.speed += amount;
    return `${this.brand} is going ${this.speed} km/h`;
  }
}
const car1 = new Car('Toyota', 'red');
const car2 = new Car('Tesla', 'white');
console.log(' ', car1.accelerate(50));
console.log(' ', car2.accelerate(80));
console.log('  car1 and car2 have independent state:', car1.speed, car2.speed);

// --- Step 4: 🎭 The same idea as a Page Object ------------------------
console.log('\n--- Page Object (preview) ---');
class LoginPage {
  constructor(pageName) {
    this.pageName = pageName;
    this.usernameInput = '#user-name';     // selectors defined ONCE
    this.passwordInput = '#password';
    this.loginButton = '#login-button';
  }
  login(username, password) {
    console.log(`  [${this.pageName}] fill ${this.usernameInput} = ${username}`);
    console.log(`  [${this.pageName}] fill ${this.passwordInput} = ${password}`);
    console.log(`  [${this.pageName}] click ${this.loginButton}`);
  }
}
const loginPage = new LoginPage('LoginPage');
loginPage.login('standard_user', 'secret_sauce');
loginPage.login('locked_out_user', 'secret_sauce');
console.log('  ✅ Selector changes now happen in ONE place.');

// --- Step 5: The four pillars at a glance ----------------------------
console.table([
  { pillar: 'Encapsulation', meaning: 'hide internals, expose simple methods', pom: 'tests call login(), not raw selectors' },
  { pillar: 'Abstraction', meaning: 'focus on WHAT, not HOW', pom: 'loginPage.login(user, pass)' },
  { pillar: 'Inheritance', meaning: 'reuse a parent class', pom: 'LoginPage extends BasePage' },
  { pillar: 'Polymorphism', meaning: 'same method, different behaviour', pom: 'each page has its own navigate()' },
]);
