// Run with Playwright and Chrome. Only the disposable loopback origin is touched.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');

const current = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8');
// A deliberately minimal legacy controller. Seed the old runtime below so this
// regression test still works in a shallow checkout without retired documents.
let worker = "self.addEventListener('activate', e => e.waitUntil(clients.claim()));";
const removed = [
  '/docs/', '/docs/ga4-search-console-secorine-case-study.md', '/build.py',
  '/tcm_external_patch_explorer.html', '/data/tcm_formula_explorer/index.json',
];
const changed = [
  '/hub/pharmacy-tools.html', '/js/medicine-explorer-config.js',
  '/ga4-search-console-secorine-case-study.html',
];
const stale = [...removed, ...changed].flatMap(url => [url, url + '?v=old']);
const preserved = '/cards/ped_cold_secorine.html';
const server = http.createServer((req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  res.setHeader('Cache-Control', 'no-store');
  if (pathname === '/sw.js') {
    res.setHeader('Content-Type', 'application/javascript');
    return res.end(worker);
  }
  if (removed.includes(pathname)) return res.writeHead(404).end('gone');
  res.setHeader('Content-Type', 'text/html');
  res.end('current');
});

async function test() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    const page = await browser.newPage();
    await page.goto('http://127.0.0.1:' + server.address().port + '/probe');
    await page.evaluate(async () => {
      await navigator.serviceWorker.register('/sw.js');
      await navigator.serviceWorker.ready;
    });
    await page.waitForFunction(() => !!navigator.serviceWorker.controller);
    await page.evaluate(async ({ stale, preserved }) => {
      const cache = await caches.open('pwa-runtime-v1');
      for (const url of [...stale, preserved]) await cache.put(url, new Response('legacy'));
      const unrelated = await caches.open('unrelated-app');
      await unrelated.put('/note/example', new Response('other'));
      localStorage.setItem('favImages', '["img/ped_cold_secorine.webp"]');
      window.previousController = navigator.serviceWorker.controller;
    }, { stale, preserved });

    worker = current;
    await page.evaluate(async () => (await navigator.serviceWorker.ready).update().then(() => true));
    // controllerchange can fire before activate's cache cleanup finishes.
    await page.waitForFunction(() => navigator.serviceWorker.controller !== window.previousController
      && navigator.serviceWorker.controller?.state === 'activated');
    const state = await page.evaluate(async ({ stale, preserved }) => {
      const runtime = await caches.open('pwa-runtime-v1');
      const remaining = [];
      for (const url of stale) {
        if (await (await runtime.match(url))?.text() === 'legacy') remaining.push(url);
      }
      return {
        remaining,
        card: await (await runtime.match(preserved))?.text(),
        other: await (await (await caches.open('unrelated-app')).match('/note/example'))?.text(),
        favorites: JSON.parse(localStorage.getItem('favImages')),
      };
    }, { stale, preserved });
    assert.deepEqual(state, {
      remaining: [], card: 'legacy', other: 'other', favorites: ['img/ped_cold_secorine.webp'],
    });
    for (const url of stale) {
      const actual = await page.evaluate(async url => {
        const response = await fetch(url);
        return [response.status, await response.text()];
      }, url);
      assert.deepEqual(actual, removed.includes(url.split('?')[0]) ? [404, 'gone'] : [200, 'current'], url);
    }
    console.log('PASS', browser.version(), stale.length, 'stale URLs, runtime, favorites, unrelated cache');
  } finally {
    await browser.close();
  }
}
server.listen(0, '127.0.0.1', () => {
  test().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => server.close());
});
