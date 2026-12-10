const fs = require('node:fs');
const { spawnSync } = require('node:child_process');
const path = require('node:path');
fs.mkdirSync('site', { recursive: true });
const hasBlob = fs.existsSync('all-blob-reports') && fs.readdirSync('all-blob-reports').some(x => x.endsWith('.zip'));
function run(args) {
  const result = spawnSync(process.execPath, args, { stdio: 'inherit', env: process.env });
  if (result.status !== 0) throw new Error(`Report generation failed: ${args.join(' ')}`);
}
if (hasBlob) {
  process.env.PLAYWRIGHT_HTML_OUTPUT_DIR = 'site/playwright';
  process.env.PLAYWRIGHT_HTML_OPEN = 'never';
  run(['node_modules/@playwright/test/cli.js', 'merge-reports', '--reporter=html', 'all-blob-reports']);
}
const hasAllure = fs.existsSync('allure-results') && fs.readdirSync('allure-results').some(x => x.endsWith('-result.json'));
if (hasAllure) run(['node_modules/allure-commandline/bin/allure', 'generate', 'allure-results', '--clean', '-o', 'site/allure']);
const escape = s => String(s || 'не виміряно').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const statuses = ['QUICK_STATUS', 'SMOKE_STATUS', 'REGRESSION_STATUS'].map(k => `<li>${k}: ${escape(process.env[k])}</li>`).join('');
fs.writeFileSync(path.join('site', 'index.html'), `<!doctype html><html lang="uk"><meta charset="utf-8"><title>Лабораторна №9 - звіти</title><style>body{max-width:900px;margin:60px auto;font:20px/1.6 system-ui;color:#182438}a{color:#1256ab}h1{font-size:32px}</style><h1>Лабораторна №9. Варіант 2</h1><p>Заплетнюк Євгеній Сергійович</p><ul>${statuses}</ul>${hasBlob ? '<p><a href="playwright/">Об’єднаний звіт тестів</a></p>' : '<p>Немає результатів тестів: перевірте журнали попередніх етапів.</p>'}${hasAllure ? '<p><a href="allure/">Звіт Allure</a></p>' : ''}<p>Статус тестів збережено без приховування падінь.</p></html>`);
