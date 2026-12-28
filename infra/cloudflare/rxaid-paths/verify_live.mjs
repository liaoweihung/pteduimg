// 部署後唯讀檢查。執行：node infra/cloudflare/rxaid-paths/verify_live.mjs <原始站網址>
// 例：node …/verify_live.mjs https://<GitHub 帳號>.github.io
const [upstream] = process.argv.slice(2);
if (!upstream) { console.error('請提供原始站網址，例如 https://<GitHub 帳號>.github.io'); process.exit(2); }
const site = 'https://rxaid.tw'; const account = new URL(upstream).hostname.split('.')[0];
const results = [];
const check = (name, pass, info = '') => { results.push(pass); console.log(pass ? '通過' : '失敗', name, pass ? '' : info); };
const get = (url) => fetch(url, { redirect: 'manual', cache: 'no-store', signal: AbortSignal.timeout(20000) });
const compared = ['/ped_abx/', '/ped_abx/index.html', '/ped_abx/injectables.html', '/ped_abx/abx.html', '/ped_abx/database.js',
  '/ped_abx/database_inj.js', '/ped_abx/app.js', '/ped_abx/app_inj.js', '/ped_abx/sw.js', '/note/', '/note/tags/'];
await Promise.all([
  ...compared.map(async (path) => {
    const [a, b] = await Promise.all([get(site + path), get(upstream + path)]);
    const [x, y] = await Promise.all([a.text(), b.text()]);
    check(`${path} 與原始站內容相同`, a.status === 200 && b.status === 200 && x === y, `${a.status}/${b.status}`);
    check(`${path} 每次確認版本`, a.headers.get('cache-control') === 'no-cache', a.headers.get('cache-control'));
    check(`${path} 內容與標頭沒有帳號`, !x.includes(account) && !JSON.stringify([...a.headers]).includes(account));
  }),
  ...['/ped_abx', '/note'].map(async (path) => {
    const r = await get(site + path);
    check(`${path} 轉址到正式網址`, r.status === 301 && r.headers.get('location') === `${site}${path}/`, `${r.status} ${r.headers.get('location')}`);
  }),
  (async () => { const r = await get(site + '/note/not-exist'); const t = await r.text(); check('404 使用主站頁面', r.status === 404 && !/github/i.test(t), r.status); })(),
  (async () => { const r = await get(site + '/'); check('主站正常', r.status === 200, r.status); })(),
]);
console.log(`${results.filter(Boolean).length}／${results.length}`);
process.exitCode = results.every(Boolean) ? 0 : 1;
