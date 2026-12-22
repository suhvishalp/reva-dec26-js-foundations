# 🏁 Final Project: Data-Driven Checkout Test Runner

Build a small test framework against the simulated shop from Phase 5
([../../phase-5-oop/pom-example/fake-browser.js](../../phase-5-oop/pom-example/fake-browser.js)), using **every phase** of this week.

## What you'll build

```
62-final-project/
├── data/scenarios.json     ← test data (given)
├── starter/runner.js       ← YOUR work (TODO steps)
└── solution/runner.js      ← reference solution (peek only when stuck!)
```

Run your version: `node phase-6-bridge-to-playwright/62-final-project/starter/runner.js`
Run the solution: `node phase-6-bridge-to-playwright/62-final-project/solution/runner.js`

## Requirements

| # | Requirement | Phase / topic |
|---|-------------|---------------|
| 1 | Load `data/scenarios.json` and read the environment with `process.env.TEST_ENV ?? 'qa'` | 31, 59 |
| 2 | Re-use the page objects from `phase-5-oop/pom-example/pages` via `require` | 57, 50–56 |
| 3 | For **each** scenario (sequentially, `for...of` + `await`): open a fresh page, log in, add every product, then check the cart badge count and the cart item names | 25, 27, 42, 47 |
| 4 | Scenarios with `"expectLoginError"` must check the error message with a **regex** | 32 |
| 5 | Wrap each scenario in `try/catch/finally`; record `{ name, status, durationMs, error? }` | 43, 44 |
| 6 | Run the `smokeChecks` **concurrently** with `Promise.allSettled` (each gets its own page) | 45, 46 |
| 7 | Print a summary with `filter`, `map` and `reduce`: totals, failed names, slowest test | 26 |
| 8 | Write a JSON report (`JSON.stringify(report, null, 2)`) to the OS temp folder | 31 |
| 9 | Use a `static` helper for product-name → id conversion, and keep at least one private (`#`) field | 53, 54 |

## Expected output (roughly)
```
Environment: qa
▶ standard user buys two items ............ ✅ (312ms)
▶ standard user buys one item ............. ✅ (241ms)
▶ locked out user is blocked .............. ✅ (130ms)
▶ wrong expected count (demo failure) ..... ❌ expected cart count 3, got 2

Smoke checks (concurrent):
  ✅ login page loads
  ✅ inventory shows 4 products
  ❌ cart is reachable without login: ...

Summary: 3 passed, 1 failed | slowest: standard user buys two items (312ms)
Report written to /tmp/final-project-report.json
```

> Two failures are **intentional**: the "demo failure" scenario has a wrong expected count, and the shop
> correctly redirects anonymous users away from `/cart`. Reading failure messages is part of the exercise.
> Could you change the smoke check so it verifies the redirect instead?

## Stretch goals
- Add a `--only=<text>` command-line filter using `process.argv` (topic 2)
- Add a retry helper for failed scenarios (topic 44)
- Convert the runner to ES modules (`.mjs`) with top-level `await` (topic 57)
