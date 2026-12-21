// =============================================================
// Topic 3: Variables and Constants (let, const, var)
// Run: node phase-1-foundation/03-variables.js
// =============================================================

// --- Step 1: const, for values that never get reassigned ---------
const BASE_URL = 'https://www.saucedemo.com';
const expectedTitle = 'Swag Labs';
console.log('BASE_URL:', BASE_URL);
console.log('expectedTitle:', expectedTitle);

// BASE_URL = 'https://other.com';  // ❌ TypeError: Assignment to constant variable.
// Uncomment the line above to see the error.

// --- Step 2: let, for values that change -------------------------
let loginAttempts = 0;
loginAttempts = loginAttempts + 1;
loginAttempts += 1;
loginAttempts++;
console.log('\nloginAttempts after 3 increments:', loginAttempts); // 3

// --- Step 3: const objects CAN be modified (contents, not binding) ---
const testUser = { username: 'standard_user', role: 'customer' };
testUser.role = 'admin'; // ✅ allowed: changing a property
console.log('\nModified const object:', testUser);
// testUser = {};        // ❌ not allowed: reassigning the variable

// --- Step 4: Block scope: let/const live inside { } ---------------
if (true) {
  const insideBlock = 'I only exist inside this if-block';
  let alsoInside = 'me too';
  console.log('\nInside block:', insideBlock, '|', alsoInside);
}
// console.log(insideBlock); // ❌ ReferenceError: insideBlock is not defined

// --- Step 5: Why we avoid var -------------------------------------
// var ignores block scope, so it "leaks" out of { }
if (true) {
  var leaky = 'I escaped the block!';
}
console.log('\nvar leaked out:', leaky);

// var also allows re-declaring the same name: an easy way to create bugs
var status = 'passed';
var status = 'failed'; // no error, silently overwritten
console.log('var re-declared silently:', status);
// let status2 = 1; let status2 = 2; // ❌ SyntaxError (good! let protects you)

// --- Step 6: Declaring without a value ----------------------------
let actualTitle; // undefined until assigned
console.log('\nactualTitle before assignment:', actualTitle);
actualTitle = 'Swag Labs';
console.log('actualTitle after assignment :', actualTitle);
// const mustHaveValue; // ❌ SyntaxError: const must be initialised

// --- Step 7: Naming conventions ----------------------------------
const DEFAULT_TIMEOUT = 30000;          // UPPER_SNAKE_CASE → fixed config
const loginButtonSelector = '#login';   // camelCase → normal variables
class LoginPage {}                      // PascalCase → classes (Page Objects)

console.log('\nNaming examples:', DEFAULT_TIMEOUT, loginButtonSelector, LoginPage.name);

// ❌ Invalid names (uncomment to see SyntaxError):
// let 1user = 'x';      // can't start with a number
// let user-name = 'x';  // no hyphens
// let class = 'x';      // reserved word

// --- Playwright preview -------------------------------------------
// In a real test, nearly everything is const:
//   const usernameInput = page.locator('#user-name');
//   const expectedUrl = `${BASE_URL}/inventory.html`;
console.log('\nPreview → expected URL:', `${BASE_URL}/inventory.html`);
