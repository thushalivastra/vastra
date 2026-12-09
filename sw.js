/* Vastra by Thushali - minimal service worker.
   Only makes the site installable. It caches nothing, so stock and prices are always live. */
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  if(e.request.mode==="navigate"){e.respondWith(fetch(e.request))}
});
