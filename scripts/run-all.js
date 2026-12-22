// Runs every example .js file (skipping exercise starters) and reports pass/fail.
// Usage: node scripts/run-all.js [folder-prefix]
const { readdirSync, statSync } = require('node:fs');
const { join, relative } = require('node:path');
const { spawnSync } = require('node:child_process');

const root = join(__dirname, '..');
const filter = process.argv[2] || 'phase-';

function collect(dir) {
  let files = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) files = files.concat(collect(full));
    else if (name.endsWith('.js') || name.endsWith('.mjs')) files.push(full);
  }
  return files;
}

const files = readdirSync(root)
  .filter((d) => d.startsWith(filter) && statSync(join(root, d)).isDirectory())
  .flatMap((d) => collect(join(root, d)))
  .filter((f) => !f.endsWith('exercises.js'))   // exercise starters contain TODOs
  .filter((f) => !f.includes('playwright-preview')) // needs @playwright/test (Week 2)
  .filter((f) => !f.includes('final-project/starter')) // learner starter code
  .sort();

let failed = 0;
for (const file of files) {
  const result = spawnSync(process.execPath, [file], { encoding: 'utf8', timeout: 15000 });
  const ok = result.status === 0;
  if (!ok) failed++;
  console.log(`${ok ? '✅' : '❌'} ${relative(root, file)}`);
  if (!ok) console.log(result.stderr || result.stdout);
}
console.log(`\n${files.length - failed}/${files.length} files ran successfully`);
process.exit(failed ? 1 : 0);
