// Saves the app on the first visit. Uses the network when it answers within 3 seconds, otherwise the saved copy.
const C="visa-v2";
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.add("./")).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("visa-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const q=e.request;
  if(q.method!=="GET"||!q.url.startsWith(self.registration.scope))return;
  e.respondWith((async()=>{
    const c=await caches.open(C),hit=await c.match(q,{ignoreSearch:true});
    const net=fetch(q).then(r=>{if(r.ok)c.put(q,r.clone());return r});
    if(!hit)return net;
    return Promise.race([net.catch(()=>hit),new Promise(r=>setTimeout(r,3000,hit))]);
  })());
});
