const V='xaelectro-v5',PRE=['./','gambar.js','pembuka.js','suara/bengkel.mp3','suara/saklar.mp3','materi/ruang.js','materi/gardu.js','materi/panel.js','materi/plc.js','materi/bengkel.js','materi/tangki.js','materi/gambar-teknik.js','materi/kontrol.js','materi/safety.js','materi/pustaka.js','fonts/judul.woff2','fonts/teks.woff2','manifest.webmanifest','ikon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(PRE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('xaelectro-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// jaringan dulu supaya versi baru langsung terpakai, simpanan dipakai saat offline
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.open(V).then(async c=>{try{const x=await fetch(r);if(x.ok)c.put(r,x.clone());return x}catch(g){return(await c.match(r,{ignoreSearch:true}))||(r.mode==='navigate'&&await c.match('./'))||Response.error()}}))});
