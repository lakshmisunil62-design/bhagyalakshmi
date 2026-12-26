const C='bl-v1',SHELL=['./','index.html','data-loader.js','manifest.webmanifest','icon.svg','data/index.json','data/gita.json','data/manas.json'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('bl-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(s=>{if(s.status===200){const copy=s.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,copy)))}return s})
    .catch(async()=>await caches.match(r,{ignoreSearch:true})||(r.mode==='navigate'?caches.match('index.html'):Response.error())));
});
