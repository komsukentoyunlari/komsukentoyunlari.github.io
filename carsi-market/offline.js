const key='tombul-market-10-3D3FFF0893FA';
self.addEventListener('install',e=>e.waitUntil((async()=>{let c=await caches.open(key);await c.addAll(['./','./index.html']);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(let k of await caches.keys())if(k.startsWith('tombul-market-10-')&&k!==key)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 const name=req.url.slice(self.registration.scope.length).split('?')[0];if(name&&name!=='index.html'&&!name.startsWith('Build/Web.'))return;
 e.respondWith((async()=>{const c=await caches.open(key),hit=await c.match(req,{ignoreSearch:true});if(hit)return hit;const res=await fetch(req);if(res.ok)await c.put(req,res.clone());return res})())
});

