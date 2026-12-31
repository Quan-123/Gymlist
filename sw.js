const V='gym-b5121132b',F=['./','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gym-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const k=e.request.mode==='navigate'?'./':e.request;e.respondWith(caches.open(V).then(c=>c.match(k).then(r=>r||fetch(e.request).then(n=>{if(n.ok&&!u.search)c.put(k,n.clone());return n}))))});
