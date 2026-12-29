const C='potje-1',V='https://www.gstatic.com/firebasejs/10.12.2/firebase-';
const FILES=['./','index.html','firebase-config.js','manifest.json','icon-192.png',V+'app-compat.js',V+'auth-compat.js',V+'firestore-compat.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES))));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!=='GET'||![location.host,'www.gstatic.com','fonts.googleapis.com','fonts.gstatic.com'].includes(u.host))return;
 e.respondWith(fetch(e.request).then(r=>{const k=r.clone();if(r.ok||r.type==='opaque')caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)))});
