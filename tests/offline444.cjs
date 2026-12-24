// From a checkout: node tests/offline444.cjs. No network, browser or player profile.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {execFileSync} = require('node:child_process');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const base = 'https://example.invalid/QUAN-444/';
const game = read('98/index.html');
const files = JSON.parse(read('tai/files.json'));
const requested = [...game.matchAll(/<(?:script|link|audio|img)\b[^>]*?\b(?:src|href)="([^"]+)"[^>]*>/gi)]
  .filter(([tag]) => !tag.includes('rel="canonical"'))
  .map(([,ref]) => new URL(ref, base + 'choi/').href.split('?')[0])
  .filter(url => url.startsWith(base)).map(url => url.slice(base.length));

function audit(tracked) {
  const entry = read('index.html');
  assert(entry.includes('<base href="./choi/">'));
  assert.equal(game, entry.replace('<base href="./choi/">','<base href="../choi/">'),
    'Root and /98/ disagree. Check tools/release98.cjs before publishing.');
  const manifest = new Set(files);
  const stale = files.filter(p => !tracked.has(p));
  const runtime = [...tracked].filter(p => p === '98/index.html' || p.startsWith('choi/') ||
    (p.startsWith('tai/') && p !== 'tai/files.json'));
  const missing = [...new Set([...requested, ...runtime])].filter(p => !manifest.has(p));
  const extra = files.filter(p => tracked.has(p) && !runtime.includes(p));
  assert.deepEqual(extra, [], 'Non-game file in the offline pack');
  assert.equal(manifest.size, files.length, 'Duplicate offline paths');
  assert.deepEqual({stale, missing}, {stale: [], missing: []});
  console.log('OK · /98/ mirrors root ·', files.length, 'offline paths ·', new Set(requested).size, 'direct resources');
}

// Exercise the actual service worker in memory. Responses contain identifiers,
// not game assets. This checks routing, upgrade and retry, not browser rendering.
async function simulate(tracked) {
  const events = {}, storage = new Map(), hits = new Map(), messages = [];
  const cache = {
    match: async k => storage.get(k)?.clone(),
    put: async (k,r) => { storage.set(k, r); }
  };
  const caches = {open: async () => cache, match: cache.match};
  const page = {url: base + 'tai/', postMessage: m => messages.push(m)};
  const self = {registration: {scope: base}, clients: {claim: async () => {}, matchAll: async () => [page]},
    addEventListener: (name, handler) => { events[name] = handler; }};
  let offline = false, broken, remoteFiles = files;
  const fetch = async request => {
    if (offline) throw Error('offline');
    const p = (request.url || request).split('?')[0].slice(base.length);
    hits.set(p, (hits.get(p) || 0) + 1);
    if (p === 'tai/files.json') return Response.json(remoteFiles);
    if (!tracked.has(p) || p === broken) return new Response('', {status: 404});
    return new Response('current:' + p);
  };
  const script = read('sw444.js');
  const boot = code => vm.runInNewContext(code, {self, caches, fetch, URL, Response, AbortSignal});
  boot(script);
  async function send(type) {
    let wait;
    messages.length = 0;
    events.message({source: page, data: {type}, waitUntil: job => { wait = job; }});
    assert(wait);
    await wait;
    return messages.at(-1);
  }
  async function get(p, range) {
    const headers = range ? {range} : {};
    let result;
    events.fetch({request: new Request(base + p, {headers}), respondWith: v => { result = v; }});
    assert(result, 'Unhandled ' + p);
    return result;
  }
  assert(!((await send('status')).ready));
  remoteFiles = files.slice(0,-1);
  assert(!(await send('download')).ready, 'Do not activate an incomplete manifest');
  remoteFiles = files;
  const fresh = await send('download');
  assert(fresh.ready, 'Fresh install failed · ' + fresh.msg);
  offline = true;
  for (const p of new Set(requested)) assert.equal(await (await get(p + '?v=test')).text(), 'current:' + p);
  for (const p of ['', 'index.html', 'choi/', '98/']) assert.equal(await (await get(p)).text(), 'current:98/index.html');
  assert.equal(await (await get('tai/?app=1')).text(), 'current:tai/index.html');
  const audio = files.find(p => p.endsWith('.mp3'));
  const partial = await get(audio, 'bytes=1-3');
  assert.equal(partial.status, 206);
  assert.equal(await partial.text(), 'urr');
  assert.equal((await get(audio, 'bytes=9999-')).status, 416);

  // Previous complete release, followed by an interrupted upgrade.
  offline = false;
  storage.clear();
  hits.clear();
  for (const p of ['tai/complete-997a', 'tai/visor-9972', '98/index.html', 'choi/nhanh992.js', audio])
    storage.set(base + p, new Response('old:' + p));
  assert(!(await send('status')).ready, 'A legacy marker does not certify this version');
  broken = 'choi/tuyet999.js';
  assert(!(await send('download')).ready);
  offline = true;
  assert.equal(await (await get('98/')).text(), 'old:98/index.html');
  assert.equal(await (await get('choi/nhanh992.js?v=test')).text(), 'old:choi/nhanh992.js');
  offline = false;
  broken = undefined;
  assert((await send('download')).ready, 'Retry failed');
  assert.equal(hits.get('choi/tuyet999.js'), 2);
  assert.equal(hits.get('choi/nhanh992.js'), 1, 'Resume should reuse the successful download');
  assert(!hits.has(audio), 'Do not redownload unchanged music');
  offline = true;
  assert.equal(await (await get('98/')).text(), 'current:98/index.html');
  assert.equal(await (await get('choi/nhanh992.js?v=test')).text(), 'current:choi/nhanh992.js');
  assert.equal(await (await get('choi/tuyet999.js?v=test')).text(), 'current:choi/tuyet999.js');
  assert((await send('status')).ready);
  boot(script.replace(/const release='[^']+'/, "const release='next'"));
  assert(!(await send('status')).ready);
  assert.equal(await (await get('98/')).text(), 'current:98/index.html', 'Preserve the last complete release');
  console.log('OK · mock install, offline requests, audio range, old cache, failure, resume and switch');
}

if (require.main === module) {
  const paths = execFileSync('git', ['ls-files','-z'], {cwd: root, encoding: 'utf8'}).split('\0');
  const tracked = new Set(paths.filter(p => p && fs.existsSync(path.join(root, p))));
  audit(tracked);
  simulate(tracked).catch(e => { console.error(e); process.exitCode = 1; });
}
module.exports = {audit, simulate};
