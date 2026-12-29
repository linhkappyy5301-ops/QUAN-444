// Exercise both new jobs through the real calendar, including keyboard, touch, awards and a reload.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),out=process.env.PREVIEW_DIR||'/tmp/q444-viec143';
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.woff2':'font/woff2','.ttf':'font/ttf','.mp3':'audio/mpeg','.wav':'audio/wav','.svg':'image/svg+xml','.json':'application/json'};
const srv=http.createServer((q,r)=>{
 const f=path.resolve(root,'.'+decodeURIComponent(new URL(q.url,'http://localhost').pathname));
 if(!f.startsWith(root+path.sep)){r.writeHead(404);r.end();return}
 fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(e?'':b)});
});
const state=()=>{const s=Q72Life.read();return {slot:s.slot,coins:LD.coins,gems:LD.crystals,favors:s.favors,last:s.journal.at(-1)?.reward||'',rice:s.rice85,clues:s.clues}};
async function shot(p,name){fs.mkdirSync(out,{recursive:true});await p.screenshot({path:path.join(out,p.viewportSize().width+'-'+name+'.png'),timeout:40000})}
async function ready(p,url){
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
 await p.waitForFunction(()=>globalThis.QViec143&&globalThis.Q72Life&&globalThis.Q30Coach&&globalThis.QPho143,null,{timeout:30000});
 await p.waitForTimeout(500);
}
async function island(p){
 await p.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close());Q72Life.open(true)});
 await p.waitForSelector('#life72[open] .home86');
 await p.evaluate(()=>document.querySelectorAll('dialog[open]:not(#life72)').forEach(d=>d.close()));
}
async function paid(p,job){
 const prev=await p.evaluate(state),target=p.locator('#life72 [data-work=finish]');
 await target.waitFor({state:'visible',timeout:4000});
 const reward=await p.locator('#life72 .prize79 b').innerText(),grade=await p.locator('#life72 .viec143').getAttribute('data-grade30');
 await target.evaluate(b=>{b.click();b.click()});
 const next=await p.evaluate(state);
 assert.equal(next.slot,prev.slot+1);assert.equal(next.favors,prev.favors+1);assert.equal(next.clues,prev.clues+1);
 assert.equal(next.rice,prev.rice+(job==='food'?1:0));assert.equal(next.gems-prev.gems,job==='photo'?2:0);
 assert.equal(reward,await p.evaluate(([coins,gems])=>'+'+QTien999.balance(coins)+(gems?' · '+gems+' tiêu bản':''),[next.coins-prev.coins,next.gems-prev.gems]));
 assert(await p.locator('#life72 .earned143').isVisible());assert(await p.locator('#life72 .l72panel .l72primary[data-life=home]').isVisible());
 console.log(job,grade,reward,'one reward, one calendar slot');
 return next;
}
(async()=>{
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 const url='http://127.0.0.1:'+srv.address().port+'/11/'+(process.env.SOURCE_143?'goc':'index')+'.html?khach=1';
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
 try{
  const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'}),p=await c.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('response',r=>{if(r.status()>=400&&/\.(webp|png|svg|woff2|js|css)(\?|$)/.test(r.url()))errors.push(r.url())});
  const tap=async s=>p.locator(s).first().tap({timeout:13000});
  try{
   await ready(p,url);
   // Schedule the optional story interruption after the two test jobs, in the disposable profile only.
   await p.evaluate(()=>{
    Q14Story.skipIntro();Q25Campaign.start();
    const narrative=JSON.parse(Q98Save.local.getItem('qt444-mvs25'));narrative.next=5;
    Q98Save.local.setItem('qt444-mvs25',JSON.stringify(narrative));
    Q98Save.local.setItem('q444-chi-duong-v1',JSON.stringify({off:1,seen:{}}));
   });
   await ready(p,url);
   await island(p);
   const start=await p.evaluate(state);
   assert(await p.evaluate(()=>QViec143.open('photo')));
   assert(await p.evaluate(()=>QViec143.preview('photo')===document.querySelector('#life72 .prize79 b').textContent));
   await tap('#life72 .viec143 .home143');
   assert.deepEqual(await p.evaluate(state),start,'exit without an award');
   await p.evaluate(()=>document.querySelector('#life72 [data-life=jobs23],#life72 [data-life=crew]').click());
   await shot(p,'jobs');await tap('#life72 [data-life=viec-0]');
   await shot(p,'photo');
   for(let n=0;n<3;n++){
    await tap('#life72 [data-work=aim]');await tap('#life72 [data-work=snap]');
   }
   assert.equal(await p.locator('#life72 .print143').count(),3);
   await paid(p,'photo');await shot(p,'photo-paid');
   await tap('#life72 .l72panel .l72primary[data-life=home]');
   assert(await p.evaluate(()=>QViec143.open('food')));
   await p.setViewportSize({width:844,height:390});await shot(p,'food');
   for(let i=0;i<32&&!await p.locator('#life72 [data-work=finish]').count();i++){
    if(await p.locator('#life72 [data-work=deliver]:enabled').count())await tap('#life72 [data-work=deliver]');
    else await tap('#life72 .road79 .hint143');
   }
   const receipt=await paid(p,'food');await shot(p,'food-paid');
   await tap('#life72 [data-life=build143-food]');await p.waitForSelector('#pho143[open]',{timeout:3000});
   assert.match(await p.locator('#phoBuild143').innerText(),/Miễn phí/i);
   await ready(p,url);assert.deepEqual(await p.evaluate(state),receipt,'saved after both jobs');
   await p.setViewportSize({width:1280,height:720});await island(p);
   assert(await p.evaluate(()=>QViec143.open('photo')));
   for(const arrows of [-5,5,-3]){
    for(let j=0;j<Math.abs(arrows);j++)await p.keyboard.press(arrows<0?'ArrowLeft':'ArrowRight');
    await p.keyboard.press('Enter');
   }
   await shot(p,'keyboard');assert(await p.locator('#life72 [data-work=finish]').isVisible());
   assert.deepEqual(await p.evaluate(state),receipt,'no payout before confirmation');
   assert.deepEqual(errors,[]);console.log('viec143 · jobs, touch, build shortcut, cancel, keyboard, reload ✓');
  }catch(e){await shot(p,'failed').catch(()=>{});console.error(errors,await p.evaluate(()=>[mode,[...document.querySelectorAll('dialog[open]')].map(d=>d.id),document.getElementById('life72').innerText.slice(0,520)]));throw e}
  finally{await c.close()}
 }finally{await b.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1;srv.close()});
