// 兒科藥水頁瀏覽器驗收。執行：node --test tests/ped-dose/page.test.cjs（需 Playwright 與 Chrome）
// 設 PED_SHOTS=<資料夾> 會另存手機與桌機截圖。
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '../..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png' };
let patch = null, server, base, browser;

test.before(async () => {
  server = http.createServer((req, res) => {
    const u = new URL(req.url, 'http://x'), file = path.join(root, decodeURIComponent(u.pathname));
    if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) return res.writeHead(404).end();
    let body = fs.readFileSync(file);
    if (patch) body = patch(u.pathname, body);
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'max-age=600' });
    res.end(body);
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}/ped-dose-calculator.html`;
  browser = await chromium.launch({ channel: 'chrome', headless: true });
});
test.after(async () => { await browser.close(); server.close(); });

async function open(query = '', opt = {}) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block', locale: 'zh-TW', ...opt });
  const page = await ctx.newPage();
  page.errors = []; page.requests = [];
  page.on('pageerror', e => page.errors.push(e.message));
  page.on('console', m => m.type() === 'error' && page.errors.push(m.text()));
  page.on('request', r => page.requests.push({ url: r.url(), body: r.postData() || '' }));
  await page.goto(base + query);
  if (opt.javaScriptEnabled !== false) await page.waitForSelector('html.pdc-ready');
  return page;
}
const big = p => p.locator('#answers .big').allTextContents();
const hidden = p => p.locator('#dose-result').isHidden();
const close = p => p.context().close();

test('深連結：有效 ID 預選，無效 ID 說明並清掉參數', { concurrency: true }, async () => {
  const p = await open('?drug=antiphen');
  assert.equal(await p.inputValue('#drug-select'), 'antiphen');
  await p.fill('#age-y', '4');
  assert.deepEqual(await big(p), ['每次 5～7.5 mL']);
  await close(p);
  const q = await open('?drug=nope');
  assert.ok(await hidden(q));
  assert.match(await q.textContent('#drug-msg'), /沒有收錄/);
  assert.ok(!q.url().includes('drug='));
  await close(q);
});
test('換藥、清空、換分類、清除重填都不殘留舊結果', async () => {
  const p = await open('?drug=ibuprofen_sol');
  await p.fill('#age-y', '4'); await p.fill('#weight', '16');
  assert.deepEqual(await big(p), ['每次 4～8 mL']);
  await p.locator('#rx-card summary').click(); await p.fill('#rx-dose', '8');
  await p.selectOption('#drug-select', 'ped_cold_loratadine');
  assert.deepEqual(await big(p), ['每日 5 mL']);
  assert.equal(await p.inputValue('#rx-dose'), '');
  assert.match(p.url(), /drug=ped_cold_loratadine/);
  await p.selectOption('#drug-select', '');
  assert.ok(await hidden(p)); assert.ok(await p.locator('#rx-card').isHidden()); assert.ok(!p.url().includes('drug='));
  await p.selectOption('#drug-select', 'antiphen'); await p.click('[data-by=symptom]');
  assert.ok(await hidden(p));
  await p.selectOption('#by-select', '0'); await p.selectOption('#drug-select', 'antiphen'); await p.selectOption('#by-select', '7');
  assert.ok(await hidden(p));
  await p.click('#clear-btn');
  assert.deepEqual([await p.inputValue('#age-y'), await p.inputValue('#weight'), await p.inputValue('#by-select')], ['', '', '']);
  assert.ok(await p.locator('#clear-btn').isHidden());
  assert.deepEqual(p.errors, []);
  await close(p);
});
test('無效輸入立刻撤掉用量，修正後恢復', async () => {
  const p = await open('?drug=ibuprofen_sol');
  await p.fill('#weight', '5'); await p.fill('#age-y', '0.3');
  assert.deepEqual(await big(p), []); assert.match(await p.textContent('#input-error'), /整數歲/);
  await p.fill('#age-y', '0'); await p.fill('#age-m', '4');
  assert.match((await big(p))[0], /6 個月以下/); assert.equal((await big(p)).length, 1);
  await p.fill('#age-m', '8'); assert.equal((await big(p))[0], '每次 1.25～2.5 mL');
  await p.fill('#weight', ''); await p.focus('#weight'); await p.keyboard.type('-');
  assert.deepEqual(await big(p), []); assert.match(await p.textContent('#input-error'), /體重/);
  await close(p);
});
test('資料載入失敗：不顯示用量、可重試', async () => {
  const ctx = await browser.newContext({ serviceWorkers: 'block' }), p = await ctx.newPage();
  await p.route('**/ped-dose.json*', r => r.fulfill({ status: 503, body: '' }));
  await p.goto(base + '?drug=antiphen');
  await p.waitForSelector('#retry-btn:visible');
  assert.ok(await hidden(p)); assert.match(await p.textContent('#drug-msg'), /照藥袋/);
  await p.unroute('**/ped-dose.json*'); await p.click('#retry-btn');
  await p.waitForSelector('#dose-result:visible');
  assert.equal(await p.textContent('#drug-msg'), '');
  await ctx.close();
});
test('搜尋別名、同成分切換', async () => {
  const p = await open();
  await p.click('[data-by=name]'); await p.fill('#drug-search', 'mintapp');
  assert.deepEqual(await p.locator('#drug-select option').allTextContents(), ['請選擇藥水（1 種）', '敏達糖漿']);
  await p.fill('#drug-search', '查無此藥'); assert.ok(await p.locator('#search-none').isVisible());
  await p.fill('#drug-search', ''); await p.selectOption('#drug-select', 'ped_cold_peace_syrup');
  assert.ok(await p.locator('.result-meta').isHidden(), '成分預設收合');
  await p.click('.more-block summary'); await p.click('.same-ing [data-goto=ped_cold_tongbi]');
  assert.match(await p.textContent('#result-title'), /通鼻液/);
  assert.equal(await p.locator('#drug-index').count(), 0, '收錄清單只給沒有 JS 的瀏覽器');
  await close(p);
});
test('GA4：開始與完成各記一次，事件與網路請求都不含輸入值', async () => {
  const p = await open('?drug=ped_cold_muco');
  await p.evaluate(() => { window.isAnalyticsDisabled = false; window.dataLayer.length = 0; });
  await p.locator('#age-y').pressSequentially('7'); await p.locator('#weight').pressSequentially('23.7', { delay: 40 });
  await p.waitForTimeout(1200);
  await p.fill('#weight', '24.3'); await p.waitForTimeout(1200);
  await p.locator('#rx-card summary').click(); await p.fill('#rx-dose', '11.9'); await p.fill('#rx-times', '3');
  await p.selectOption('#drug-select', 'antiphen'); await p.waitForTimeout(1200);
  const ev = (await p.evaluate(() => window.dataLayer.map(a => Array.from(a)))).filter(a => a[0] === 'event');
  const n = name => ev.filter(e => e[1] === name).map(e => e[2]);
  assert.deepEqual(n('ped_dose_start'), [{ entry: 'link' }]);
  assert.deepEqual(n('ped_dose_complete'), [{ drug_id: 'ped_cold_muco' }, { drug_id: 'antiphen' }]);
  const sent = JSON.stringify(ev) + JSON.stringify(p.requests) + p.url();
  for (const v of ['23.7', '24.3', '11.9', '36.45']) assert.ok(!sent.includes(v), v);
  assert.deepEqual(await p.evaluate(() => Object.keys(localStorage).filter(k => k !== 'favoritePagesDataCacheV1')), ['pedDoseBy']); // 後者是全站收藏功能的頁面清單
  assert.ok(p.requests.every(r => r.url.startsWith(new URL(base).origin)), '本機測試沒有對外請求');
  await close(p);
});
test('沒有 JS 也讀得到品項、用量與圖卡連結', async () => {
  const p = await open('', { javaScriptEnabled: false });
  assert.ok(await p.locator('.noscript-note').isVisible());
  const data = JSON.parse(fs.readFileSync(path.join(root, 'data/ped-dose.json'), 'utf8'));
  assert.equal(await p.locator('.idx-drug').count(), data.drugs.length);
  await p.locator('.idx-drug summary').first().click();
  assert.ok(await p.locator('.idx-drug li', { hasText: '每次 5～7.5 mL' }).first().isVisible());
  const hrefs = await p.locator('#drug-index a[href*="cards/"]').evaluateAll(a => a.map(x => x.getAttribute('href')));
  for (const h of hrefs) assert.ok(fs.existsSync(path.join(root, h)), h);
  assert.ok(!(await p.content()).includes('ped-dose-calculator.html?drug='), '不產生參數網址給爬蟲');
  await close(p);
});
test('SEO：canonical、標題、結構化資料一致', async () => {
  const p = await open('?drug=antiphen');
  const canon = await p.getAttribute('link[rel=canonical]', 'href');
  assert.equal(canon, 'https://rxaid.tw/ped-dose-calculator.html');
  assert.equal(await p.locator('h1').count(), 1);
  assert.ok((await p.title()).includes('兒科藥水劑量查詢'));
  const ld = JSON.parse(await p.textContent('script[type="application/ld+json"]'))['@graph'];
  const data = JSON.parse(fs.readFileSync(path.join(root, 'data/ped-dose.json'), 'utf8'));
  assert.equal(ld[0].url, canon); assert.equal(ld[0].dateModified, data.updated);
  for (const f of ['sitemap.xml', 'sitemap-main.xml']) assert.ok(fs.readFileSync(path.join(root, f), 'utf8').includes(`<loc>${canon}</loc>`));
  assert.ok(!(await p.content()).includes('github.io'));
  for (const u of await p.locator('.qa-links a').evaluateAll(a => a.map(x => x.getAttribute('href')))) assert.ok(fs.existsSync(path.join(root, u)), u);
  await close(p);
});
test('鍵盤可完成查詢，結果有播報', async () => {
  const p = await open();
  await p.focus('[data-by=name]'); await p.keyboard.press('Enter');
  await p.keyboard.press('Tab'); await p.keyboard.type('安佳熱');
  await p.keyboard.press('Tab'); await p.keyboard.press('ArrowDown');
  await p.keyboard.press('Tab'); await p.keyboard.type('6');
  assert.equal((await big(p))[0], '每次 10～15 mL');
  await p.waitForTimeout(800);
  assert.match(await p.textContent('#result-live'), /安佳熱糖漿：每次 10～15 mL/);
  await close(p);
});
for (const [w, h] of [[320, 640], [360, 740], [390, 844], [1280, 900]]) test(`版面 ${w}px：無水平捲動、點擊範圍足夠`, async () => {
  const p = await open('?drug=ped_cold_levocetirizine', { viewport: { width: w, height: h } });
  await p.fill('#age-y', '2');
  await p.fill('#age-y', '7'); await p.fill('#weight', '23');
  const m = await p.evaluate(() => ({ over: document.documentElement.scrollWidth - innerWidth,
    small: [...document.querySelectorAll('#picker button,#picker select,#picker input,.card-link,.back-button,.idx-drug summary')].filter(e => e.offsetParent && e.getBoundingClientRect().height < 40).map(e => e.id || e.className),
    fold: document.querySelector('#answers .big').getBoundingClientRect().bottom + scrollY,
    font: [...document.querySelectorAll('#picker input,#picker select')].every(e => parseFloat(getComputedStyle(e).fontSize) >= 16),
    answerEnd: document.querySelector('#answers .answer').getBoundingClientRect().bottom + scrollY }));
  assert.ok(m.over <= 0, `溢出 ${m.over}px`); assert.deepEqual(m.small, []); assert.ok(m.font);
  if (w >= 360 && w < 1000) assert.ok(m.fold <= h, `用量要在首屏（${m.fold}）`);
  assert.ok(await p.locator('#search-field').isHidden(), '深連結已選藥，不佔搜尋欄');

  if (process.env.PED_SHOTS) {
    await p.screenshot({ path: path.join(process.env.PED_SHOTS, `result-${w}.png`) });
    await p.screenshot({ path: path.join(process.env.PED_SHOTS, `full-${w}.png`), fullPage: true });
    await p.click('#clear-btn'); await p.evaluate(() => { document.activeElement.blur(); scrollTo(0, 0); });
    await p.screenshot({ path: path.join(process.env.PED_SHOTS, `home-${w}.png`) });
  }
  assert.deepEqual(p.errors, []);
  await close(p);
});
test('離線可用；資料更新後下一次開啟就是新用量', async () => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } }), p = await ctx.newPage();
  const url = base + '?drug=antiphen';
  await p.goto(url); await p.evaluate(() => navigator.serviceWorker.register('./sw.js').then(() => navigator.serviceWorker.ready));
  await p.waitForTimeout(500); await p.reload(); await p.waitForSelector('html.pdc-ready'); await p.waitForTimeout(500);
  await ctx.setOffline(true); await p.reload(); await p.waitForSelector('html.pdc-ready');
  await p.fill('#age-y', '4'); assert.equal((await big(p))[0], '每次 5～7.5 mL');
  await ctx.setOffline(false);
  const { render } = require('./build-static.cjs');
  const next = fs.readFileSync(path.join(root, 'data/ped-dose.json'), 'utf8').replace('每次 5～7.5 mL', '每次 5～7 mL');
  patch = (name, body) => name.endsWith('/ped-dose.json') ? Buffer.from(next)
    : name.endsWith('/ped-dose-calculator.html') ? Buffer.from(render(body.toString('utf8').replace(/\r\n/g, '\n'), next)) : body;
  try {
    await p.evaluate(u => fetch(u, { cache: 'reload' }), url); // 等同 HTML 的 HTTP 快取到期
    await p.waitForTimeout(300);
    await p.reload(); await p.waitForSelector('html.pdc-ready'); await p.waitForTimeout(500); // 第一次：舊頁配舊資料，背景更新
    await p.reload(); await p.waitForSelector('html.pdc-ready'); await p.fill('#age-y', '4');
    assert.equal((await big(p))[0], '每次 5～7 mL');
  } finally { patch = null; await ctx.close(); }
});
