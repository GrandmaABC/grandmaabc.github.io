// keeps the pages you opened, so that they also work without internet
const C='say-1',F=['/say/a/app.js','/say/a/s.css','/say/a/a4.woff2','/say/a/a8.woff2','/say/'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)).catch(()=>{}))});self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith('/say/')||/\.(pdf|bin)$|\/workbook\//.test(u.pathname))return;const k=u.origin+u.pathname;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(k,c)))}return r}).catch(async()=>(await (await caches.open(C)).match(k))||Response.error()))});
