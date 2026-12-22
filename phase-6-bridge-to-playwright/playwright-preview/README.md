# Playwright Preview (for Week 2)

These files are **real Playwright code**. They need `@playwright/test`, so they are **not** run by `npm run check`.
Read them now and you should recognise every line from this week's JavaScript.

```
playwright-preview/
├── playwright.config.js   ← an exported config OBJECT (19), env vars (59), ternaries (8), spread (28)
├── data/users.js          ← test data module: array of objects (24), named export (57)
├── pages/LoginPage.js     ← class (50), constructor DI (56), async methods (52)
└── tests/login.spec.js    ← test() callbacks (17), { page } destructuring (27), await (42), regex (32)
```

## Try it next week
```bash
mkdir my-first-playwright && cd my-first-playwright
npm init playwright@latest        # choose JavaScript
# copy these files in, then:
npx playwright test
npx playwright show-report
```
