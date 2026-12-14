// Math Atlas service worker: the game opens and plays offline once its files are on the device.
//   The page itself       network first, so an online visit always gets the newest version; the
//                         last copy is the offline fallback.
//   Versioned files       scripts and styles named with ?v=<content hash>, and the question chunks
//                         banks/ko|en/<file>.<hash>.js: cache first. A new version has new names.
//   Everything else       network first, with the cached copy offline (fonts, covers, icons, and
//                         scripts on hosts that do not version their names).
//   Accounts and library  /api/ is never cached.
// The page writes downloaded question chunks into the same banks cache (js/offline.js).
'use strict';
const SHELL = 'math-atlas-shell-v1', BANKS = 'math-atlas-banks-v1';
const scope = new URL(self.registration.scope);
const PAGE = new URL('index.html', scope).href;
const inScope = url => url.origin === scope.origin && url.pathname.startsWith(scope.pathname);
const local = url => url.pathname.slice(scope.pathname.length);

async function store(name, key, response) {
  if (response.ok && response.type === 'basic') await (await caches.open(name)).put(key, response.clone());
  return response;
}
// The files the page names: scripts, styles and the fonts the styles use.
async function precache() {
  const response = await fetch(PAGE, { cache: 'no-store' });
  if (!response.ok) return;
  const html = await store(SHELL, PAGE, response).then(r => r.text());
  const cache = await caches.open(SHELL);
  const files = [...html.matchAll(/\b(?:src|href)="([\w/.-]+\.(?:js|css)(?:\?v=[\w-]+)?)"/g)].map(m => new URL(m[1], scope).href);
  files.push(new URL('app.webmanifest', scope).href, new URL('icons/icon-192.png', scope).href);
  await Promise.all(files.map(async file => {
    try {
      const got = await fetch(file);
      await store(SHELL, file, got);
      if (!file.includes('.css')) return;
      const css = await got.clone().text();
      const fonts = [...css.matchAll(/url\(["']?([^"')]+\.woff2)["']?\)/g)].map(m => new URL(m[1], file).href);
      await Promise.all(fonts.map(font => cache.match(font).then(hit => hit || fetch(font).then(r => store(SHELL, font, r)))));
    } catch {}
  }));
}
// A new page names new versions: drop the old copies of the same files.
async function prune(html) {
  const current = new Map([...html.matchAll(/\b(?:src|href)="([\w/.-]+\.(?:js|css))\?v=([\w-]+)"/g)]
    .map(m => [new URL(m[1], scope).pathname, m[2]]));
  const cache = await caches.open(SHELL);
  for (const request of await cache.keys()) {
    const url = new URL(request.url), version = url.searchParams.get('v');
    if (version && current.has(url.pathname) && current.get(url.pathname) !== version) await cache.delete(request);
  }
}

self.addEventListener('install', event => {
  event.waitUntil(precache().catch(() => {}));
  self.skipWaiting();
});
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const name of await caches.keys())
    if (name.startsWith('math-atlas-') && name !== SHELL && name !== BANKS) await caches.delete(name);
  await self.clients.claim();
})()));

async function page(event) {
  try {
    const response = await fetch(event.request);
    if (response.ok) {
      const copy = response.clone();
      event.waitUntil(copy.text().then(async html => {
        await (await caches.open(SHELL)).put(PAGE, new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }));
        await prune(html);
      }));
    }
    return response;
  } catch {
    return (await caches.match(PAGE)) || new Response('Math Atlas is offline and has not been saved on this device yet.',
      { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }
}
async function cacheFirst(request, name) {
  return (await caches.match(request)) || store(name, request, await fetch(request));
}
async function networkFirst(request) {
  try { return await store(SHELL, request, await fetch(request)) }
  catch (error) { const hit = await caches.match(request); if (hit) return hit; throw error }
}

self.addEventListener('fetch', event => {
  const request = event.request, url = new URL(request.url);
  if (request.method !== 'GET' || !inScope(url)) return;
  const path = local(url);
  if (path.startsWith('api/') || request.cache === 'no-store') return;
  if (request.mode === 'navigate') return event.respondWith(page(event));
  if (/^banks\/(?:ko|en)\/[\w-]+\.[0-9a-f]{10}\.js$/.test(path)) return event.respondWith(cacheFirst(request, BANKS));
  if (url.searchParams.has('v')) return event.respondWith(cacheFirst(request, SHELL));
  event.respondWith(networkFirst(request));
});
