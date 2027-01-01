const CACHE='ck-micromatic67-v010';
const ASSETS=['./','./index.html','./app.js','./style.css','./engine.js','./dial.png','./icon-192.png','./icon-512.png','./manifest.webmanifest','./credits-logo.png','./paypal-qr.jpg'];
const allowed=new Set(ASSETS.map(x=>new URL(x,self.registration.scope).href));
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('ck-micromatic67-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);u.search='';if(!allowed.has(u.href))return;e.respondWith(fetch(e.request).then(r=>{if(r.ok&&r.type!=='opaque')caches.open(CACHE).then(c=>c.put(u.href,r.clone())).catch(()=>{});return r}).catch(()=>caches.match(u.href).then(r=>r||new Response('Offline',{status:503}))))});
