const C="golf-v33";
const CORE=["./","index.html","distancias.html","distancias.webmanifest","golf-firebase.js","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const req=new URL(e.request.url).origin===location.origin?new Request(e.request,{cache:"no-store"}):e.request;
  e.respondWith(fetch(req).then(r=>{const cp=r.clone();if(r.ok||r.type==="opaque")caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("index.html"))));
});
