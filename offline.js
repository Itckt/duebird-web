// Precache the small shell. Recognition assets are optional, fetched only after
// a user chooses a screenshot. Never cache file contents or arbitrary URLs.
const root=self.registration.scope
const prefix='Duebird-web:'+root+':'
const cacheName=prefix+'3a025b20b145a7f0da'
const paths=["index.html","style.css","app.js","inapp-banner.js","font.woff2","pdf.min.mjs","pdf.worker.min.mjs","site.webmanifest","icon16.png","icon32.png","icon48.png","icon128.png","icon180.png","icon192.png","icon512.png"].map(path=>new URL(path,root).href)
const extras=["ocr-worker.js","ocr-core.js","ocr-lstm.wasm","ocr-en.bin","ocr-zh.bin"].map(path=>new URL(path,root).href)
const page=new URL('index.html',root).href
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(paths.map(url=>new Request(url===page?root:url,{cache:'reload',credentials:'omit',redirect:'follow'})))).then(()=>self.skipWaiting()))
})
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const previous=(await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==cacheName)
  await Promise.all(previous.map(k=>caches.delete(k)))
  await self.clients.claim()
 })())
})
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||req.headers.has('authorization')||req.headers.has('range'))return
 const url=new URL(req.url)
 url.hash=''
 if(req.mode==='navigate')url.search=''
 const key=url.href===page?root:url.href
 const optional=extras.includes(key)
 if(!optional&&key!==root&&!paths.includes(key))return
 event.respondWith((async()=>{
  const cache=await caches.open(cacheName)
  const cached=await cache.match(key)
  if(cached)return cached
  const response=await fetch(req)
  if(optional&&response.ok&&response.type==='basic'&&!response.redirected){
   try{await cache.put(key,response.clone())}catch{}
  }
  return response
 })())
})

// Clicking an in-page reminder brings the matching school to the foreground.
// This handler does not schedule notifications after the page is closed.
self.addEventListener('notificationclick',event=>{
 event.notification.close()
 const id=event.notification.data?.school
 const target=new URL(root)
 target.hash=typeof id==='string'&&/^[a-z0-9_-]{1,35}$/i.test(id)?'home?school='+id:'home'
 event.waitUntil(self.clients.openWindow(target.href))
})
