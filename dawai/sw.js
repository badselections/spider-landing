/* Dawai offline: the page comes from the network when there is one, pictures and fonts from the device */
const C='dawai-2',CORE=['./','cal.js','remind.html','icon-192.png','app.webmanifest','icon-180.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('dawai-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 const mine=u.origin===location.origin&&u.pathname.startsWith(new URL('./',location).pathname),font=/(^|\.)(googleapis|gstatic)\.com$/.test(u.hostname);if(!mine&&!font)return;
 if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(C),t=new AbortController,h=setTimeout(()=>t.abort(),4000);
  const key=u.pathname.endsWith('remind.html')?'remind.html':'./';try{const n=await fetch(r.url,{signal:t.signal});if(n.ok)c.put(key,n.clone());return n}catch(x){return await c.match(key)||Response.error()}finally{clearTimeout(h)}})());return}
 e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(r);if(old)return old;const n=await fetch(r);if(n.ok||n.type==='opaque')c.put(r,n.clone());return n})())});
