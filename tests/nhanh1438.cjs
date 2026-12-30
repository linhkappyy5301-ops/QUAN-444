// Xem nhánh ngay trong cây kỹ năng. Không nạp hồ sơ thật, không gọi xử lý chiến đấu.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../11'),entry=process.argv.includes('--source')?'goc.html':'index.html';
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.woff2':'font/woff2','.json':'application/json'};
const srv=http.createServer((req,res)=>{
 const f=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
 if(!f.startsWith(root+path.sep)){res.writeHead(404);return res.end()}
 fs.readFile(f,(e,b)=>{res.writeHead(e?404:200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});res.end(e?'':b)});
});
const dir=process.env.PREVIEW_DIR;
const shot=(p,s)=>dir&&p.screenshot({path:path.join(dir,'nhanh-'+s+'.png'),scale:'css'});
const bud=(t,j)=>'#tree992 .bud992[data-tier="'+t+'"][data-side="'+j+'"]';
const card='#tree992 .scene1438',replay='#tree992 .replay1438';
const tab='#tree992 [data-tab=tree]',skills='#tree992 [data-tab=skills]';
const save=p=>p.evaluate(()=>({
 branch:Q78Phong.state,saved:Q98Save.local.getItem(Q78Phong.KEY),money:[LD.coins,LD.crystals],
 team:[Q75.main,...Q75.supports(Q75.main)],slot:Q72Life.read().slot,mode
}));
const expectCue=(p,hero,tier,side,state)=>p.waitForFunction(({card,hero,tier,side,state})=>{
 const c=document.querySelector(card),d=c?.dataset;
 return !!c?.offsetHeight&&+d.hero===hero&&+d.tier===tier&&+d.side===side&&d.state===state;
},{card,hero,tier,side,state});
async function frame(p){
 // Compare two drawings, independently of the player state or CSS effects.
 return p.locator(card+' canvas').evaluate(canvas=>{
  const probe=document.createElement('canvas');probe.width=80;probe.height=40;
  const ctx=probe.getContext('2d');ctx.drawImage(canvas,0,0,80,40);
  const pixels=new Uint32Array(ctx.getImageData(0,0,80,40).data.buffer);
  if(new Set(pixels).size<10)throw Error('Khung xem trước trống');
  return pixels.reduce((acc,c)=>Math.imul(acc,31)+c|0,0);
 });
}
async function layout(p){
 const issues=await p.locator('#tree992').evaluate(tree=>{
  const bad=[],box=tree.getBoundingClientRect(),pad=2;
  for(const el of tree.querySelectorAll('.bud992,.scene1438 canvas,.replay1438,.caption1438,.effect992 p,#treeLearn992')){
   const r=el.getBoundingClientRect(),hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
   const clipped=el.matches('.effect992 p')&&getComputedStyle(el).webkitLineClamp!=='none';
   if(r.width<1||r.height<1||r.left<Math.max(0,box.left)-pad||r.right>Math.min(innerWidth,box.right)+pad||
      r.top<Math.max(0,box.top)-pad||r.bottom>Math.min(innerHeight,box.bottom)+pad||
      (el.matches('button:enabled')&&!el.contains(hit))||clipped)
    bad.push([el.id||el.className||el.tagName,el.textContent.slice(0,16),...[r.x,r.y,r.width,r.height].map(Math.round),hit?.className]);
  }
  if(tree.scrollWidth>tree.clientWidth+1)bad.push('Tràn ngang');
  return bad;
 });
 assert.deepEqual(issues,[],JSON.stringify(p.viewportSize())+' '+JSON.stringify(issues));
}
async function mobile(p){
 await p.locator('#train78btn').tap();
 await p.locator(tab).tap();
 const before=await save(p);
 assert.equal(await p.locator(card).isVisible(),false);
 await p.locator(bud(2,0)).tap();
 await expectCue(p,0,2,0,'playing');
 assert.equal(await p.locator('#tree992 .effect992 h3').textContent(),'Dấu Răng');
 const cue=await p.evaluate(()=>QMoTa1438.get(0,2,0));
 const caption=p.locator(card+' .caption1438');
 assert.equal(await caption.textContent(),cue.trigger);
 assert.equal(await p.locator('#tree992 .effect992 p').textContent(),cue.desc);
 assert.match(await p.locator('#tree992 .needs992').textContent(),/8 tiêu bản/);
 assert.ok(await p.locator('#treeLearn992').isDisabled());
 const first=await frame(p);
 await p.waitForTimeout(420);
 assert.notEqual(await frame(p),first,'Cảnh không chuyển động');
 await shot(p,'dau-rang');
 await expectCue(p,0,2,0,'done');
 assert.equal(await caption.textContent(),cue.result);
 await shot(p,'dau-rang-danh-trung');
 await p.locator(replay).tap();
 await expectCue(p,0,2,0,'playing');
 await p.locator(bud(2,1)).tap();
 await expectCue(p,0,2,1,'playing');
 await p.locator(skills).tap();
 await p.locator(card).waitFor({state:'hidden'});
 await p.waitForFunction(sel=>document.querySelector(sel)?.dataset.state!=='playing',card);
 await p.locator(tab).tap();
 await p.locator(bud(0,0)).tap();
 await expectCue(p,0,0,0,'playing');
 assert.ok(await p.locator('#treeLearn992').isDisabled(),'0 tiêu bản');
 await p.locator('#treeRoot992').tap();
 await p.locator(card).waitFor({state:'hidden'});
 await p.emulateMedia({reducedMotion:'reduce'});
 await p.locator(bud(2,0)).tap();
 await expectCue(p,0,2,0,'still');
 await p.waitForTimeout(350);
 const still=await frame(p);
 await p.waitForTimeout(400);
 assert.equal(await frame(p),still,'Chưa tắt chuyển động');
 await p.locator(replay).tap();
 await expectCue(p,0,2,0,'still');
 assert.equal(await caption.textContent(),cue.trigger);
 assert.notEqual(await frame(p),still,'Thiếu khung trước khi kích hoạt');
 await p.locator(replay).tap();
 assert.equal(await caption.textContent(),cue.result);
 for(const [width,height] of [[390,635],[390,844],[320,568],[568,320],[667,375],[844,390]]){
  await p.setViewportSize({width,height});await p.waitForTimeout(240);
  await shot(p,width+'x'+height);await layout(p);
 }
 assert.deepEqual(await save(p),before,'Xem nhánh làm thay đổi hồ sơ');
 await p.setViewportSize({width:390,height:635});
 await p.emulateMedia({reducedMotion:'no-preference'});
 await p.evaluate(()=>{LD.crystals=24;ldSave();QTree992.refresh()});
 const paid=()=>p.evaluate(()=>[LD.crystals,Q78Phong.level(0),Q78Phong.choice(0,0)]);
 assert.ok(await p.locator('#treeLearn992').isDisabled(),'Đủ tiêu bản vẫn cần học tầng 1 trước');
 await p.locator(bud(0,0)).tap();
 await expectCue(p,0,0,0,'playing');
 assert.deepEqual(await paid(),[24,0,-1]);
 await p.locator('#treeLearn992').tap();
 assert.deepEqual(await paid(),[20,1,0]);
 await p.locator(bud(0,1)).tap();
 assert.deepEqual(await paid(),[20,1,0]);
 await p.locator('#treeLearn992').tap();
 assert.deepEqual(await paid(),[20,1,1]);
 await p.locator('#treeExit992').tap();
 await p.locator('#train78btn').tap();
 await p.locator(tab).tap();
 assert.deepEqual(await paid(),[20,1,1]);
 assert.equal(await p.locator(bud(0,1)).getAttribute('aria-pressed'),'true');
 assert.equal(await p.locator(card).isVisible(),false);
 await p.locator('#treeExit992').tap();
 console.log(entry,'Dấu Răng · phát lại · giảm chuyển động · 6 kích thước · học và đổi miễn phí');
}
async function desktop(p){
 await p.evaluate(()=>Q16Forge.open(0));
 await p.locator('#forge16 [data-path=tree]').click();
 await p.locator('#treeRoot992').focus();
 await p.keyboard.press('ArrowDown');await p.keyboard.press('ArrowRight');
 await expectCue(p,0,0,1,'playing');
 await expectCue(p,0,0,1,'done');
 await p.locator(replay).focus();
 await p.keyboard.press('Enter');
 await expectCue(p,0,0,1,'playing');
 await layout(p);await shot(p,'desktop');
 await p.keyboard.press('Escape');
 await p.locator('#forge16[open]').waitFor();
 await p.waitForFunction(sel=>document.querySelector(sel)?.dataset.state!=='playing',card);
 await p.evaluate(()=>{
  document.getElementById('forge16').close();
  LD.roster75.joined=chars.map((_,i)=>i);
 });
 await p.emulateMedia({reducedMotion:'reduce'});
 const before=await save(p);
 const count=await p.evaluate(async card=>{
  const tree=document.getElementById('tree992'),tick=()=>new Promise(r=>requestAnimationFrame(r));
  let n=0;
  for(let i=0;i<10;i++){
   Q78Phong.select(i);
   if(!Q78Phong.train())throw Error('Không mở được nhánh nhân vật '+i);
   await tick();tree.querySelector('[data-tab=tree]').click();
   for(const b of tree.querySelectorAll('.bud992')){
    b.click();await tick();
    const t=+b.dataset.tier,j=+b.dataset.side,branch=QBranch992.trees[i][t][j],cue=QMoTa1438.get(i,t,j);
    const scene=document.querySelector(card),d=scene.dataset;
    if(!scene.offsetHeight||+d.hero!==i||+d.tier!==t||+d.side!==j||d.state!=='still'||
       tree.querySelector('.effect992 h3').textContent!==branch.name||!cue?.trigger||!cue.result||cue.name!==branch.name||
       scene.querySelector('.caption1438').textContent!==cue.result||
       !scene.querySelector('canvas').getAttribute('aria-label')?.includes(cue.trigger))
      throw Error([i,t,j,branch.name,JSON.stringify(d)].join(' · '));
    n++;
   }
   tree.close();await tick();
  }
  return n;
 },card);
 assert.equal(count,100);
 assert.deepEqual(await save(p),before,'Duyệt 10 nhân vật làm thay đổi hồ sơ');
 console.log(entry,'Xưởng Sắt · bàn phím · 100/100 nhánh trên 10 nhân vật · giữ nguyên hồ sơ');
}
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 let browser;
 try{
  if(dir)fs.mkdirSync(dir,{recursive:true});
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
  for(const touch of [true,false]){
   const p=await browser.newPage({viewport:touch?{width:390,height:635}:{width:1280,height:720},hasTouch:touch,isMobile:touch,reducedMotion:'no-preference'});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.goto('http://127.0.0.1:'+srv.address().port+'/'+entry+'?khach=1&fresh=1',{waitUntil:'domcontentloaded',timeout:90000});
   await p.waitForFunction(()=>window.Q75&&window.Q77Acc?.account&&window.Q16Forge&&window.QTree992&&window.Q30Coach);
   await p.evaluate(async()=>{
    QCompass991.skip();Q14Story.skipIntro();
    for(const d of document.querySelectorAll('dialog[open]'))d.close();
    menu();Q30Coach.pages.forEach(k=>Q30Coach.seen[k]=1);
    LD.crystals=0;ldSave();ldHQ();await document.fonts.ready;
   });
   p.setDefaultTimeout(12000);
   try{await (touch?mobile:desktop)(p);assert.deepEqual(errors,[])}
   catch(e){await shot(p,'fail');if(errors.length)console.error(errors);throw e}
   finally{await p.close()}
  }
 }finally{await browser?.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
