// 由 data/ped-dose.json 產生 ped-dose-calculator.html 的無 JS 時的品項清單（noscript）、結構化資料與資料快取版號。
// 用法：node tests/ped-dose/build-static.cjs          寫入頁面
//       node tests/ped-dose/build-static.cjs --check  只檢查是否同步（不同步回傳 1）
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const C = require('../../js/ped-dose-core.js');

const root = path.resolve(__dirname, '../..');
const pagePath = path.join(root, 'ped-dose-calculator.html');
const SITE = 'https://rxaid.tw/';
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function between(html, name, body) {
  const start = `<!-- ${name}:START 由 tests/ped-dose/build-static.cjs 產生，勿手改 -->`, end = `<!-- ${name}:END -->`;
  const i = html.indexOf(start), j = html.indexOf(end);
  if (i < 0 || j < i) throw new Error(`找不到標記 ${name}`);
  return html.slice(0, i + start.length) + '\n' + body + '\n' + html.slice(j);
}

function drugItem(d) {
  const rows = (d.age && d.age.rows || []).map(r => `<li>${esc(r.label)}：${esc(r.dose)}</li>`);
  if (d.ageRange) rows.push(`<li>${esc(d.ageRange.outside)}</li>`);
  // 與畫面一致：有年齡用量就不再列體重速算；醫師分享劑量只在處方核對
  const byAge = (d.age && d.age.rows || []).some(r => !r.stop && !/^依體重/.test(r.dose));
  const byWeight = (d.age && d.age.rows || []).some(r => /^依體重/.test(r.dose));
  const shown = (d.weight || []).filter(r => r.audience === 'public' && (r.isMax || byWeight || !byAge || r.anyOf));
  shown
    .forEach(r => rows.push(`<li>${esc(r.label)}</li>`));
  const hv = shown.filter(r => r.heavy).map(r => r.heavy);
  if (hv.length) rows.push(`<li>體重超過 ${hv[0].kgOver} 公斤：${d.weight.some(r => r.follow) ? `第一次 ${hv[0].doseMl} mL，之後加服每次 ${hv[1].doseMl} mL` : `每次 ${hv[0].doseMl} mL`}（${esc(hv[0].note)}）</li>`);
  if (d.noAgeTable) rows.push(`<li>${esc(d.noAgeTable)}</li>`);
  const src = [...new Set([d.age && d.age.source, ...shown.map(r => r.source)].filter(Boolean))].join('、');
  return `        <details class="idx-drug"><summary><strong>${esc(d.name)}</strong><small>${esc(d.ingredient)}</small></summary>
          <ul>${rows.join('')}</ul>
          <p>${d.frequency ? `多久一次：${esc(d.frequency)}` : ''}${src ? `（依據：${esc(src)}）` : ''}</p>
          <p class="idx-links"><a href="${esc(C.cardUrl(d))}">${esc(d.name)}圖卡</a></p>
        </details>`;
}

function render(html, raw) {
  const data = JSON.parse(raw);
  const groups = new Map();
  data.drugs.forEach(d => groups.set(d.group, [...(groups.get(d.group) || []), d]));
  const list = [...groups].map(([g, ds]) => `      <section class="idx-group"><h3>${esc(g)}</h3>\n${ds.map(drugItem).join('\n')}\n      </section>`).join('\n');
  html = between(html, 'PED-LIST', list);
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebApplication', '@id': SITE + 'ped-dose-calculator.html#app', name: '兒科藥水劑量查詢', url: SITE + 'ped-dose-calculator.html',
      applicationCategory: 'HealthApplication', operatingSystem: 'Web', inLanguage: 'zh-TW', isAccessibleForFree: true,
      description: `依年齡或體重對照 ${data.drugs.length} 款台灣常見兒科藥水的仿單用量，可用藥名、成分或症狀查詢，並連到對應的藥品衛教圖卡。`,
      dateModified: data.updated, author: { '@type': 'Person', '@id': SITE + 'author.html#person' } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: '醫藥計算器', item: SITE + 'calc.html' },
      { '@type': 'ListItem', position: 2, name: '兒科藥水劑量查詢', item: SITE + 'ped-dose-calculator.html' }] }] };
  html = between(html, 'PED-LD', `  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`);
  const rev = crypto.createHash('sha256').update(raw.replace(/\r\n/g, '\n')).digest('hex').slice(0, 10);
  html = html.replace(/data-src="[^"]*"/, `data-src="./data/ped-dose.json?v=${rev}"`);
  html = html.replace(/<span id="drug-count">\d*<\/span>/, `<span id="drug-count">${data.drugs.length}</span>`);
  return html.replace(/(<p class="checked-date" id="data-date">)[^<]*/, `$1資料整理日期：${data.updated}`);
}

module.exports = { render };
if (require.main === module) {
  const html = fs.readFileSync(pagePath, 'utf8').replace(/\r\n/g, '\n');
  const out = render(html, fs.readFileSync(path.join(root, 'data/ped-dose.json'), 'utf8'));
  if (process.argv.includes('--check')) {
    if (out !== html) { console.error('ped-dose-calculator.html 與 data/ped-dose.json 不同步，請執行 build-static.cjs'); process.exit(1); }
    console.log('OK：靜態內容與資料同步');
  } else { fs.writeFileSync(pagePath, out); console.log('已更新 ped-dose-calculator.html'); }
}
