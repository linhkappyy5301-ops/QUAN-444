const base=self.registration.scope,cacheName='quan444-offline-997a',marker=base+'tai/complete-997a';
const pathOf=url=>url.startsWith(base)?url.slice(base.length).split('?')[0]:null;
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
let job;
async function offline(){
 const cache=await caches.open(cacheName);
 const response=await fetch(base+'tai/files.json',{cache:'no-store'});
 if(!response.ok)throw Error('manifest');
 const files=await response.json();
 let index=0,n=0,failed=0;
 const report=async()=>{for(const c of await self.clients.matchAll({includeUncontrolled:true}))if(c.url.startsWith(base+'tai/'))c.postMessage({channel:'q444',busy:true,n,total:files.length})};
 async function worker(){
  while(index<files.length){
   const key=new URL(files[index++],base).href;
   if(!key.startsWith(base))throw Error('path');
   try{
    if(!await cache.match(key)){
     const r=await fetch(key,{cache:'no-cache',signal:AbortSignal.timeout(45000)});
     if(!r.ok||r.redirected)throw Error('file');
     await cache.put(key,r);
    }
    if(++n%10===0)await report();
   }catch{failed++}
  }
 }
 await Promise.all(Array.from({length:5},worker));
 if(failed)throw Error('missing');
 await cache.put(marker,new Response('ready'));
}
self.addEventListener('message',e=>{
 if(!e.source?.url.startsWith(base+'tai/')||!['status','download'].includes(e.data?.type))return;
 e.waitUntil((async()=>{
  try{
   if(e.data.type==='download'&&!job)job=offline().finally(()=>job=null);
   if(job)await job;
   const ready=!!await (await caches.open(cacheName)).match(marker);
   e.source.postMessage({channel:'q444',ready,msg:ready?'Đã tải xong. Có thể chơi ngoại tuyến.':'Chưa tải đủ dữ liệu ngoại tuyến.'});
  }catch{e.source.postMessage({channel:'q444',msg:'Tải chưa xong. Kiểm tra mạng và dung lượng rồi bấm tải tiếp.'})}
 })())
});
self.addEventListener('fetch',e=>{
 const r=e.request,path=pathOf(r.url);
 if(r.method!=='GET'||path===null||!(/^(choi|tai|98)\//.test(path)||path===''||path==='index.html'))return;
 const key=base+(['','98/','choi/','index.html','choi/index.html'].includes(path)?'98/index.html':path==='tai/'?'tai/index.html':path);
 e.respondWith((async()=>{
  const cached=await caches.match(key,{cacheName});
  if(cached&&r.mode!=='navigate'&&!r.headers.has('range')&&!r.url.includes('?v='))return cached;
  try{const res=await fetch(r);if(res.ok||!cached)return res}catch{}
  if(!cached)return Response.error();
  const range=/^bytes=(\d+)-(\d*)$/.exec(r.headers.get('range')||'');
  if(!range)return cached;
  const blob=await cached.blob(),start=+range[1],end=range[2]?Math.min(+range[2],blob.size-1):blob.size-1;
  if(start>end)return new Response(null,{status:416});
  return new Response(blob.slice(start,end+1),{status:206,headers:{'Content-Range':'bytes '+start+'-'+end+'/'+blob.size,'Content-Length':String(end-start+1),'Content-Type':blob.type,'Accept-Ranges':'bytes'}});
 })());
});
