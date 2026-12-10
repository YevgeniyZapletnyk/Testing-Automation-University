const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const mode = process.argv[2] || 'shards';
if (!['shards', 'failure-shards'].includes(mode)) throw new Error('Use shards or failure-shards');
const base = path.resolve('evidence', mode);
const blobs = path.join(base, 'merged-blob');
const allure = path.join(base, 'merged-allure');
for (const dir of [blobs, allure]) {
  if (!path.resolve(dir).startsWith(base + path.sep)) throw new Error('Unsafe output path');
  fs.rmSync(dir, { recursive: true, force: true });
}
fs.mkdirSync(blobs, { recursive: true });
fs.mkdirSync(allure, { recursive: true });
for (const n of [1, 2, 3, 4]) {
  for (const f of fs.readdirSync(path.join(base, String(n), 'blob'))) {
    if (f.endsWith('.zip')) fs.copyFileSync(path.join(base, String(n), 'blob', f), path.join(blobs, `${n}-${f}`));
  }
  for (const f of fs.readdirSync(path.join(base, String(n), 'allure'))) fs.copyFileSync(path.join(base, String(n), 'allure', f), path.join(allure, f));
}
const r = spawnSync(process.execPath, ['node_modules/@playwright/test/cli.js', 'merge-reports', '--reporter=html', blobs], {
  stdio: 'inherit', env: { ...process.env, PLAYWRIGHT_HTML_OUTPUT_DIR: path.join(base, 'html'), PLAYWRIGHT_HTML_OPEN: 'never' },
});
process.exitCode = r.status;
