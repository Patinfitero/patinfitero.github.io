// Patín Fitero · service worker (versión a856abf3)
const C='pf-app-a856abf3';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','fb/firebase-app-compat.js','fb/firebase-auth-compat.js','fb/firebase-firestore-compat.js','logo.png'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pf-app-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!='GET'||u.origin!=location.origin)return;
  if(r.mode=='navigate'||u.pathname.endsWith('/app/')||u.pathname.endsWith('index.html')){
    // red primero: así cada vez que abres la app tienes la última versión; sin red, la guardada
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put('./',cp));return res}).catch(()=>caches.match('./')));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})));
});
