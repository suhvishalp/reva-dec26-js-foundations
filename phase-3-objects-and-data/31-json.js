// =============================================================
// Topic 31: JSON (structure, JSON.parse, JSON.stringify)
// Run: node phase-3-objects-and-data/31-json.js
// =============================================================
const fs = require('node:fs');
const path = require('node:path');

// --- Step 1: JS object vs JSON text --------------------------------
console.log('--- Object vs JSON ---');
const userObject = { username: 'admin', age: 30, active: true, tags: ['smoke'], manager: null };
const userJson = '{"username":"admin","age":30,"active":true,"tags":["smoke"],"manager":null}';
console.log('object type:', typeof userObject);
console.log('JSON type  :', typeof userJson, '← JSON is just TEXT');

// --- Step 2: JSON.stringify(): object → JSON string ----------------
console.log('\n--- JSON.stringify ---');
console.log(JSON.stringify(userObject));
console.log('\nPretty printed (2 spaces):');
console.log(JSON.stringify(userObject, null, 2));

// Only selected keys
console.log('\nOnly username & age:', JSON.stringify(userObject, ['username', 'age']));

// What gets lost
const tricky = {
  fn: () => 'hi',            // dropped
  missing: undefined,        // dropped
  date: new Date('2024-01-15T10:00:00Z'), // becomes a string
  nan: NaN,                  // becomes null
};
console.log('Lost in conversion:', JSON.stringify(tricky));

// --- Step 3: JSON.parse(): JSON string → object ----------------------
console.log('\n--- JSON.parse ---');
const parsed = JSON.parse(userJson);
console.log('parsed.username:', parsed.username);
console.log('parsed.tags[0] :', parsed.tags[0]);

// Invalid JSON throws, so handle it
const badJsonExamples = [
  "{'username': 'admin'}",   // single quotes ❌
  '{username: "admin"}',     // unquoted key ❌
  '{"a": 1,}',               // trailing comma ❌
];
for (const bad of badJsonExamples) {
  try {
    JSON.parse(bad);
  } catch (error) {
    console.log(`❌ ${bad.padEnd(22)} → ${error.name}`);
  }
}

// --- Step 4: Reading a JSON test-data file -------------------------
console.log('\n--- Loading test data from a file ---');

// Option A: require() parses JSON files automatically (CommonJS)
const testData = require('./data/users.json');
console.log('Environment:', testData.environment, '| users:', testData.users.length);

// Option B: read the text and parse it yourself
const filePath = path.join(__dirname, 'data', 'users.json');
const text = fs.readFileSync(filePath, 'utf8');
const data = JSON.parse(text);
for (const { username, expectedResult } of data.users) {
  console.log(`  ${username.padEnd(16)} → ${expectedResult}`);
}

// --- Step 5: Writing JSON (e.g. saving a test report) ---------------
console.log('\n--- Writing JSON ---');
const report = {
  run: '2024-01-15',
  results: [
    { test: 'login', status: 'passed', duration: 1200 },
    { test: 'checkout', status: 'failed', duration: 3400 },
  ],
};
const outFile = path.join(require('node:os').tmpdir(), 'js-playwright-report.json');
fs.writeFileSync(outFile, JSON.stringify(report, null, 2));
console.log('Saved report to', outFile);
const reloaded = JSON.parse(fs.readFileSync(outFile, 'utf8'));
console.log('Reloaded failed tests:', reloaded.results.filter((r) => r.status === 'failed').map((r) => r.test));

// --- Step 6: 🎭 Simulated API request / response ---------------------
console.log('\n--- API body round-trip ---');
// Sending: objects are serialised to JSON
const requestBody = JSON.stringify({ username: 'admin', password: 'admin123' });
console.log('Request body sent :', requestBody);

// Receiving: the server sends JSON text back, which we parse
const responseText = '{"status":"ok","data":{"token":"eyJhbGci...","expiresIn":3600}}';
const body = JSON.parse(responseText);   // Playwright: const body = await response.json();
console.log('Token received    :', body.data.token);
console.log('Token present?    :', Boolean(body?.data?.token));

// --- Step 7: Deep copy with JSON (with caveats from topic 29) -------
const copy = JSON.parse(JSON.stringify(testData));
copy.users[0].username = 'modified';
console.log('\nOriginal unchanged:', testData.users[0].username);
