// =============================================================
// Topic 57b: ES Module: EXPORTING (named & default)
// (.mjs extension = ES module; or use "type": "module" in package.json)
// =============================================================

// Named exports: many per file, imported by exact name in { }
export const BASE_URL = 'https://www.saucedemo.com';

export const users = [
  { username: 'standard_user', password: 'secret_sauce' },
  { username: 'problem_user', password: 'secret_sauce' },
];

export function uniqueEmail(prefix = 'user') {
  return `${prefix}_${Date.now()}@test.com`;
}

// Default export: ONE per file, imported without { } under any name
export default class LoginPage {
  constructor(page) {
    this.page = page;
  }
  describe() {
    return `LoginPage for ${BASE_URL}`;
  }
}
