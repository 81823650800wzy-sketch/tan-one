// Portfolio scope only. No API calls, other projects or cross-origin media.
const root=new URL(self.registration.scope)
const prefix='tan-one-home-',name=prefix+'4c9afd7fb710bf45'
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
  if(res.status===200&&!res.redirected&&res.headers.get('content-type')?.includes('text/html')&&(await res.clone().text()).includes('intro42.scene47(')){
    const store=await caches.open(name);await store.put(root.href,res)
  }else await fresh()
  await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const key of await caches.keys())if(key!==name&&key.startsWith(prefix))await caches.delete(key)
  await self.clients.claim()
})()))
const sound47=new Map(), music47=new Set(["./media/whistle36.mp3", "./media/room245-e0202aeb0c0d.m4a", "./media/room345-eff2920da4ac.m4a", "./media/room445-b2096ea71dc4.m4a"].map(f=>new URL(f,root).href))
async function musicResponse(req,extend){
 const range=req.headers.get('range'), m=range?.match(/^bytes=(\d+)-(\d*)$/)
 if(range&&!m)return fetch(req)
 const url=req.url
 let bank
 try{bank=await caches.open(name)}catch{return fetch(req)}
 const saved=await bank.match(url).catch(()=>null)
 if(saved){
    if(!range)return saved
    const b=await saved.blob(),a=+m[1],z=m[2]?Math.min(+m[2],b.size-1):b.size-1
    if(a>z||a>=b.size)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+b.size}})
    return new Response(b.slice(a,z+1,b.type),{status:206,headers:{
      'Content-Type':b.type,'Content-Range':'bytes '+a+'-'+z+'/'+b.size,
      'Content-Length':String(z-a+1),'Accept-Ranges':'bytes'
    }})
 }
 // Pass probes and seeks through natively. Stream an open-ended first GET
 // immediately and retain its full 200 response even if the viewer leaves the room.
 if((range&&range!=='bytes=0-')||sound47.has(url))return fetch(req)
 const res=await fetch(url,{credentials:'omit'})
 const bytes=+res.headers.get('content-length')
 if(res.status!==200||res.redirected||bytes<1||bytes>2400000||res.headers.has('content-encoding')||!/^(audio\/|video\/mp4|application\/octet-stream)/i.test(res.headers.get('content-type')||''))return fetch(req)
 const copy=res.clone()
 const store=bank.put(url,copy).catch(()=>{}).finally(()=>sound47.delete(url))
 sound47.set(url,store);extend(store)
 if(!range)return res
 const h=new Headers(res.headers);h.set('Content-Range','bytes 0-'+(bytes-1)+'/'+bytes);h.set('Accept-Ranges','bytes')
 return new Response(res.body,{status:206,headers:h})
}
// Decoders may be evicted on a phone. Keep at most 3.4 MiB of original MP4
// openings in this release's own cache, separately from the decoder pool.
const openings=new Map(),loading=new Map()
for(const [id,[size,head,revision]] of Object.entries({"sorry": [19776896, 1048576, "89f8ec523dffb3d2"], "thread": [8608555, 655360, "6b3726f69bdc0707"], "air": [19743627, 1048576, "1247b4cc205daa77"], "cross": [420277, 420277, "315084c3e5397328"], "draw": [342975, 342975, "07c8cd70a5b3558a"]})){
 const url=new URL('media/'+id+'.mp4',root).href
 openings.set(url,{url,size,head,key:url+'?opening='+revision})
}
function exactRange(r,a,b,size){
 return r.status===206&&!r.redirected&&!r.headers.has('Content-Encoding')&&
   r.headers.get('Content-Range')==='bytes '+a+'-'+b+'/'+size
}
async function storeHead(info){
 const {url,size,head,key}=info
 const cache=await caches.open(name)
 if(await cache.match(key))return
 const r=await fetch(url,{headers:{Range:'bytes=0-'+(head-1)},priority:'low',credentials:'omit'})
 if(!exactRange(r,0,head-1,size)&&!(head===size&&r.status===200&&!r.redirected)){
    await r.body?.cancel();return
 }
 const b=await r.blob()
 if(b.size===head)await cache.put(key,new Response(b,{headers:{'Content-Type':'video/mp4'}}))
}
self.addEventListener('message',e=>{
 if(e.data?.type!=='warm47'||!e.source?.url?.startsWith(root.href))return
 const info=openings.get(e.data.url)
 if(!info)return
 if(!loading.has(info.key)){
   const job=storeHead(info).catch(()=>{}).finally(()=>loading.delete(info.key))
   loading.set(info.key,job)
 }
 e.waitUntil(loading.get(info.key))
})
async function filmResponse(req,info,range){
 const {url,size,head,key}=info
 const a=+range[1],b=range[2]?Math.min(size-1,+range[2]):size-1
 if(a>=head||b<a)return fetch(req)
 const pending=loading.get(key)
 if(pending)await Promise.race([pending,new Promise(ok=>setTimeout(ok,1800))])
 const bank=await caches.open(name)
 const copy=await bank.match(key)
 if(!copy)return fetch(req)
 const part=await copy.blob()
 if(part.size!==head)return fetch(req)
 const headers={'Content-Type':'video/mp4','Content-Length':String(b-a+1),
    'Content-Range':'bytes '+a+'-'+b+'/'+size,'Accept-Ranges':'bytes'}
 if(b<head)return new Response(part.slice(a,b+1),{status:206,headers})
 // Feed the cached opening straight to the decoder. Only pull the remainder
 // at native speed and propagate seeks/cancellation to the network reader.
 const ctl=new AbortController()
 let reader,stopped=false
 const stream=new ReadableStream({
    async start(c){c.enqueue(new Uint8Array(await part.slice(a).arrayBuffer()))},
    async pull(c){
      if(!reader){
         const end=b===size-1?'':b
         const r=await fetch(url,{headers:{Range:'bytes='+head+'-'+end},credentials:'omit',signal:ctl.signal})
         if(!exactRange(r,head,b,size)){
            await r.body?.cancel()
            throw Error('Unexpected byte range')
         }
         reader=r.body.getReader()
      }
      const chunk=await reader.read()
      if(stopped)return
      if(chunk.done)c.close()
      else c.enqueue(chunk.value)
    },
    cancel(){stopped=true;ctl.abort();return reader?.cancel().catch(()=>{})}
 })
 return new Response(stream,{status:206,headers})
}
self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url)
 if(req.method==='GET'&&openings.has(req.url)&&!['reload','no-cache','no-store'].includes(req.cache)){
    const rg=req.headers.get('Range')?.match(/^bytes=(\d+)-(\d*)$/)
    if(rg&&+rg[1]<openings.get(req.url).head)e.respondWith(filmResponse(req,openings.get(req.url),rg).catch(()=>fetch(req)))
    return
 }
 if(req.method==='GET'&&music47.has(u.href)&&req.cache!=='reload'&&req.cache!=='no-cache'&&req.cache!=='no-store'){
   let store
   const request=musicResponse(req,p=>{store=p}).catch(()=>fetch(req))
   e.waitUntil(request.then(()=>store).catch(()=>{}))
   e.respondWith(request)
   return
 }
 if(req.method!=='GET'||req.mode!=='navigate'||u.origin!==root.origin||u.pathname!==root.pathname||u.search||req.cache==='reload'||req.cache==='no-cache')return
 const hit=caches.open(name).then(store=>store.match(root.href)).catch(()=>null)
 const network=fresh()
 e.waitUntil(network.then(()=>{},()=>{}))
 e.respondWith(hit.then(cached=>cached||network))
})
