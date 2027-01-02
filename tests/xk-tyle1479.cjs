// node tests/xk-tyle1479.cjs · Chiều cao ba nhân vật: Duy 1m72 > Dũng 1m67 > Linh 1m65, trong trận và trong cảnh truyện.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),doc=f=>fs.readFileSync(path.join(root,'11/choi',f),'utf8');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg'};
// Cảnh truyện: một bảng số cho cả bốn tệp.
for(const f of ['v34-canh-cong.js','v35-chong-cong.js','v36-doi-thuong.js'])assert.match(doc(f),/dung:\.971,linh:\.959/,f);
assert.match(doc('v31-san-khau.js'),/a:\.971,l:\.959/);
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);fs.readFile(path.join(root,u),(e,d)=>{r.writeHead(e?404:200,{'content-type':mime[path.extname(u)]||'application/octet-stream'});r.end(e?'':d)})});
(async()=>{
 await new Promise(d=>srv.listen(0,d));
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 try{
  const p=await(await b.newContext({viewport:{width:390,height:700},isMobile:true,hasTouch:true,deviceScaleFactor:2})).newPage(),loi=[];p.on('pageerror',e=>loi.push(e.message));
  await p.goto('http://localhost:'+srv.address().port+'/11/goc.html?khach=1',{timeout:60000});
  await p.waitForFunction(()=>window.Q14Story&&window.QCompass991&&window.QHem1479,null,{timeout:60000});
  const r=await p.evaluate(async()=>{
   QCompass991.skip();Q14Story.skipIntro();document.querySelectorAll('dialog[open]').forEach(d=>d.close());menu();LD.completed=12;
   const c={...ldMake('C',0),evt:'none',boss:false,zone:0};Q75.main=chosen=0;ldContract=c;ldAccepted=ldRewarded=false;mode='brief';Q75.launchReady(c);
   for(let i=0;i<80&&mode!=='play';i++){document.querySelector('#firstHunt1458 .fh1458Go')?.click();await new Promise(r=>setTimeout(r,200))}
   await Promise.all([(window.Q39Tai?.goi?.(),Q15Team.ready),(window.Q39Tai?.goi?.(),Q16Skins.ready)]);await new Promise(r=>setTimeout(r,800));
   const S=4,W=canvas.width,H=canvas.height,y0=Math.min(900,H-160);
   const cao=ve=>{ctx.save();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);ctx.setTransform(S,0,0,S,W>>1,y0);ve();ctx.restore();
    const d=ctx.getImageData(0,0,W,H).data;let t=-1;for(let y=0;y<H&&t<0;y++){let n=0;for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>130)n++;if(n>3)t=y}return (y0-t)/S};
   const nv=(i,pose)=>{const f=()=>actor57(i,{x:player.x,y:player.y,z:0,vx:0,vy:0,ground:true,attack:0},0,[0,0],pose,75,false,1,false,true);cao(f);return cao(f)};
   const npc=a=>{const n=Q444LivingWorld.state.npcs;return n.map(b=>[b.lw.actor.id,b.h])};
   return {duy:nv(0,'human-idle'),dung:nv(1,'dung-new'),linh:nv(2,'linh-new'),quai:nv(0,'duy-idle'),dungEvo:nv(1,'dung-evo'),hong:nv(6,chars[6].normal),npc:npc()};
  });
  console.log(JSON.stringify(r));
  const gan=(a,b,t)=>assert.ok(Math.abs(a-b)<=1.2,t+' '+a.toFixed(1)+', cần '+b.toFixed(1));
  gan(r.dung,r.duy*167/172,'Dũng trong trận');gan(r.linh,r.duy*165/172,'Linh trong trận');
  assert.ok(r.duy>r.dung&&r.dung>r.linh,'Thứ tự cao thấp');
  gan(r.dungEvo,r.dung,'Dũng tiến hóa giữ cỡ dạng người');gan(r.hong,r.duy*110/172,'Bé Hồng 1m10');
  assert.deepEqual(loi,[]);console.log('Tỉ lệ ba nhân vật ✓');
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exit(1)});
