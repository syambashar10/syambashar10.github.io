import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('local server serves assets and blocks hidden paths and invalid requests', { timeout: 30000 }, async t => {
  const child = spawn(process.execPath, ['scripts/serve.mjs'], {
    cwd: fileURLToPath(new URL('../', import.meta.url)),
    env: { ...process.env, PORT: '0' },
    stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true,
  });
  t.after(() => child.kill());
  const origin = await new Promise((resolve, reject) => {
    let output = '';
    child.stdout.on('data', data => {
      output += data;
      const match = output.match(/http:\/\/127\.0\.0\.1:\d+/);
      if (match) resolve(match[0]);
    });
    child.once('error', reject);
    child.once('exit', code => reject(new Error(`Server exited early: ${code}`)));
  });
  const page = await fetch(origin);
  assert.equal(page.status, 200);
  assert.ok((await page.text()).includes('Mohd Soad Bin Bashar'));
  const script = await fetch(`${origin}/src/scripts/main.js`);
  assert.match(script.headers.get('content-type'), /text\/javascript/);
  assert.match(await script.text(), /initSignalSorter/);
  const photo = await fetch(`${origin}/assets/images/mohd-soad-bin-bashar.jpg`, { method: 'HEAD' });
  assert.equal(photo.status, 200);
  assert.equal(photo.headers.get('content-type'), 'image/jpeg');
  assert.equal((await photo.arrayBuffer()).byteLength, 0);
  for (const path of ['/.git/config', '/.env', '/%2e%2e%5cpackage.json']) assert.equal((await fetch(origin + path)).status, 403, path);
  assert.equal((await fetch(`${origin}/not-a-file`)).status, 404);
  assert.equal((await fetch(`${origin}/%ZZ`)).status, 400);
  assert.equal((await fetch(origin, { method: 'POST' })).status, 405);
});
