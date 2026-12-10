const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const mode = process.argv[2] || 'single';
if (!['single', 'shards', 'failure-shards'].includes(mode)) throw new Error('Use single, shards or failure-shards');
const root = path.resolve('evidence', mode);
fs.mkdirSync(root, { recursive: true });
function run(index) {
  return new Promise(resolve => {
    const folder = path.join(root, String(index));
    fs.mkdirSync(folder, { recursive: true });
    const allureFolder = path.resolve(folder, 'allure');
    if (!allureFolder.startsWith(root + path.sep)) throw new Error('Unsafe output path');
    fs.rmSync(allureFolder, { recursive: true, force: true });
    const args = ['run', '--rm', '--ipc=host', '-v', `${folder}:/results`,
      '-e', `SHARD_ID=${index}`, '-e', `INJECT_FAILURE=${mode === 'failure-shards' ? '1' : '0'}`,
      '-e', 'HTML_DIR=/results/html', '-e', 'RESULT_FILE=/results/results.json',
      '-e', 'BLOB_DIR=/results/blob', '-e', 'ALLURE_DIR=/results/allure',
      '-e', 'TEST_OUTPUT=/results/test-results', 'lab9-zapletniuk-tests',
      'npx', 'playwright', 'test'];
    if (mode !== 'single') args.push(`--shard=${index}/4`);
    const started = Date.now();
    const child = spawn('docker', args, { windowsHide: true });
    let log = '';
    child.stdout.on('data', x => { log += x; });
    child.stderr.on('data', x => { log += x; });
    child.on('error', e => { log += e.message; });
    child.on('close', code => {
      const result = { index, exitCode: code, wallSeconds: (Date.now() - started) / 1000 };
      fs.writeFileSync(path.join(folder, 'console.txt'), log);
      fs.writeFileSync(path.join(folder, 'timing.json'), JSON.stringify(result, null, 2));
      console.log(JSON.stringify(result));
      resolve(result);
    });
  });
}
(async () => {
  const start = Date.now();
  const results = await Promise.all((mode === 'single' ? [1] : [1, 2, 3, 4]).map(run));
  fs.writeFileSync(path.join(root, 'timing.json'), JSON.stringify({ mode, wallSeconds: (Date.now() - start) / 1000, results }, null, 2));
  process.exitCode = results.some(x => x.exitCode !== 0) ? 1 : 0;
})();
