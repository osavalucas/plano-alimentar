// Funciona sem internet: guarda os arquivos do app no aparelho.
// Com internet, busca a versão mais nova (e atualiza a cópia); sem internet, usa a cópia.
const CACHE='plano-v1';
const FILES=['./','index.html','css/app.css','js/data.js','js/plan.js','js/app.js','manifest.json','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 e.respondWith((async()=>{
  const c=await caches.open(CACHE);
  try{
   const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res});
   const hit=await c.match(r,{ignoreSearch:true});
   if(hit){e.waitUntil(net.catch(()=>{}));return await Promise.race([net,new Promise(ok=>setTimeout(()=>ok(hit),2500))])}
   return await net;
  }catch(err){return(await c.match(r,{ignoreSearch:true}))||(await c.match('index.html'))||Response.error()}
 })());
});
