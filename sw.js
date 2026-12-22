/* 새 레시피가 바로 보이도록 화면과 레시피는 인터넷에서 먼저 받고, 안 되면 저장해 둔 것을 쓴다.
   사진과 글꼴은 저장해 둔 것을 먼저 쓴다. 그래서 사진을 바꿀 때는 파일 이름도 바꾼다. */
const CACHE = 'recipe-box-v1';
const CORE = ['./', 'index.html', 'recipes.js', 'manifest.webmanifest', 'icons/icon-192.png'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(CORE);
    const js = await (await c.match('recipes.js')).text();
    const pics = [...js.matchAll(/photo:\s*"([^"]+)"/g)].map(m => m[1]);
    await Promise.allSettled(pics.map(p => c.add(p)));
  })());
});
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('recipe-box-') && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

const save = async (req, res) => { if (res.ok) await (await caches.open(CACHE)).put(req, res.clone()); return res; };
const fresh = async req => {
  try { return await save(req, await fetch(req, {cache: 'no-cache', signal: AbortSignal.timeout(5000)})); }
  catch (err) { return await caches.match(req, {ignoreSearch: true}) || (req.mode === 'navigate' ? await caches.match('index.html') : Response.error()); }
};
const kept = async req => await caches.match(req) || save(req, await fetch(req));

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  const font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (!font && u.origin !== location.origin) return;
  e.respondWith(font || /\.(jpe?g|png|webp)$/.test(u.pathname) ? kept(e.request) : fresh(e.request));
});
