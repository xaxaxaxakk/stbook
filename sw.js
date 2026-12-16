const PREFIX = 'sillybooks-pages-' + self.registration.scope + ':';
const CACHE = PREFIX + 'aa240c661a56';
const FILES = ["index.html","favicon.svg","assets/index-BtHZDHZm.js","assets/rolldown-runtime-DWdDZTNf.js","assets/vendor-BblzQfj-.js","assets/vendor-epub-BsrofX4H.js","assets/vendor-zip-Ct01hMt8.js","assets/vendor-react-DUeBpN17.js","assets/vendor-icons-C0t607Hv.js","assets/index-BQ6sGNX1.css","manifest.webmanifest","assets/pages-update-9a0156338c69.js","assets/GoogleDriveSection-CjxdC4nQ.css","assets/GoogleDriveSection-DCBHzp4l.js","fonts/GowunDodum-Regular.woff","fonts/HakgyoansimBareonbatangB.woff2","fonts/Paperlogy-9Black.woff2","fonts/PretendardVariable.woff2","fonts/RIDIBatang.woff","default-backgrounds/bg1.webp","default-backgrounds/bg10.webp","default-backgrounds/bg11.webp","default-backgrounds/bg12.webp","default-backgrounds/bg13.webp","default-backgrounds/bg14.webp","default-backgrounds/bg15.webp","default-backgrounds/bg16.webp","default-backgrounds/bg17.webp","default-backgrounds/bg18.webp","default-backgrounds/bg19.webp","default-backgrounds/bg2.webp","default-backgrounds/bg20.webp","default-backgrounds/bg21.webp","default-backgrounds/bg22.webp","default-backgrounds/bg23.webp","default-backgrounds/bg24.webp","default-backgrounds/bg25.webp","default-backgrounds/bg26.webp","default-backgrounds/bg27.webp","default-backgrounds/bg28.webp","default-backgrounds/bg29.webp","default-backgrounds/bg3.webp","default-backgrounds/bg30.webp","default-backgrounds/bg31.webp","default-backgrounds/bg32.webp","default-backgrounds/bg33.webp","default-backgrounds/bg34.webp","default-backgrounds/bg35.webp","default-backgrounds/bg36.webp","default-backgrounds/bg37.webp","default-backgrounds/bg38.webp","default-backgrounds/bg4.webp","default-backgrounds/bg40.webp","default-backgrounds/bg41.webp","default-backgrounds/bg42.webp","default-backgrounds/bg43.webp","default-backgrounds/bg44.webp","default-backgrounds/bg45.webp","default-backgrounds/bg46.webp","default-backgrounds/bg47.webp","default-backgrounds/bg48.webp","default-backgrounds/bg49.webp","default-backgrounds/bg5.webp","default-backgrounds/bg50.webp","default-backgrounds/bg51.webp","default-backgrounds/bg52.webp","default-backgrounds/bg53.webp","default-backgrounds/bg54.webp","default-backgrounds/bg55.webp","default-backgrounds/bg56.webp","default-backgrounds/bg57.webp","default-backgrounds/bg58.webp","default-backgrounds/bg59.webp","default-backgrounds/bg6.webp","default-backgrounds/bg60.webp","default-backgrounds/bg61.webp","default-backgrounds/bg62.webp","default-backgrounds/bg63.webp","default-backgrounds/bg64.webp","default-backgrounds/bg65.webp","default-backgrounds/bg66.webp","default-backgrounds/bg67.webp","default-backgrounds/bg68.webp","default-backgrounds/bg69.webp","default-backgrounds/bg7.webp","default-backgrounds/bg70.webp","default-backgrounds/bg71.webp","default-backgrounds/bg72.webp","default-backgrounds/bg73.webp","default-backgrounds/bg74.webp","default-backgrounds/bg75.webp","default-backgrounds/bg76.webp","default-backgrounds/bg77.webp","default-backgrounds/bg78.webp","default-backgrounds/bg79.webp","default-backgrounds/bg8.webp","default-backgrounds/bg80.webp","default-backgrounds/bg81.webp","default-backgrounds/bg82.webp","default-backgrounds/bg83.webp","default-backgrounds/bg84.webp","default-backgrounds/bg9.webp"];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES.map(file => new Request(new URL(file, self.registration.scope), { cache: 'reload' })));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await self.clients.claim();
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key)));
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return;
  if (/\/drive-(?:config\.json|desktop\.(?:html|js|css))$/.test(url.pathname)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (event.request.mode === 'navigate') {
      const page = new URL('index.html', self.registration.scope);
      try {
        const fresh = await fetch(event.request.url, { cache: 'no-store', credentials: 'same-origin' });
        if (fresh.ok) {
          const clean = fresh.redirected ? new Response(await fresh.blob(), { status: fresh.status, statusText: fresh.statusText, headers: fresh.headers }) : fresh;
          await cache.put(page, clean.clone());
          return clean;
        }
      } catch { void 0; }
      return (await cache.match(page)) || fetch(event.request);
    }
    return (await cache.match(event.request)) || fetch(event.request);
  })());
});
