// Đổi khu để xem người và chi tiết trên hồ sơ khách tạm.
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
async function start(fn){
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 try{
  const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true}),errors=[];
  p.on('pageerror',e=>{errors.push(e.message);console.log(e.stack.slice(0,350))});p.on('console',e=>{if(e.type()==='warning'&&e.text().includes('Q30Coach'))console.log(e.text().slice(0,120))});
  await p.goto('http://127.0.0.1:'+srv.address().port+'/11/'+entry+'?khach=1&fresh=1',{timeout:105000,waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>window.Q14Story&&window.Q30Coach&&window.Q75&&window.Q77Acc?.account&&window.Q16Forge&&window.QUI143,null,{timeout:60000});
  await p.evaluate(()=>{QCompass991.skip();Q14Story.skipIntro();window.clearAll=()=>{for(const d of document.querySelectorAll('dialog[open]'))d.close();menu()};clearAll()});
  await p.evaluate(()=>document.fonts.ready);await fn(p);assert.deepEqual(errors,[]);
 }finally{await b.close();srv.close()}
}
const entry=process.argv.includes('--source')?'goc.html':'index.html';
const names=['QUÁI! lêDUY','Khứa Dũng','Phương Linh','Thiện Tori','Lâm Di Khang','Dacol','Bé Hồng','BRINGHEAVENTOYOU','An & U Nhi','Giấc Mơ Có Thật'];
const headings={forge:'.tag16 h3',skills:'.caption82 h3',prizes:'.caption82 small'};
start(async p=>{
 p.setDefaultTimeout(30000);
 const save=()=>p.evaluate(()=>({
  game:Q98Save.local.getItem('qt444-living-v1'),book:Q98Save.local.getItem('q444-bo-chieu-v1'),
  team:[Q75.main,...Q75.supports(Q75.main)],money:[LD.coins,LD.crystals],slot:Q72Life.read().slot
 }));
 const regions=await p.evaluate(()=>Q75.regions);
 for(const kind of Object.keys(headings)){
  await p.evaluate(k=>{
   clearAll();
   if(k==='forge'){ldHQ();Q16Forge.open(0,'stats')}
   else Q82.open(k,0);
  },kind);
  const nav=p.locator('dialog[open] .ds1436'),toggle=nav.locator('.chon1436');
  const picker=p.locator('#khu1436[open]'),rows=picker.locator('[data-khu1436]');
  await toggle.waitFor({state:'visible'});
  assert.equal(await nav.locator('select').count(),0);
  const before=await save();
  // Only the first six characters have rewards in the wardrobe.
  const areas=regions.map(a=>({...a,heroes:a.heroes.filter(i=>kind!=='prizes'||i<6)})).filter(a=>a.heroes.length);
  async function openPicker(){
   await toggle.tap();
   await picker.waitFor({state:'visible'});
   assert.deepEqual(await rows.locator('b').allTextContents(),areas.map(a=>a.name),kind);
   assert.equal(await picker.locator('[aria-pressed=true] b').textContent(),await toggle.locator('span').first().textContent());
   assert(await picker.locator('[aria-pressed=true]').evaluate(b=>b===document.activeElement));
   const fit=await rows.evaluateAll(els=>els.every(el=>{
    const r=el.getBoundingClientRect();
    return r.width>=100&&r.height>=44&&r.left>=0&&r.top>=0&&r.bottom<=innerHeight+1&&r.right<=innerWidth+1&&
      el.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))&&el.scrollWidth<=el.clientWidth+1;
   }));
   assert(fit,kind+' '+JSON.stringify(p.viewportSize())+' · không đủ chỗ chọn khu');
  }
  async function go(k){
   await openPicker();
   await rows.nth(k).tap();
   await picker.waitFor({state:'detached'});
   assert(await toggle.evaluate(b=>b===document.activeElement));
  }
  async function check(k,id){
   const tag=kind+' · '+p.viewportSize().width+' · '+areas[k].name;
   const info=await nav.evaluate((r,heading)=>{
    const dlg=r.closest('dialog'),bar=r.querySelector('.vung1436');
    const faces=[...r.querySelectorAll('.nguoi1436')].filter(b=>b.offsetWidth&&b.offsetHeight);
    const boxes=[bar,...faces].map(b=>b.getBoundingClientRect()).sort((a,b)=>a.left-b.left);
    const frame=dlg.getBoundingClientRect();
    return {
     zone:bar.querySelector('.chon1436 span').textContent,
     ids:faces.sort((a,b)=>a.offsetLeft-b.offsetLeft).map(b=>+b.dataset.nv1436),
     selected:faces.filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>+b.dataset.nv1436),
     label:dlg.querySelector(heading)?.textContent,
     fit:boxes.every((b,i)=>b.width>=32&&b.height>0&&b.left>=Math.max(0,frame.left)-1&&b.right<=Math.min(innerWidth,frame.right)+1&&
       b.top>=-1&&b.bottom<=innerHeight+1&&(!i||boxes[i-1].right<=b.left+1)),
     overflow:Math.max(dlg.scrollWidth-dlg.clientWidth,r.scrollWidth-r.clientWidth)
    };
   },headings[kind]);
   assert.equal(info.zone,areas[k].name,tag);
   assert.deepEqual(info.ids,areas[k].heroes,tag);
   assert.ok(info.ids.length<=4,tag);
   assert.deepEqual(info.selected,[id],tag);
   assert.equal(info.label?.split(' · ')[0],names[id],tag);
   assert.ok(info.fit&&info.overflow<=1,tag+' '+JSON.stringify(info));
  }
  for(const [width,height] of [[390,844],[320,568],[667,375],[1024,768]]){
   await p.setViewportSize({width,height});await p.waitForTimeout(230);
   await check(0,0);
   await openPicker();
   if(process.env.KHU_DIR)await p.screenshot({path:path.join(process.env.KHU_DIR,kind+'-'+width+'.png')});
   await p.keyboard.press('Escape');
   await check(0,0);
   assert(await toggle.evaluate(b=>b===document.activeElement));
   if(width===390){
    await toggle.focus();await p.keyboard.press('Enter');
    await picker.waitFor({state:'visible'});await p.keyboard.press('ArrowDown');
    await p.keyboard.press('Enter');
    await check(1,areas[1].heroes[0]);
    await p.keyboard.press('PageUp');
    await check(0,0);
   }
   if(process.env.KHU_DIR)await p.screenshot({path:path.join(process.env.KHU_DIR,kind+'-bar-'+width+'.png')});
   await nav.locator('[data-nv1436="1"]').tap();
   await check(0,1);
   if(width===390){
    await go(0);
    await check(0,1);
    await openPicker();await p.touchscreen.tap(4,4);
    await picker.waitFor({state:'detached'});
    await check(0,1);
   }
   for(let k=1;k<areas.length;k++){
    if(k===1&&await nav.getByLabel('Khu sau').isVisible())await nav.getByLabel('Khu sau').tap();
    else await go(k);
    const first=await p.evaluate(ids=>ids.find(i=>Q75.unlocked(i))??ids[0],areas[k].heroes);
    await check(k,first);
    for(const i of areas[k].heroes.filter(i=>i!==first)){
     await nav.locator('[data-nv1436="'+i+'"]').tap();
     await check(k,i);
    }
   }
   await go(0);
   await check(0,0);
  }
  assert.ok(JSON.stringify(before)===JSON.stringify(await save()),kind+' thay đổi hồ sơ khi xem');
  console.log(entry,kind,areas.length+' khu · 4 kích thước · giữ hồ sơ');
 }
}).catch(e=>{console.error(e);process.exit(1)});
