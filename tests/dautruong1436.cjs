// Local guest only. Exercise the physical controls and the separate arena draft.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../11');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.woff2':'font/woff2','.json':'application/json'};
const srv=http.createServer((req,res)=>{
 const f=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
 if(!f.startsWith(root+path.sep)){res.writeHead(404);return res.end()}
 fs.readFile(f,(e,b)=>{res.writeHead(e?404:200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});res.end(e?'':b)});
});
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 let browser;
 try{
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:'+srv.address().port+'/goc.html?khach=1&fresh=1',{waitUntil:'domcontentloaded'});
  p.setDefaultTimeout(35000);
  await p.waitForFunction(()=>window.QArena999&&window.Q30Coach&&window.Q77Acc?.account);
  await p.evaluate(()=>{
   QCompass991.skip();Q14Story.skipIntro();
   for(const d of document.querySelectorAll('dialog[open]'))d.close();
   menu();
  });
  const arena=p.locator('#arena999'),pick=sel=>arena.locator(sel),region=pick('select');
  const team=()=>p.evaluate(()=>QArena999.state.team.slice());
  const snapshot=()=>p.evaluate(()=>JSON.stringify([LD.roster75,QArena999.state.record]));
  await p.locator('#arena999Open').click();
  assert.deepEqual(await team(),[0]);
  assert.equal(await pick('.a9hero:disabled').count(),3);
  await pick('[data-area="-1"]').click();
  assert.equal(await pick('.a9hero:disabled').count(),1);
  assert.deepEqual(await team(),[0]);
  await pick('[data-act="close"]').click();
  const zones=await p.evaluate(()=>{
   LD.roster75.joined.splice(0,LD.roster75.joined.length,0,1,2,3,4,5,6,7,8,9);
   return Q75.regions.map(r=>r.heroes);
  });
  await p.locator('#arena999Open').click();
  await p.evaluate(()=>document.fonts.ready);
  const saved=await snapshot();
  assert.deepEqual(await team(),[0,1,2]);
  for(const [width,height] of [[320,568],[390,844],[568,320],[844,390],[1280,720]]){
   await p.setViewportSize({width,height});await p.waitForTimeout(140);
   const info=await arena.evaluate(async el=>{
    const wrap=el.querySelector('.a9wrap'),rows=[...el.querySelectorAll('button:enabled,select')];
    await Promise.all([...el.querySelectorAll('img')].map(im=>im.decode()));
    const hidden=rows.filter(b=>{
     const r=b.getBoundingClientRect(),hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
     return !r.width||!r.height||!b.contains(hit);
    });
    return [Math.max(0,wrap.scrollHeight-wrap.clientHeight-1),Math.max(0,wrap.scrollWidth-wrap.clientWidth-1),hidden.map(b=>b.outerHTML.slice(0,110))];
   });
   assert.deepEqual(info,[0,0,[]],width+'×'+height+' keeps every pick and the match button visible');
  }
  const all=[];
  for(let i=0;i<zones.length;i++){
   assert.equal(await region.inputValue(),String(i));
   const heroes=await pick('.a9hero').evaluateAll(nodes=>nodes.map(n=>+n.dataset.hero));
   assert.deepEqual(heroes,zones[i]);assert(heroes.length>0&&heroes.length<=4);all.push(...heroes);
   await pick('[data-area="1"]').click();
  }
  assert.deepEqual(all.sort((a,b)=>a-b),[0,1,2,3,4,5,6,7,8,9]);
  assert.equal(await region.inputValue(),'0');await p.keyboard.press('PageUp');
  assert.equal(await region.inputValue(),String(zones.length-1));await p.keyboard.press('PageDown');
  assert.equal(await region.inputValue(),'0');
  await region.selectOption(String(zones.findIndex(z=>z.includes(5))));
  await pick('[data-seat="1"]').click();await pick('[data-hero="5"]').click();
  assert.deepEqual(await team(),[0,5,2]);
  await pick('[data-hero="5"]').click();
  assert.deepEqual(await team(),[0,2,5]); // swap two seats, no duplicates
  await pick('[data-act="find"]').click();
  const draw=()=>p.evaluate(()=>JSON.stringify(QArena999.state.drawn)),first=await draw();
  await pick('.a9ghost[data-act="pick"]').click();
  assert.equal(await region.inputValue(),String(zones.findIndex(z=>z.includes(5))));
  await pick('[data-act="find"]').click();
  assert.equal(await draw(),first);assert.equal(await snapshot(),saved);
  assert.deepEqual(errors,[]);
  console.log('✓ Đấu trường · 10 người theo khu, khóa, đổi vị trí, giữ đối thủ và đội chính');
 }finally{await browser?.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
