// Network first, cached copy when offline (e.g. at the airport)
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(caches.open("visa-v1").then(async c=>{
    try{const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}
    catch(err){return (await c.match(e.request))||Response.error()}
  }));
});
