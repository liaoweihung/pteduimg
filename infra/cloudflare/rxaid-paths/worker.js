/*
 * rxaid.tw/ped_abx/* 與 rxaid.tw/note/*：
 * 由獨立 repo 的 GitHub Pages 取得內容，以正式網址提供。說明見同資料夾 README.md。
 *
 * - UPSTREAM_ORIGIN 是 secret，不寫在程式裡。格式：https://<帳號>.github.io
 * - 不使用 Cloudflare 快取。HTML、JS、CSS、JSON 要求瀏覽器每次確認版本，避免顯示舊劑量。
 * - 發生例外時退回主站來源，由主站 ped_abx/ 的備援頁接手。
 */
const PROJECTS = ['ped_abx', 'note'];
const REQUEST_HEADERS = ['accept', 'accept-language', 'if-none-match', 'if-modified-since', 'range'];
const RESPONSE_HEADERS = ['content-type', 'content-length', 'content-range', 'accept-ranges',
  'etag', 'last-modified', 'cache-control'];
const REVALIDATE = /(?:\/|\.(?:html|js|css|json|xml))$/i;

function projectOf(pathname) {
  return PROJECTS.find((name) => pathname === `/${name}` || pathname.startsWith(`/${name}/`));
}

export async function handle(request, env, fetcher = fetch) {
  const url = new URL(request.url);
  // 路由 ped_abx* 也會匹配 /ped_abxfoo，這類網址交回主站。
  if (!projectOf(url.pathname)) return fetcher(request);
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method Not Allowed', { status: 405, headers: { allow: 'GET, HEAD' } });
  }

  const upstream = new URL(env.UPSTREAM_ORIGIN);
  const target = new URL(url.pathname + url.search, upstream);
  const headers = new Headers();
  for (const name of REQUEST_HEADERS) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  const response = await fetcher(target.href, {
    method: request.method, headers, redirect: 'manual', cache: 'no-store',
  });

  // 上游故障時丟出例外，交給主站備援頁。
  if (response.status >= 500 || response.status === 429) {
    throw new Error(`Upstream status ${response.status}`);
  }
  // 不顯示 GitHub 的 404 畫面，改用主站的。
  if (response.status === 404) {
    const page = await fetcher(new URL('/404.html', url).href);
    return new Response(request.method === 'HEAD' ? null : page.body, {
      status: 404,
      headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' },
    });
  }

  const out = new Headers();
  for (const name of RESPONSE_HEADERS) {
    const value = response.headers.get(name);
    if (value) out.set(name, value);
  }
  // 解壓後長度會改變，交由平台重算。
  if (response.headers.get('content-encoding')) out.delete('content-length');
  const location = response.headers.get('location');
  if (location) {
    const next = new URL(location, target);
    if (next.hostname === upstream.hostname) {
      next.protocol = url.protocol;
      next.host = url.host;
    }
    out.set('location', next.href);
  }
  if (REVALIDATE.test(url.pathname)) out.set('cache-control', 'no-cache');
  return new Response(response.body, { status: response.status, headers: out });
}

export default {
  async fetch(request, env, ctx) {
    ctx.passThroughOnException();
    return handle(request, env);
  },
};
