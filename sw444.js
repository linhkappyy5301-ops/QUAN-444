// Keep the old cache for shared media and offline fallback during a 997a upgrade.
// Bump release when the app changes. Keep past revisedMedia entries for fallback.
const base=self.registration.scope,cacheName='quan444-offline-997a';
const release='n29a',marker=base+'tai/active-release',fileCount=771;
const pathOf=url=>url.startsWith(base)?url.slice(base.length).split('?')[0]:null;
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));

// 997a clients may have different revisions of the 9972 artwork. Stage those
// and every script, stylesheet and entry separately. Never overwrite a working
// shell during a partial download. One final marker switches readers together.
const revisedMedia=new Set([
 'choi/BangDo444-v04.woff2',
 'tai/icon192.png',
 'tai/icon512.png',
 'choi/assets/duy-face.png',
 'choi/assets/duy-idle.png',
 'choi/assets/duy-run.png',
 'choi/assets/duy-jump.png',
 'choi/assets/duy-attack.png',
 'choi/assets/hem/ton-dan.webp',
 'choi/assets/the/xuan-ve.webp',
 'choi/assets/film69/quai77.webp',
 'choi/assets/skins/thien-menh-anh-hung-card.webp',
 'choi/assets/skins/anh-hung-quai.webp',
 'choi/assets/skins/hac-hoa-quai.webp',
 'choi/assets/skins/hip-hop-quai.webp',
 'choi/assets/skins/qua-tai-quai.webp',
 'choi/assets/skins/thien-menh-anh-hung-quai.webp',
 'choi/assets/skins/xuan-ve-quai.webp',
 'choi/assets/skins/bao-luc-va-nghe-thuat-quai.webp'
]);
async function activeRelease(){
 const record=await caches.match(marker,{cacheName});
 return record?.headers.get('X-Q444-Release');
}
function stagedKey(key,version){
 if(!version)return key;
 const path=pathOf(key);
 return /\.(?:html|js|css|json|webmanifest)$/.test(path)||revisedMedia.has(path)
  ?key+'?q444='+version:key;
}
let job;
async function offline(){
 const cache=await caches.open(cacheName);
 const response=await fetch(base+'tai/files.json',{cache:'no-store'});
 if(!response.ok||response.redirected)throw Error('manifest');
 const files=await response.json();
 if(!Array.isArray(files)||!files.includes('98/index.html')||files.length!==fileCount||new Set(files).size!==fileCount)throw Error('manifest');
 let index=0,n=0,failed=0;
 const report=async()=>{for(const c of await self.clients.matchAll({includeUncontrolled:true}))if(c.url.startsWith(base+'tai/'))c.postMessage({channel:'q444',busy:true,n,total:files.length})};
 async function worker(){
  while(index<files.length){
   const key=new URL(files[index++],base).href;
   if(!key.startsWith(base))throw Error('path');
   try{
    const target=stagedKey(key,release);
    if(!await cache.match(target)){
     const r=await fetch(key,{cache:'no-cache',signal:AbortSignal.timeout(45000)});
     if(!r.ok||r.redirected)throw Error('file');
     await cache.put(target,r);
    }
    if(++n%10===0)await report();
   }catch{failed++}
  }
 }
 await Promise.all(Array.from({length:5},worker));
 if(failed)throw Error('missing');
 await cache.put(marker,new Response('ready',{headers:{'X-Q444-Release':release}}));
}
self.addEventListener('message',e=>{
 if(!e.source?.url.startsWith(base+'tai/')||!['status','download'].includes(e.data?.type))return;
 e.waitUntil((async()=>{
  try{
   if(e.data.type==='download'&&!job)job=offline().finally(()=>job=null);
   if(job)await job;
   const cache=await caches.open(cacheName);
   const active=await activeRelease(),ready=active===release;
   if(!ready&&(active||await cache.match(base+'tai/complete-997a'))){
    e.source.postMessage({channel:'q444',ready,msg:'Đã có bản cũ. Bấm tải để cập nhật dữ liệu chơi ngoại tuyến.'});
    return;
   }
   e.source.postMessage({channel:'q444',ready,msg:ready?'Đã tải xong. Có thể chơi ngoại tuyến.':'Chưa tải đủ dữ liệu ngoại tuyến.'});
  }catch{e.source.postMessage({channel:'q444',msg:'Tải chưa xong. Kiểm tra mạng và dung lượng rồi bấm tải tiếp.'})}
 })())
});
self.addEventListener('fetch',e=>{
 const r=e.request,path=pathOf(r.url);
 if(r.method!=='GET'||path===null||!(/^(choi|tai|98)\//.test(path)||path===''||path==='index.html'))return;
 const key=base+(['','98/','choi/','index.html','choi/index.html'].includes(path)?'98/index.html':path==='tai/'?'tai/index.html':path);
 e.respondWith((async()=>{
  const target=stagedKey(key,release)===key?key:stagedKey(key,await activeRelease());
  const cached=await caches.match(target,{cacheName});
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
