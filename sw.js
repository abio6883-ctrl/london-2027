const C='ldn27-v1',F=['./','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ldn27-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
/* 온라인이면 새 내용, 오프라인이면 저장된 내용 */
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 const own=u.href.startsWith(self.registration.scope),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(!own&&!font)return;
 const save=r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r};
 if(font){e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(save)));return}
 e.respondWith(fetch(e.request).then(save).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||(e.request.mode==='navigate'?caches.match('./'):Response.error()))));
});
