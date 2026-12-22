// =============================================================
// Topic 57b: ES Module: IMPORTING with import
// Run: node phase-6-bridge-to-playwright/57-modules/esm/app.mjs
// =============================================================

// Default import (no braces, any name) + named imports (braces, exact names)
import LoginPage, { BASE_URL, users, uniqueEmail } from './test-helpers.mjs';

// Rename a named import
import { uniqueEmail as makeEmail } from './test-helpers.mjs';

// Import everything as a namespace object
import * as helpers from './test-helpers.mjs';

// Built-in modules
import { readFile } from 'node:fs/promises';

console.log('--- Named imports ---');
console.log('BASE_URL:', BASE_URL);
for (const { username } of users) console.log('  user:', username);
console.log('email   :', uniqueEmail('buyer'));
console.log('renamed :', makeEmail('admin'));

console.log('\n--- Default import ---');
console.log(new LoginPage({}).describe());

console.log('\n--- Namespace import ---');
console.log('exports:', Object.keys(helpers));

// Top-level await works in ES modules, with no async wrapper needed!
console.log('\n--- Top-level await ---');
const pkg = JSON.parse(await readFile(new URL('../../../package.json', import.meta.url), 'utf8'));
console.log('root package name:', pkg.name);

// 🎭 Playwright (ESM style):
//   import { test, expect } from '@playwright/test';
//   import { LoginPage } from '../pages/LoginPage.js';
