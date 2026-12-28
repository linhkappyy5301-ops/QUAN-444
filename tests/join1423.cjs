// Start with the guest captain. Check the actual welcome queue for the other nine slots.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const fs=require('node:fs'),http=require('node:http'),path=require('node:path');
const root=path.resolve(__dirname,'..'),out=process.env.PREVIEW_DIR;
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((q,r)=>{
 const f=path.join(root,decodeURIComponent(new URL(q.url,'http://localhost').pathname));
 fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(e?'':d)});
});
async function check(p,i){
 const sheet=p.locator('#tuong30[open]');
 await p.waitForFunction(i=>document.querySelector('#tuong30[open] h2')?.textContent===chars[i].name,i,{timeout:10000});
 await sheet.evaluate(async s=>{await document.fonts.ready;await Promise.all([...s.querySelectorAll('figure img')].map(im=>im.decode()))});
 const state=await sheet.evaluate((s,i)=>{
  const frame=s.querySelector('figure').getBoundingClientRect();
  const actors=[...s.querySelectorAll('figure img')].map((im,j)=>{
   const box=im.getBoundingClientRect(),w=im.naturalWidth,h=im.naturalHeight,k=Math.min(box.width/w,box.height/h);
   const cv=document.createElement('canvas');cv.width=w;cv.height=h;
   const ctx=cv.getContext('2d');ctx.drawImage(im,0,0);
   const data=ctx.getImageData(0,0,w,h).data;let l=w,r=-1,t=h,b=-1;
   for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(data[(y*w+x)*4+3]>32){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
   const x=box.x+(box.width-w*k)/2,y=box.y+(box.height-h*k)/2;
   return {src:im.getAttribute('src'),stand:QPortrait1421.stand(i,!!j),height:(b-t+1)*k,foot:y+(b+1)*k,
     fits:x+l*k>=frame.x-1&&x+(r+1)*k<=frame.right+1&&y+t*k>=frame.y-1&&y+(b+1)*k<=frame.bottom+1};
  });
  return {actors,empty:!!s.querySelector('q:empty,p:empty'),overflow:s.scrollWidth-s.clientWidth};
 },i);
 const info=JSON.stringify({i,...state});
 assert.equal(state.actors.length,i===8?2:1,info);
 assert.ok(!state.empty&&state.overflow<=1,info);
 for(const a of state.actors)assert.ok(a.src===a.stand&&a.height>36&&a.fits,info);
 if(i===8){
  const [nhi,an]=state.actors;
  assert.ok(Math.abs(nhi.height/an.height-164/172)<.012&&Math.abs(nhi.foot-an.foot)<2,info);
 }
 if(out&&i>=7)await p.screenshot({path:path.join(out,'join-'+p.viewportSize().width+'-'+i+'.png')});
 await sheet.locator('[data-t30=ok]').click();
}
(async()=>{
 if(out)fs.mkdirSync(out,{recursive:true});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('response',r=>{if(r.status()>=400&&r.request().resourceType()==='image')errors.push(r.url())});
  await p.goto('http://127.0.0.1:'+server.address().port+'/11/index.html?khach=1');
  await p.waitForFunction(()=>window.Q30Scene&&window.Q77Acc?.account);
  await p.evaluate(()=>{
   QCompass991.skip();Q14Story.skipIntro();document.querySelectorAll('dialog[open]').forEach(d=>d.close());menu();
   LD.roster75.joined=chars.map((_,i)=>i);
   Q30Scene.welcome(LD.roster75.joined);
  });
  for(let i=1;i<10;i++)await check(p,i);
  for(const [width,height]of [[320,568],[844,390],[1280,720]]){
   await p.setViewportSize({width,height});
   await p.evaluate(()=>Q30Scene.welcome([7,8,9]));
   for(const i of [7,8,9])await check(p,i);
  }
  assert.deepEqual(errors,[]);
  console.log('Gia nhập đội · 9 nhân vật sau đội trưởng, 4 khung hình, đủ ảnh, không lời thoại trống');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)});
