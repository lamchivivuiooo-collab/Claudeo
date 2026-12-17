// Cache version is stamped at build time. Saves live in localStorage and are never touched here.
const V='wd-mxrhwv9p',CORE=['./','./index.html','./manifest.webmanifest','./data/world.json','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil((async()=>{const c=await caches.open(V);await Promise.all(CORE.map(u=>c.add(u).catch(()=>{})));
try{const t=await (await fetch('./index.html',{cache:'reload'})).text();const us=[...t.matchAll(/(?:src|href)="(\.\/[^"]+)"/g)].map(m=>m[1]);await Promise.all(us.map(u=>c.add(u).catch(()=>{})))}catch(x){}})())});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('wd-')&&k!==V)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});const net=fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}).catch(()=>hit);return hit||net}))});
