// Keeps a copy of the app so it can open without internet. Records are not cached here.
const CACHE="gate-v4";
const FILES=["./","index.html","config.js","manifest.json","logo-192.png","logo-512.png","tx2-gatekeeper-logo.png","https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js"];
self.addEventListener("install",e=>{ self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(FILES.map(f=>c.add(f))))); });
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET" || (u.origin!==location.origin && u.hostname!=="cdn.jsdelivr.net")) return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){ const copy=r.clone(); caches.open(CACHE).then(c=>c.put(e.request,copy)); }
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
