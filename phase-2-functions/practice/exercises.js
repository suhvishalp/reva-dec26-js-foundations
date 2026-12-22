// =============================================================
// Phase 2 Practice: complete each TODO, then run:
//   node phase-2-functions/practice/exercises.js
// =============================================================

// -------------------------------------------------------------
// Exercise 1: Reusable login step
// -------------------------------------------------------------
// Write a function `login(username, password = 'secret_sauce')` that
// RETURNS an array of step strings:
//   ['fill #user-name with <username>', 'fill #password with <password>', 'click #login-button']
// Then call it for 'standard_user' (default password) and 'problem_user' / 'abc'.

// TODO: function login(...)

// console.log(login('standard_user'));
// console.log(login('problem_user', 'abc'));

// -------------------------------------------------------------
// Exercise 2: Three ways to write a function
// -------------------------------------------------------------
// Write `formatPrice(amount, currency = '$')` returning e.g. '$19.99' (2 decimals)
// a) as a function declaration         → formatPriceDecl
// b) as a function expression          → formatPriceExpr
// c) as an arrow with implicit return  → formatPriceArrow

// TODO

// console.log(formatPriceDecl(19.989), formatPriceExpr(5), formatPriceArrow(100, '€'));

// -------------------------------------------------------------
// Exercise 3: Build a mini test runner with callbacks
// -------------------------------------------------------------
// 1. Create an empty array `tests`
// 2. Write `test(title, fn)` that pushes { title, fn } into `tests`
// 3. Write `expectToBe(actual, expected)` that throws an Error
//    `Expected <expected> but received <actual>` when they're not ===
// 4. Write `run()` that loops over tests, calls each fn inside try/catch,
//    prints ✅/❌ and a final summary "X passed, Y failed"
// 5. Register the 3 tests below (uncomment) and call run()

// TODO

// test('title is correct', () => expectToBe('Swag Labs', 'Swag Labs'));
// test('cart has 2 items', () => expectToBe(Number('2'), 2));
// test('price is 29.99', () => expectToBe(29.99 * 1, '29.99'));
// run();

// -------------------------------------------------------------
// Exercise 4: Closure-based test data generator
// -------------------------------------------------------------
// Write `createUserFactory(prefix)` returning a function that, on each call,
// returns a NEW user object:
//   { username: '<prefix>_1', email: '<prefix>_1@test.com' }, then _2, _3 ...
// Two factories must keep independent counters.

// TODO

// const makeAdmin = createUserFactory('admin');
// const makeBuyer = createUserFactory('buyer');
// console.log(makeAdmin(), makeAdmin(), makeBuyer());
