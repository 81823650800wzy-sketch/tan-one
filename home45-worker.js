// Cache the public homepage only. Leave all videos, byte ranges and other projects alone.
const root=new URL(self.registration.scope)
const prefix='tan-one-home-',name=prefix+'fa90149cb02d7ebe'
async function fresh(){
 const res=await fetch(root.href,{credentials:'omit',cache:'no-cache'})
 if(res.status===200&&!res.redirected&&res.headers.get('content-type')?.includes('text/html')){
   const copy=res.clone()
   const markup=await copy.text()
   if(markup.includes('id="loop36"')&&markup.includes('window.intro42')&&markup.includes('</html>')){
      const bank=await caches.open(name)
      await bank.put(root.href,res.clone())
   }
 }
 return res
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
  // Reuse the browser's warm copy on first installation.
  let res=await fetch(root.href,{credentials:'omit',cache:'force-cache'})
  if(res.status===200&&!res.redirected&&res.headers.get('content-type')?.includes('text/html')&&(await res.clone().text()).includes('id="play45"')){
    const store=await caches.open(name);await store.put(root.href,res)
  }
  await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const key of await caches.keys())if(key!==name&&key.startsWith(prefix))await caches.delete(key)
  await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url)
 if(req.method!=='GET'||req.mode!=='navigate'||u.origin!==root.origin||u.pathname!==root.pathname||u.search||req.cache==='reload'||req.cache==='no-cache')return
 const hit=caches.open(name).then(store=>store.match(root.href)).catch(()=>null)
 const network=fresh()
 e.waitUntil(network.then(()=>{},()=>{}))
 e.respondWith(hit.then(cached=>cached||network))
})
