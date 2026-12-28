// 執行：node --test infra/cloudflare/rxaid-paths/worker.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { handle } from './worker.js';

const env = { UPSTREAM_ORIGIN: 'https://account.github.io' };
const run = async (path, reply, init) => {
  const calls = [];
  const response = await handle(new Request('https://rxaid.tw' + path, init), env, async (input, options) => {
    calls.push({ url: typeof input === 'string' ? input : input.url, options });
    return reply(calls.at(-1).url);
  });
  return { response, calls };
};
const ok = (type, extra = {}) => () => new Response('body', {
  headers: { 'content-type': type, 'cache-control': 'max-age=600', etag: '"a"', server: 'GitHub.com',
    'x-github-request-id': '1', via: '1.1 varnish', ...extra },
});

test('保留路徑與 query，不轉送 cookie，不用快取', async () => {
  const { response, calls } = await run('/ped_abx/index.html?a=1', ok('text/html'),
    { headers: { cookie: '_ga=1', 'if-none-match': '"a"' } });
  assert.equal(calls[0].url, 'https://account.github.io/ped_abx/index.html?a=1');
  assert.equal(calls[0].options.cache, 'no-store');
  assert.equal(calls[0].options.headers.get('cookie'), null);
  assert.equal(calls[0].options.headers.get('if-none-match'), '"a"');
  assert.equal(response.headers.get('cache-control'), 'no-cache');
  for (const name of ['x-github-request-id', 'via', 'server']) assert.equal(response.headers.get(name), null);
});
test('劑量資料每次都要確認版本，圖片維持原設定', async () => {
  assert.equal((await run('/ped_abx/database.js', ok('application/javascript'))).response.headers.get('cache-control'), 'no-cache');
  assert.equal((await run('/ped_abx/icon.png', ok('image/png'))).response.headers.get('cache-control'), 'max-age=600');
});
test('轉址不洩漏上游網址', async () => {
  const { response } = await run('/note', () => new Response(null,
    { status: 301, headers: { location: 'http://account.github.io/note/?x=1' } }));
  assert.equal(response.status, 301);
  assert.equal(response.headers.get('location'), 'https://rxaid.tw/note/?x=1');
});
test('304 原樣回傳', async () => {
  const { response } = await run('/note/', () => new Response(null, { status: 304, headers: { etag: '"a"' } }));
  assert.equal(response.status, 304);
});
test('404 使用主站頁面', async () => {
  const { response, calls } = await run('/note/none', (url) =>
    url.endsWith('/404.html') ? new Response('主站 404') : new Response('GitHub', { status: 404 }));
  assert.equal(response.status, 404);
  assert.equal(await response.text(), '主站 404');
  assert.equal(calls[1].url, 'https://rxaid.tw/404.html');
});
test('上游故障或缺少設定時丟出例外，交給備援頁', async () => {
  await assert.rejects(run('/ped_abx/', () => new Response('', { status: 503 })));
  await assert.rejects(run('/ped_abx/', () => new Response('', { status: 429 })));
  await assert.rejects(handle(new Request('https://rxaid.tw/ped_abx/'), {}, async () => new Response('')));
});
test('其他路徑交回主站，只接受 GET 與 HEAD', async () => {
  assert.equal((await run('/ped_abxfoo', ok('text/html'))).calls[0].url, 'https://rxaid.tw/ped_abxfoo');
  const { response, calls } = await run('/note/', ok('text/html'), { method: 'POST', body: 'x' });
  assert.equal(response.status, 405);
  assert.equal(calls.length, 0);
});
