// The build replaces both placeholders. Only same-origin, preselected shell files are cached.
const root=self.registration.scope
const prefix='Duebird-web:'+root+':'
const cacheName=prefix+'9592b0f95b857b2e76-v2'
const paths=["index.html","style.css","app.js","inapp-banner.js","font.woff2","pdf.min.mjs","pdf.worker.min.mjs","site.webmanifest","icon16.png","icon32.png","icon48.png","icon128.png","icon180.png","icon192.png","icon512.png"].map(path=>new URL(path,root).href)
const page=new URL('index.html',root).href
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(paths.map(url=>new Request(url,{cache:'reload',credentials:'omit',redirect:'follow'})))).then(()=>self.skipWaiting()))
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
 const isNav=req.mode==='navigate'
 const cleanUrl=new URL(url.href)
 cleanUrl.search=''
 const key=(isNav&&(cleanUrl.href===root||cleanUrl.href===page))||url.href===root?page:url.href
 if(!paths.includes(key))return
 event.respondWith((async()=>{
  const cache=await caches.open(cacheName)
  return await cache.match(key)||fetch(req)
 })())
})
