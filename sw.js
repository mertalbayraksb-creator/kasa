/* KASA service worker: çevrimdışı önbellek + günlük hatırlatma bildirimi */
const V='kasa-v1';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const key=r.mode==='navigate'?'index.html':r;
  e.respondWith(caches.open(V).then(async c=>{
    const hit=await c.match(key,{ignoreSearch:true});
    const net=fetch(r).then(res=>{if(res.ok)c.put(key,res.clone());return res}).catch(()=>hit);
    return hit||net;
  }));
});
function idb(){return new Promise((res,rej)=>{const q=indexedDB.open('kasa',1);q.onupgradeneeded=()=>{if(!q.result.objectStoreNames.contains('kv'))q.result.createObjectStore('kv')};q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)})}
const get=(db,k)=>new Promise(res=>{const q=db.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>res(q.result);q.onerror=()=>res(null)});
const set=(db,k,v)=>new Promise(res=>{const t=db.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=res;t.onerror=res});
async function check(){
  const db=await idb(),due=(await get(db,'due'))||[],seen=(await get(db,'ntf'))||{};
  const d=new Date(),td=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  const now=due.filter(x=>x.d<=td&&!seen[x.k]);if(!now.length)return;
  for(const x of now)seen[x.k]=td;await set(db,'ntf',seen);
  await self.registration.showNotification(now.length===1?now[0].t:`${now.length} yapılacak`,{body:now.slice(0,4).map(x=>x.t).join('\n'),icon:'icon-192.png',badge:'icon-192.png',tag:'kasa-due'});
}
self.addEventListener('periodicsync',e=>{if(e.tag==='kasa-daily')e.waitUntil(check())});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(cs=>{for(const c of cs)if('focus' in c)return c.focus();return self.clients.openWindow('./#ozet')}))});
