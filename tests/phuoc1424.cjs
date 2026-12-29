'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),out=process.env.PREVIEW_DIR||'/tmp/q444-phuoc1424';
const type={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.wav':'audio/wav','.json':'application/json'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';const f=path.resolve(root,'.'+p);if(!f.startsWith(root+path.sep)){r.writeHead(404);return r.end()}fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':type[path.extname(f)]||'application/octet-stream'});r.end(e?'':b)})});
const clear=()=>{enemies.forEach(e=>{e.dead=true;e.hp=0});Q4.spawns.length=0;Q4.waves.length=0;if(boss){boss.dead=true;boss.hp=0}elapsed=Math.max(elapsed,(QTuyet999.race?.start||0)+1.1)};
const freeze=()=>({elapsed,areaTime,gameTime,hp:party[active].hp,energy:party[active].energy,x:player.x,y:player.y,slot:Q72Life.read().slot,cool:Q444Next.state.cool.slice()});
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+srv.address().port+'/11/?khach=1',b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
try{for(const [w,h] of [[390,844],[844,390]]){
 const c=await b.newContext({viewport:{width:w,height:h},isMobile:true,hasTouch:true,reducedMotion:'reduce'}),p=await c.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
 try{await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000});await p.waitForFunction(()=>window.QTuyet999&&window.Q30Coach&&window.Q27Skip,null,{timeout:60000});await p.locator('#skip27').click({timeout:45000});await p.waitForFunction(()=>mode==='play'&&ldAccepted,null,{timeout:45000});
 // First entry cutscenes may enter room 0 before play; rebuild this room in the isolated fixture to arm the ordinary race.
 await p.evaluate(()=>{if(!QTuyet999.race)q4Enter(Q4.idx)});
 let r=await p.evaluate(()=>({stages:Q4.plan.length,idx:Q4.idx,race:QTuyet999.race}));console.log('race fixture',w,r);
 assert(r.stages>1&&r.race,'ordinary multi-stage hunt');
 await p.evaluate(clear);await p.waitForSelector('#phuoc999[open]',{timeout:30000});
 assert.equal(await p.evaluate(()=>mode),'blessChoice');
 const start=await p.evaluate(freeze);await p.waitForTimeout(1200);assert.deepEqual(await p.evaluate(freeze),start,'simulation must be frozen while selecting');
 await p.keyboard.press('Escape');assert.equal(await p.locator('#phuoc999[open]').count(),1,'Escape must not skip the decision');
 fs.mkdirSync(out,{recursive:true});await p.screenshot({path:path.join(out,w+'-pause.png')});
 const pick=p.locator('#phuoc999 button[data-b]').first();const id=await pick.getAttribute('data-b');await pick.click({timeout:45000});await p.waitForFunction(()=>mode==='play'&&!QTuyet999.offer,null,{timeout:10000});assert.equal(await p.evaluate(id=>QTuyet999.blessings.includes(id),id),true);
 await p.waitForTimeout(500);assert((await p.evaluate(freeze)).elapsed>start.elapsed,'simulation resumes');
 // Advance fixture to final stage, clear its enemies: no unhelpful choice.
 console.log('selection resumed',w,id);await p.evaluate(()=>{q4Enter(Q4.plan.length-1)});
 await p.evaluate(clear);await p.waitForTimeout(1000);assert.equal(await p.locator('#phuoc999').count(),0,'final stage must not offer blessing');
 await p.evaluate(()=>ldComplete(false));await p.waitForTimeout(300);assert.equal(await p.locator('#phuoc999').count(),0);assert.equal(await p.evaluate(()=>QTuyet999.offer),null);assert.deepEqual(errs,[]);
 console.log(w+'x'+h+' pause, one selection, resume, no last-stage offer, no stale end modal ✓');
 }catch(e){console.error(errs,await p.evaluate(()=>({mode,stage:Q4.idx,plan:Q4.plan?.length,race:QTuyet999.race,dialogs:[...document.querySelectorAll('dialog[open]')].map(x=>x.id)})));throw e}finally{await c.close()}
}}finally{await b.close();srv.close()}})().catch(e=>{console.error(e);process.exit(1)})
