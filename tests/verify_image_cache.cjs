// Opt-in loopback test. Run with Node, Playwright and Chrome after building sw.js.
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const worker = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const versions = JSON.parse(worker.match(/const imageVersions = (\{.*?\});/s)[1]);
const hash = data => crypto.createHash('sha256').update(data).digest('hex');
const [target, stable, firstVisit] = Object.keys(versions).filter(key => key.endsWith('.webp'));
const body = key => fs.readFileSync(path.join(root, key));
const old = body(stable);
const current = body(target);
assert.notEqual(hash(old), hash(current));
let mode = 'legacy';
let script = worker;
const hits = [];
const server = http.createServer((req, res) => {
  const key = req.url.replace(/^\/pteduimg\//, './');
  if (key === './sw.js') {
    res.writeHead(200, {'Content-Type': 'text/javascript', 'Cache-Control': 'no-store'});
    return res.end(script);
  }
  if (key.startsWith('./img/')) {
    hits.push(key);
    if (![target, stable, firstVisit].includes(key)) return res.writeHead(404).end();
    if (mode === 'offline') return req.socket.destroy();
    if (mode === 'error') return res.writeHead(503).end();
    res.writeHead(200, {'Content-Type': 'image/webp', 'Cache-Control': 'max-age=86400'});
    return res.end(key === target && mode !== 'current' ? old : body(key));
  }
  res.writeHead(200, {'Content-Type': 'text/html'});
  res.end('<!doctype html><title>Cache test</title>');
});

async function test() {
  const browser = await chromium.launch({channel: 'chrome', headless: true});
  try {
    const page = await browser.newPage();
    await page.goto('http://127.0.0.1:' + server.address().port + '/pteduimg/test');
    await page.evaluate(async keys => {
      await caches.open('other-application');
      const cache = await caches.open('pwa-runtime-v1');
      await cache.addAll(keys);
    }, [target, stable]);
    hits.length = 0;
    await page.evaluate(async () => {
      await navigator.serviceWorker.register('./sw.js');
      await navigator.serviceWorker.ready;
    });
    await page.waitForFunction(() => !!navigator.serviceWorker.controller);
    assert.deepEqual(hits, []);
    assert.ok((await page.evaluate(() => caches.keys())).includes('other-application'));

    const read = (url, cached = false) => page.evaluate(async ({url, cached}) => {
      const response = cached ? await (await caches.open('pwa-runtime-v1')).match(url) : await fetch(url);
      const digest = await crypto.subtle.digest('SHA-256', await response.arrayBuffer());
      return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
    }, {url, cached});
    assert.equal(await read(stable), versions[stable]);
    assert.deepEqual(hits, []); // matching legacy entry was verified locally
    for (mode of ['offline', 'error', 'stale']) {
      assert.equal(await read(target), hash(old), mode);
      assert.equal(await read(target, true), hash(old), mode);
    }
    mode = 'current';
    hits.length = 0;
    assert.equal(await read(target), versions[target]);
    assert.equal(await read(target, true), versions[target]);
    assert.equal(await read(target), versions[target]);
    assert.equal(await read(firstVisit), versions[firstVisit]);
    assert.equal(await read(firstVisit), versions[firstVisit]);
    assert.deepEqual(hits, [target, firstVisit]);

    // Skip intermediate releases. The last worker alone must suffice.
    script = worker.replace(versions[target], hash(old));
    mode = 'next';
    hits.length = 0;
    await page.evaluate(async () => {
      const registration = await navigator.serviceWorker.ready;
      const changed = new Promise(resolve => navigator.serviceWorker.addEventListener(
        'controllerchange', () => resolve(), {once: true}));
      await registration.update();
      await changed;
    });
    assert.equal(await read(stable), versions[stable]);
    assert.equal(await read(target), hash(old));
    assert.equal(await read(target, true), hash(old));
    assert.deepEqual(hits, [target]);
    mode = 'offline';
    assert.equal(await read(target), hash(old));
    await page.evaluate(async url => {
      const image = new Image();
      image.src = url;
      await image.decode();
    }, target);
    assert.deepEqual(hits, [target]);
    console.log('PASS', browser.version(), 'migration, offline, 503, stale bytes, retry, cold miss, skip, decode');
  } finally {
    await browser.close();
  }
}

server.listen(0, '127.0.0.1', () => {
  test().catch(error => {console.error(error); process.exitCode = 1;}).finally(() => server.close());
});
