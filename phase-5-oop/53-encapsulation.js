// =============================================================
// Topic 53: Encapsulation (private fields, getters and setters)
// Run: node phase-5-oop/53-encapsulation.js
// =============================================================

// --- Step 1: The problem: everything is public ----------------------
console.log('--- Public data can be broken from outside ---');
class OpenAccount {
  constructor() {
    this.balance = 100;
  }
}
const open = new OpenAccount();
open.balance = -9999;              // nothing stops this
console.log('  balance:', open.balance);

// --- Step 2: Private fields with # -----------------------------------
console.log('\n--- Private fields ---');
class BankAccount {
  #balance = 0;                    // private field
  #transactions = [];

  constructor(owner, initial) {
    this.owner = owner;            // public
    this.#balance = initial;
  }

  deposit(amount) {
    if (amount <= 0) throw new Error('Deposit must be positive');
    this.#balance += amount;
    this.#log('deposit', amount);
  }

  withdraw(amount) {
    if (amount > this.#balance) throw new Error('Insufficient funds');
    this.#balance -= amount;
    this.#log('withdraw', amount);
  }

  #log(type, amount) {             // private method
    this.#transactions.push({ type, amount });
  }

  // --- Step 3: Getter: read like a property --------------------
  get balance() {
    return this.#balance;
  }

  get history() {
    return [...this.#transactions];  // return a COPY so outsiders can't mutate it
  }
}

const account = new BankAccount('admin', 100);
account.deposit(50);
account.withdraw(30);
console.log('  balance (getter):', account.balance);
console.log('  history:', account.history);

account.balance = 1_000_000;        // no setter → ignored (TypeError in strict mode)
console.log('  after trying to set balance:', account.balance);
console.log('  #balance visible in keys?', Object.keys(account));
// account.#balance;                // ❌ SyntaxError: Private field must be declared in an enclosing class

try {
  account.withdraw(1000);
} catch (error) {
  console.log('  ❌', error.message);
}

// --- Step 4: Setters: validate on assignment ---------------------------
console.log('\n--- Getters & setters ---');
class TestUser {
  #email = '';

  constructor(firstName, lastName, email) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;             // goes through the setter!
  }

  get email() {
    return this.#email;
  }

  set email(value) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      throw new Error(`Invalid email: "${value}"`);
    }
    this.#email = value.toLowerCase();
  }

  get fullName() {                  // computed, read-only property
    return `${this.firstName} ${this.lastName}`;
  }
}

const user = new TestUser('John', 'Doe', 'John.Doe@Test.com');
console.log('  email   :', user.email, '(normalised by the setter)');
console.log('  fullName:', user.fullName);
try {
  user.email = 'not-an-email';
} catch (error) {
  console.log('  ❌', error.message);
}

// --- Step 5: 🎭 Encapsulated Page Object ---------------------------------
console.log('\n--- Encapsulated Page Object ---');
class LoginPage {
  // Selectors are an implementation detail → private
  #selectors = {
    username: '#user-name',
    password: '#password',
    submit: '#login-button',
    error: '[data-test="error"]',
  };

  constructor(page) {
    this.page = page;
  }

  // Tests use meaningful actions instead of raw selectors
  login(username, password) {
    console.log(`  fill ${this.#selectors.username} = ${username}`);
    console.log(`  fill ${this.#selectors.password} = ${'*'.repeat(password.length)}`);
    console.log(`  click ${this.#selectors.submit}`);
  }

  get errorSelector() {             // expose read-only access when needed
    return this.#selectors.error;
  }
}
const loginPage = new LoginPage({});
loginPage.login('standard_user', 'secret_sauce');
console.log('  error selector (read-only):', loginPage.errorSelector);
console.log('  👉 If a selector changes, only the private map inside LoginPage changes.');
