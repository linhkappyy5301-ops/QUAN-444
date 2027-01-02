// Bộ trang phục Xuân Về, Há Cảo và Diều Cá Ngược Gió. Chỉ dùng hồ sơ khách tạm.
'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav','.svg':'image/svg+xml','.json':'application/json'};
const srv=http.createServer((q,r)=>{
 let p=decodeURIComponent(new URL(q.url,'http://localhost').pathname);
 if(p.endsWith('/'))p+='index.html';
 const f=path.resolve(root,'.'+p);
 if(!f.startsWith(root+path.sep)){r.writeHead(404);return r.end()}
 fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(e?'':b)});
});
const looks=['xuan-ve','dung-hao','dieu-ca-nguoc-gio'];
const slots=[[390,703],[390,844],[360,860],[320,568],[568,320],[844,390],[1280,720]];
async function settled(p){
 await p.evaluate(async()=>{
  await document.fonts.ready;
  await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
 });
}
function cast(){
 return [0,1,2].map(i=>{
  const el=document.querySelector('#talk57-'+i+' img'),css=getComputedStyle(el),r=el.getBoundingClientRect();
  const h=Math.min(r.height,r.width*el.naturalHeight/el.naturalWidth);
  const badge=el.parentNode.querySelector('b').getBoundingClientRect();
  return {h,base:r.bottom,room:badge.top-r.bottom,top:r.bottom-h-el.parentNode.getBoundingClientRect().top,
    fit:css.objectFit,skin:Q16Skins.current(i),cm:QTiLe999.cm(i)};
 });
}
function preview(){
 const el=document.querySelector('#figure72'),ctx=el.getContext('2d'),w=el.width,h=el.height,data=ctx.getImageData(0,0,w,h).data;
 let t=h,b=-1;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  if(data[4*(y*w+x)+3]>60){t=Math.min(t,y);b=y;break}
 }
 const rect=s=>document.querySelector(s).getBoundingClientRect(),box=el.getBoundingClientRect();
 const k=Math.min(box.width/w,box.height/h),sole=box.bottom-(h-b-1)*k,stage=rect('#stage72'),form=rect('#form72');
 return {h:(b-t+1)*k,sole,gaps:[rect('#job72').top-stage.top,form.top-sole,form.left-rect('.mates72').right,
   stage.right-box.right,...['.stats72','.name72','.move72'].map(sel=>box.left-rect('#read72 '+sel).right)]};
}
(async()=>{
 await new Promise(done=>srv.listen(0,'127.0.0.1',done));
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 try{
  const p=await browser.newPage({isMobile:true,viewport:{width:390,height:844},hasTouch:true}),errors=[];
  p.on('pageerror',err=>errors.push(err.message));
  await p.goto('http://127.0.0.1:'+srv.address().port+'/11/?khach=1',{timeout:75000});
  await p.waitForFunction(()=>window.Q75Team&&window.Q72Life&&window.Q77Acc?.account&&window.Q30Coach,null,{timeout:65000});
  await p.evaluate(async ids=>{
   QCompass991.skip();Q14Story.skipIntro();
   document.querySelectorAll('dialog[open]').forEach(d=>d.close());menu();ldHQ();
   await Promise.all([(window.Q39Tai?.goi?.(),Q15Team.ready),(window.Q39Tai?.goi?.(),Q16Skins.ready),QPortrait1421.prepare(),document.fonts.ready]);
   window.Q72Life={...Q72Life,deliveries:()=>6};
   LD.completed=30;LD.roster75.joined=[0,1,2,3,4,5];
   for(const t of Q82.outfits())LD.missions82.tailor85[t.id]=t.need;
   for(const k in LD.missions82.hunts)LD.missions82.hunts[k]=999;
   Q444Skins.set(ids[0]);Q444Skins.setDung(ids[1]);Q444Skins.setLinh(ids[2]);Q444Skins.refresh();
  },looks);
  await p.waitForSelector('#hallPick78');
  if(await p.locator('#chi30 [data-c30=off]').isVisible())await p.locator('#chi30 [data-c30=off]').click();
  await p.waitForFunction(()=>[0,1,2].every(i=>{
   const el=document.querySelector('#talk57-'+i+' img');
   return el?.complete&&el.naturalWidth&&el.dataset.tl999===el.getAttribute('src');
  }));
  for(const i of [1,0,2]){
   await p.locator('#talk57-'+i).click();
   await p.waitForFunction(i=>getComputedStyle(document.querySelector('.comm57'),'::before').backgroundImage.includes(portraitURL72(i)),i);
  }
  for(const [width,height] of slots){
   await p.setViewportSize({width,height});await settled(p);
   const trio=await p.evaluate(cast);
   assert.deepEqual(trio.map(a=>a.skin),looks);
   assert.deepEqual(trio.map(a=>a.cm),[172,167,165]);
   for(const a of trio){
    assert.equal(a.fit,'contain');
    assert.ok(a.room>=-1&&a.top>=-1&&Math.abs(a.base-trio[0].base)<1.5,JSON.stringify(a));
    assert.ok(Math.abs(a.h/trio[0].h-a.cm/172)<.03,JSON.stringify(trio));
   }
   if(width===360&&height===860)assert.ok(trio[2].h>=126,'Cánh Linh làm co người');
  }
  await p.locator('#hqMissions').click();
  for(const [width,height] of slots){
   await p.setViewportSize({width,height});
   for(const i of [0,1,2]){
    await p.locator('#pick'+i).click();await settled(p);
    const human=await p.evaluate(preview);
    await p.locator('#form72').click();await settled(p);
    const evo=await p.evaluate(preview);
    assert.ok(human.h>0&&Math.abs(evo.h/human.h-1)<.05&&Math.abs(human.sole-evo.sole)<2);
    assert.ok([...human.gaps,...evo.gaps].every(d=>d>=-1),JSON.stringify({width,height,i,human,evo}));
   }
   console.log(width+'×'+height+' · Bộ ba giữ đúng tỉ lệ, chân dung và hai dạng');
  }
  assert.deepEqual(errors,[]);
 }finally{await browser.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});
