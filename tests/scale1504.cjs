// 15.0.4 actor proportions. A guest fixture checks the same approved
// standee in HQ and the static comparison; no live combat data is modified.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),source=process.argv.includes('--source'),out=process.env.PREVIEW_DIR;
const types={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://localhost').pathname);if(p.endsWith('/'))p+='index.html';const f=path.resolve(root,'.'+p);if(!f.startsWith(root+path.sep)){r.writeHead(404);return r.end()}fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(e?'':b)})});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 const page=await b.newPage({viewport:{width:390,height:695},isMobile:true,hasTouch:true,reducedMotion:'reduce'}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 try{
  await page.goto('http://127.0.0.1:'+server.address().port+'/11/'+(source?'goc.html':'')+'?khach=1',{waitUntil:'domcontentloaded',timeout:90000});
  await page.waitForFunction(()=>Q75Team&&Q72Life&&Q77Acc?.account&&QTiLe999?.standee&&Q16Show);
  // Isolated guest entitlement only; do not alter the real player profile.
  await page.evaluate(async()=>{QCompass991.skip();Q14Story.skipIntro();for(const d of document.querySelectorAll('dialog[open]'))d.close();menu();await Promise.all([(window.Q39Tai?.goi?.(),Q16Skins.ready),(window.Q39Tai?.goi?.(),Q15Team.ready),document.fonts.ready]);LD.roster75.joined=Array.from({length:10},(_,i)=>i);window.Q82={...Q82,skin:()=>true};ldHQ()});
  await page.waitForSelector('#room57');
  await page.waitForFunction(()=>QTiLe999.nativeDuy(document.querySelector('#talk57-0 img')));
  const equip=async(ids)=>{
   await page.evaluate(async ids=>{
    [Q444Skins.set,Q444Skins.setDung,Q444Skins.setLinh].forEach((set,i)=>{if(!set(ids[i]))throw Error('Không chọn được '+ids[i])});
    Q444Skins.refresh();
    const images=[...document.querySelectorAll('#room57 .paint78 img')];
    for(const im of images){for(let n=0;n<5;n++)try{await im.decode();QTiLe999.tight(im);await im.decode();break}catch(e){if(n===4)throw e}}
    await Promise.all(ids.map((id,i)=>QTiLe999.standee(i,id)));
    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r))));
   },ids);
  };
  const ids=await page.evaluate(()=>[0,1,2].map(i=>Q444Skins.skinIds(i)));
  const combinations=[...ids[0].map(id=>[id,'original','original']),...ids[1].slice(1).map(id=>['original',id,'original']),...ids[2].slice(1).map(id=>['original','original',id]),['thien-menh-anh-hung','rap-deo-vai','dieu-ca-nguoc-gio']];
  let count=0,maxFloor=0,maxHeight=0;
  if(out)fs.mkdirSync(out,{recursive:true});
  for(const [w,h] of [[320,568],[390,695],[844,390],[1280,720]]){
   await page.setViewportSize({width:w,height:h});
   for(const ids of combinations){
    await equip(ids);
    const v=await page.evaluate(()=>[0,1,2].map(i=>{
     const im=document.querySelector('#talk57-'+i+' img'),r=im.getBoundingClientRect();
     const k=Math.min(r.width/im.naturalWidth,r.height/im.naturalHeight);
     return {h:im.naturalHeight*k,bottom:r.bottom,width:im.naturalWidth*k,ratio:QTiLe999.standRatio(i,Q16Skins.current(i)),slot:im.closest('button').getBoundingClientRect().width,src:im.getAttribute('src'),native:QTiLe999.nativeDuy(im)}
    }));
    const floors=v.map(o=>o.bottom),floor=Math.max(...floors)-Math.min(...floors);maxFloor=Math.max(maxFloor,floor);
    const units=v.map(o=>o.h/o.ratio),delta=Math.max(...units)-Math.min(...units);maxHeight=Math.max(maxHeight,delta);
    assert(floor<.6,'Lệch chân '+w+': '+ids+' '+floor);
    assert(delta<1.2,'Lệch cỡ chung '+w+': '+ids+' '+delta);
    assert(v.every(o=>o.width<=o.slot+1),'Cắt thân/phụ kiện');
    if(ids[0]==='original')assert(v[0].native,'Duy chưa dùng rig gốc đã duyệt');
    const unchanged=await page.evaluate(()=>{const a=[...document.querySelectorAll('#room57 .paint78 img')],s=a.map(im=>im.src);Q444Skins.refresh();return a.every((im,i)=>im.src===s[i])});
    assert(unchanged,'Refresh lặp nguồn hiệu chỉnh');
    count++;
   }
  }
  await equip(['thien-menh-anh-hung','dung-may','linh-loi']);
  await page.setViewportSize({width:390,height:695});
  if(out)await page.locator('#room57 .paint78').screenshot({path:path.join(out,'hq-s-plus.png')});
  const sameHQ=await page.evaluate(async()=>Promise.all([0,1,2].map(async i=>{
   const ref=await QTiLe999.standee(i,Q16Skins.current(i));
   // Exact same cached crop, with no second head or body transformation.
   return document.querySelector('#talk57-'+i+' img').src===ref.src;
  })));
  assert(sameHQ.every(Boolean),'So dáng và Trụ sở không dùng cùng mẫu');
  const readWallet=()=>page.evaluate(()=>({coins:LD.coins,tb:LD.crystals,done:LD.completed,history:[...LD.history],looks:[0,1,2].map(i=>Q16Skins.current(i))}));
  const before=await readWallet();
  await page.evaluate(()=>Q16Show.openSkin(0,'khong-ngay-tro-ve'));
  await page.locator('#show16 [data-compare]').click();
  await page.waitForFunction(()=>document.querySelector('#show16 canvas').dataset.lineupReady==='true');
  assert.equal(await page.locator('#show16 canvas').getAttribute('data-lineup'),'khong-ngay-tro-ve,dung-may,linh-loi');
  if(out)await page.locator('#show16 canvas').screenshot({path:path.join(out,'so-dang-s-plus.png')});
  // Rapid preview switches do not allow a delayed old standee to paint.
  await page.locator('#show16 [data-next]').click();
  await page.locator('#show16 [data-next]').click();
  await page.waitForFunction(()=>{const d=document.querySelector('#show16'),cv=d.querySelector('canvas');return cv.dataset.lineupReady==='true'&&cv.dataset.lineup?.startsWith(d.dataset.skin+',')});
  assert.deepEqual(await readWallet(),before,'So dáng đã đổi hồ sơ thật');
  await page.locator('#show16 [data-exit]').click();
  // Combat: compare the actual stand/dynamic rig in the existing camera scale.
  // Duy 1m72, Dũng 1m67, Linh 1m65. Evolved/non-human silhouettes keep
  // existing props, wings, additional mechanical arms and body forms.
  const rig=await page.evaluate(()=>{
   const result=[];
   for(let i=0;i<10;i++)for(const id of Q444Skins.skinIds(i))for(const evo of [false,true])for(const move of ['idle','run','attack']){
    const cv=document.createElement('canvas');cv.width=440;cv.height=448;const c=cv.getContext('2d',{willReadFrequently:true});c.translate(220,395);
    const h=i>=6?QTiLe999.fieldHeight(225,i):Q20Clock.height(i,evo)*QTiLe999.scale(i,evo?(i===0?'duy-idle':chars[i].evo):chars[i].normal)*3;
    const ok=Q73Rig.draw(c,{i,skin:id,evo,height:h,face:1,move,time:.2,cycle:.26,step:1,progress:.38,still:true,poseOnly:true});
    const a=c.getImageData(0,0,440,448).data;let top=448,bottom=-1,left=440,right=-1;
    for(let y=0;y<448;y++)for(let x=0;x<440;x++)if(a[(y*440+x)*4+3]>50){top=Math.min(top,y);bottom=Math.max(bottom,y);left=Math.min(left,x);right=Math.max(right,x)}
    result.push({i,id,evo,move,h,ok,top,bottom,left,right});
   }
   return result;
  });
  assert(rig.every(x=>x.ok&&x.bottom>x.top),'Pose model trống: '+JSON.stringify(rig.filter(x=>!x.ok||x.bottom<=x.top)));
  // Team picture and model rig use consistent physical units; actual shell
  // decoration can protrude beyond the anatomical head. Check the scale
  // contract, not a hard forced bbox on a winged/monstrous form.
  const canon=await page.evaluate(()=>[QTiLe999.cm(0),QTiLe999.cm(1),QTiLe999.cm(2),QTiLe999.cm(6),QTiLe999.cm(8),QTiLe999.cm(9)]);
  assert.deepEqual(canon,[172,167,165,110,164,200]);
  const field=await page.evaluate(()=>Array.from({length:10},(_,i)=>QTiLe999.fieldHeight(172,i)));
  assert(Math.abs(field[1]-167)<1e-6&&Math.abs(field[2]-165)<1e-6);
  assert.deepEqual(field.slice(6),[172,172,172,172],'Guest rig already scales the form');
  assert.deepEqual(errors,[]);
  console.log('PASS',count,'comparison layouts, floor spread',maxFloor.toFixed(3),'px; common scale spread',maxHeight.toFixed(3),'px;',rig.length,'real rig poses; current equipped teammates and no profile mutation');
 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)})
