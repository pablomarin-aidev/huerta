// Deja la app completa en el aparato. Al cambiar archivos, sube el número de versión.
const V='huerta-v3',F=['./','index.html','estilo.css','app.js','juegos.js','lecciones.js','fuentes.js','textos.js','manifest.webmanifest','icono-180.png','icono-192.png','icono-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('huerta-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||!(u.origin==location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
  e.respondWith(caches.open(V).then(async c=>{const g=await c.match(e.request,{ignoreSearch:u.origin==location.origin});if(g)return g;try{const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}catch(x){if(e.request.mode=='navigate')return c.match('index.html');throw x}}))});
