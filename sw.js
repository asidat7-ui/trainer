var V='trainer-v1',CORE=['./index.html','./clips.json','./manifest.webmanifest','./icon-192.png','./apple-touch-icon.png'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(V).then(function(c){return Promise.all(CORE.map(function(u){return c.add(u).catch(function(){});}));}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V;}).map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  var r=e.request; if(r.method!=='GET') return;
  var u=new URL(r.url), page=r.mode==='navigate'||/index\.html$/.test(u.pathname);
  if(page){ e.respondWith(fetch(r).then(function(res){var c=res.clone();caches.open(V).then(function(ch){ch.put(r,c);});return res;}).catch(function(){return caches.match(r).then(function(m){return m||caches.match('./index.html');});})); return; }
  e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(res){if(res&&(res.ok||res.type==='opaque')){var c=res.clone();caches.open(V).then(function(ch){ch.put(r,c);});}return res;});}));
});
