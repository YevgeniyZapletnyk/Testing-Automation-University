const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

// Immutable baseline from lab7-variant2, before the Lab 8 refactoring.
const baseline = '10112eb4684232b2a3750c1bd1febc15046aef3a';
const root = path.resolve(__dirname, '..');
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trimEnd();
const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
  const file = path.join(dir, entry.name);
  return entry.isDirectory() ? walk(file) : [file];
});
const matches = (files, regex) => files.flatMap(({ file, text }) =>
  text.split(/\r?\n/).flatMap((line, index) => regex.test(line)
    ? [{ file, line: index + 1, text: line.trim() }] : []));

try {
  const before = git('ls-tree', '-r', '--name-only', baseline, '--', 'tests/e2e')
    .split('\n').filter(file => file.endsWith('.ts'))
    .map(file => ({ file, text: git('show', `${baseline}:${file}`) }));
  if (!before.length) throw new Error('Baseline test files are missing.');
  const after = walk(path.join(root, 'tests')).filter(file => file.endsWith('.ts'))
    .map(file => ({ file: path.relative(root, file), text: fs.readFileSync(file, 'utf8') }));
  const output = {
    baseline,
    usernameBefore: matches(before, /getByTestId\(['"]username['"]\)/),
    usernameAfter: matches(after, /getByTestId\(['"]username['"]\)/),
    inventoryBefore: matches(before, /getByTestId\(['"]inventory-item['"]\)/),
    inventoryAfter: matches(after, /locator\(['"]\.inventory_item['"]\)/),
    cartAfter: matches(after.filter(({ file }) => file.endsWith('cart.page.ts')), /getByTestId\(['"]inventory-item['"]\)/),
    locatorsInSpecs: matches(after.filter(({ file }) => file.endsWith('.spec.ts')), /\.(locator|getBy\w+|frameLocator)\(/),
    assertionsInObjects: matches(after.filter(({ file }) => /pages|components/.test(file)), /\bexpect\s*\(/),
  };
  fs.mkdirSync(path.join(root, 'evidence'), { recursive: true });
  fs.writeFileSync(path.join(root, 'evidence/audit.json'), JSON.stringify(output, null, 2));
  console.log(JSON.stringify(Object.fromEntries(Object.entries(output).map(([key, value]) =>
    [key, Array.isArray(value) ? value.length : value])), null, 2));
  if (output.locatorsInSpecs.length || output.assertionsInObjects.length) process.exitCode = 1;
} catch (error) {
  console.error('Audit failed:', error.message);
  console.error('Use a Git clone with history. For a shallow clone, run: git fetch --unshallow');
  process.exitCode = 1;
}
