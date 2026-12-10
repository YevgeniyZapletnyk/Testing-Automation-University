const fs = require('node:fs');
const path = require('node:path');
for (const dir of ['all-blob-reports', 'allure-results']) fs.mkdirSync(dir, { recursive: true });
function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, item.name);
    if (item.isDirectory()) walk(file);
    else if (path.basename(dir) === 'blob-report' && item.name.endsWith('.zip')) {
      fs.copyFileSync(file, path.join('all-blob-reports', `${path.basename(path.dirname(dir))}-${item.name}`));
    } else if (path.basename(dir) === 'allure-results') {
      fs.copyFileSync(file, path.join('allure-results', item.name));
    }
  }
}
walk('downloaded');
console.log('Blob reports:', fs.readdirSync('all-blob-reports').length);
