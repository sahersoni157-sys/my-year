const C='my-year-cc24f16c-b',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>{if(!r.ok)throw r.status;return c.put(u,r)})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('my-year-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const saved=q=>caches.open(C).then(c=>c.match(q,{ignoreSearch:true}));
// the page itself: newest from the internet first, the saved copy when offline or slow
const page=async q=>{const net=fetch(q.url,{cache:'no-cache'}).then(async r=>{if(!r.ok)throw r.status;const c=await caches.open(C);await c.put('./',r.clone());await c.put('index.html',r.clone());return r});net.catch(()=>{});
 const slow=new Promise(ok=>setTimeout(ok,4000)).then(()=>saved('./'));
 try{return await Promise.race([net,slow.then(r=>r||net)])}catch{return(await saved('./'))||Response.error()}};
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||!q.url.startsWith(self.registration.scope))return;e.respondWith(q.mode=='navigate'?page(q):saved(q).then(r=>r||fetch(q)))});
