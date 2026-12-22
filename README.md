# JavaScript for Playwright: Study Notes

> **Week 1:** JavaScript foundations → **Week 2:** Playwright test automation

These notes teach **only the JavaScript you need to write Playwright tests with confidence**, in the
order you'll need it. Every topic has:

- 📖 **Study notes** (the `README.md` in each phase folder): explanation, examples, common mistakes, and a *"🎭 Playwright connection"* box
- 💻 **Runnable code** (one `.js` file per topic): read the comments, run it, change it, break it
- 🏋️ **Practice** (`practice/` folder in each phase): exercises with separate solutions

---

## 🗺️ Learning Roadmap

| Phase | Folder | Topics | Why it matters for Playwright |
|-------|--------|--------|-------------------------------|
| 1 | [phase-1-foundation](phase-1-foundation/) | 1–9 | Variables, types, strings and conditions are the raw material of every assertion |
| 2 | [phase-2-functions](phase-2-functions/) | 10–18 | `test('name', () => {...})` *is* a function that receives a function |
| 3 | [phase-3-objects-and-data](phase-3-objects-and-data/) | 19–33 | Test data, fixtures `({ page })`, JSON files, regex assertions |
| 4 | [phase-4-async](phase-4-async/) ⭐ | 34–48 | **Every** Playwright action returns a Promise, so you need `await` |
| 5 | [phase-5-oop](phase-5-oop/) | 49–56 | Page Object Model (POM) is built with classes |
| 6 | [phase-6-bridge-to-playwright](phase-6-bridge-to-playwright/) | 57–62 | Modules, npm, env variables, and a **mini Playwright you build yourself** |

## 🌟 Must-Run Demos

| Demo | Command | Shows |
|------|---------|-------|
| Mini test runner from callbacks | `node phase-2-functions/17-callbacks.js` | How `test('name', () => {})` works inside |
| How `{ page }` is passed | `node phase-3-objects-and-data/27-destructuring.js` | Fixtures = parameter destructuring |
| **Removing `await`** ⭐ | `node phase-4-async/missing-await-demo.js` | Out-of-order steps, closed pages, false PASSes |
| Page Object Model | `node phase-5-oop/pom-example/login.test.js` | Classes, inheritance, composition, data-driven tests |
| Mini Playwright | `node phase-6-bridge-to-playwright/61-reading-playwright-code.js` | `test`, `describe`, `beforeEach`, `await expect` |

## 📅 Suggested 5-Day Schedule (Week 1)

| Day | Morning | Afternoon |
|-----|---------|-----------|
| Mon | Phase 1 (topics 1–9) | Phase 1 practice |
| Tue | Phase 2 (topics 10–18) | Phase 3 (topics 19–26) |
| Wed | Phase 3 (topics 27–33) + practice | Phase 4 (topics 34–40) |
| Thu | Phase 4 (topics 41–48) + practice ⭐ | Phase 5 (topics 49–56) |
| Fri | Phase 5 practice | Phase 6 bridge + final project |

> Phase 4 (async) is the one most people get wrong in Playwright. If you're short on time, cut something else, not this.

---

## ⚙️ Setup (do this first)

1. Install **Node.js LTS** from <https://nodejs.org> (v20 or newer)
2. Install **VS Code** from <https://code.visualstudio.com>
3. Check the install in a terminal:
   ```bash
   node -v     # v20.x or higher
   npm -v      # 10.x or higher
   ```
4. Open this folder in VS Code: `File → Open Folder…`
5. Run any example:
   ```bash
   node phase-1-foundation/01-introduction.js
   ```

### Run everything at once

```bash
npm run check        # runs every example file and reports any that fail
```

---

## 🧭 How to Study Each Topic

1. **Read** the topic section in the phase `README.md`
2. **Predict** what the code file prints *before* you run it
3. **Run** it: `node <file>.js`
4. **Modify** it: change values, remove an `await`, rename a variable, and see what breaks
5. **Explain** it: say out loud how this connects to Playwright

## ✅ End-of-Week Readiness Checklist

By Friday you should be able to explain, without notes:

- [ ] The difference between `let`, `const` and `var`, and why we default to `const`
- [ ] Why `===` is used in assertions instead of `==`
- [ ] What this line means: `test('login', async ({ page }) => { ... })`
  - `test` is a function, the second argument is an **arrow function** (a **callback**)
  - `async` makes it return a Promise
  - `{ page }` is **parameter destructuring** of a fixtures object
- [ ] What happens if you remove `await` from `await page.click('#login')`
- [ ] Why `forEach(async ...)` doesn't wait, and what to use instead (`for...of`)
- [ ] How `Promise.all` differs from awaiting things one by one
- [ ] How to write a `LoginPage` class with a constructor and async methods
- [ ] How `import { test, expect } from '@playwright/test'` works

---

## 📂 Repository Structure

```
javascript-revature/
├── README.md                          ← you are here
├── package.json                       ← npm scripts (npm run check)
├── scripts/run-all.js                 ← runs every example
├── phase-1-foundation/                ← topics 1–9
├── phase-2-functions/                 ← topics 10–18
├── phase-3-objects-and-data/          ← topics 19–33
├── phase-4-async/                     ← topics 34–48 ⭐
├── phase-5-oop/                       ← topics 49–56
├── phase-6-bridge-to-playwright/      ← topics 57–62 + final project
└── CHEATSHEET.md                      ← one-page JS-for-Playwright reference
```
