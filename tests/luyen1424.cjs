// Isolated guest: real upgrade controls, then a learned branch activates in combat.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),out=process.env.PREVIEW_DIR||'/tmp/q444-luyen1424';
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.woff2':'font/woff2','.ttf':'font/ttf','.mp3':'audio/mpeg','.wav':'audio/wav','.svg':'image/svg+xml','.json':'application/json'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(new URL(q.url,'http://localhost').pathname);if(p.endsWith('/'))p+='index.html';const f=path.resolve(root,'.'+p);if(!f.startsWith(root+path.sep)){r.writeHead(404);r.end();return}fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(e?'':b)})});
async function snap(p,stage){fs.mkdirSync(out,{recursive:true});await p.screenshot({path:path.join(out,p.viewportSize().width+'-'+stage+'.png'),timeout:45000})}
const click=(p,s)=>p.locator(s).first().click({timeout:45000});
const stage=(p,s)=>p.waitForSelector(s,{state:'visible',timeout:45000});
const state=()=>({coins:LD.coins,crystals:LD.crystals,stat:LD.upgrades[0],tree:Q78Phong.level(0),choice:[0,1,2].map(t=>Q78Phong.choice(0,t)),skill:Q999.level(0,0)});
async function launch(p){
 await stage(p,'#life72[open] .mission72');await click(p,'#life72 .mission72');await stage(p,'#eye104[open][data-phase=ready] #go104');await click(p,'#go104');await stage(p,'#sau106 .skip106');await click(p,'#sau106 .skip106');await stage(p,'#dialog .mission60[data-kind87=hunt]');await click(p,'#dialog .mission60[data-kind87=hunt]');await stage(p,'#doi75[open] #doi75Confirm');await click(p,'#doi75Confirm');await p.waitForFunction(()=>mode==='entry69'||mode==='play',null,{timeout:45000});if(await p.evaluate(()=>mode==='entry69'))await p.keyboard.press('Enter');await p.waitForFunction(()=>mode==='play'&&ldAccepted,null,{timeout:45000})
}
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+srv.address().port+'/11/?khach=1',b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
try{const c=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'no-preference'}),p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message));
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:60000});await p.waitForFunction(()=>window.Q75&&window.Q72Life&&window.Q30Coach&&window.Q16Forge&&window.QBranch992,null,{timeout:60000});
 // Only wallet seeded; a real browser-local test save, no live player data.
 await p.evaluate(()=>{Q14Story.skipIntro();LD.coins=50000;LD.crystals=99;ldSave()});
 await click(p,'#start');await stage(p,'#life72[open] .home86:not(.landing93)');
 await click(p,'#life72 [data-life=forge]');await p.waitForTimeout(800);
 console.log('forge route',await p.evaluate(()=>({mode,open:[...document.querySelectorAll('dialog[open]')].map(d=>d.id),train:!!document.getElementById('train78btn'),heading:document.body.innerText.slice(0,350)})));
 await snap(p,'forge-route');await stage(p,'#zoom16[open] .enter16');await click(p,'#zoom16 .enter16');await stage(p,'#forge16[open]');
 assert.equal(await p.locator('#chi30:not([hidden])').count(),0);
 await snap(p,'forge');let before=await p.evaluate(state);
 await click(p,'#strike16');assert.deepEqual(await p.evaluate(state),before);
 await click(p,'#strike16');let after=await p.evaluate(state);assert.equal(after.stat,before.stat+1);assert(after.coins<before.coins&&after.crystals<before.crystals);
 await click(p,'#forge16 [data-path=skills]');await stage(p,'#tree992[open] .k9card');
 assert.equal(await p.locator('.k9more1424[open]').count(),0);
 await snap(p,'upgrade-skills');await click(p,'.k9more1424 summary');assert.equal(await p.locator('.k9more1424[open]').count(),1);
 await click(p,'[data-k9=up0]');assert.equal(await p.evaluate(()=>Q999.level(0,0)),before.skill+1);
 await click(p,'#tree992 [data-tab=tree]');await stage(p,'#tree992 .bud992[data-tier="0"]');
 before=await p.evaluate(state);
 for(const [t,s,cost] of [[0,0,4],[1,1,6],[2,1,8]]){const old=await p.evaluate(state);await click(p,'.bud992[data-tier="'+t+'"][data-side="'+s+'"]');assert.deepEqual(await p.evaluate(state),old);await click(p,'#treeLearn992');const n=await p.evaluate(state);assert.equal(n.tree,t+1);assert.equal(n.choice[t],s);assert.equal(n.crystals,old.crystals-cost)}
 await snap(p,'learned-tree');const paid=await p.evaluate(state);await click(p,'.bud992[data-tier="0"][data-side="1"]');await click(p,'#treeLearn992');assert.equal((await p.evaluate(state)).crystals,paid.crystals);assert.equal(await p.evaluate(()=>Q78Phong.choice(0,0)),1);
 // Verify a locked branch cannot spend.
 const pre=await p.evaluate(state);await click(p,'.bud992[data-tier="4"][data-side="1"]');assert(await p.locator('#treeLearn992').isDisabled());assert.deepEqual(await p.evaluate(state),pre);
 await click(p,'#treeExit992');await stage(p,'#forge16[open]');await click(p,'#back16');await launch(p);
 // Actual U button on successful cast, no synthetic call to the cut helper.
 const ready=await p.evaluate(()=>{
  party[active].energy=100;Q444Next.state.cool[0]=0;Q444Next.state.rush=null;player.dash=0;player.inv=1;over=0;
  const e=enemies.find(e=>!e.dead)||q4Enemy('crawler',player.x+12,player.y,0);if(!enemies.includes(e))enemies.push(e);Object.assign(e,{x:player.x+12,y:player.y,hide:false,lwSpawn:false,z:0,stun:5});if(e.c80)e.c80.buried=false;
  updateHUD();Q59Verbs.refresh();window.__cut1424=[];
  new MutationObserver(list=>{for(const mutation of list)for(const e of mutation.addedNodes){if(e.id==='branchCut1424')window.__cut1424.push({name:e.textContent,branch:e.dataset.branch,pointer:getComputedStyle(e).pointerEvents,portrait:e.querySelector('img')?.getAttribute('src')})}}).observe(document.getElementById('viewport'),{childList:true});
  return {active,learned:Q78Phong.choice(0,2),targets:targets(player,420).length,reduce:Q4J.state.reduce,ready:Q444Next.state.cool[0],button:document.getElementById('q4skill0').disabled}
 });
 console.log('cast fixture',ready);assert.equal(ready.learned,1);assert(ready.targets>0&&!ready.button);
 await p.locator('#q4skill0').tap({timeout:45000});await p.waitForFunction(()=>window.__cut1424.length>0,null,{timeout:10000});
 const cut=await p.evaluate(()=>window.__cut1424[0]);
 assert.match(cut.name,/Chớp Nhoáng/);assert.equal(cut.branch,'0:2:1');assert.equal(cut.pointer,'none');assert.match(cut.portrait||'',/duy\.webp/);if(await p.locator('#branchCut1424').isVisible())await snap(p,'cut');
 await p.waitForSelector('#branchCut1424',{state:'detached',timeout:2000});assert.equal(await p.evaluate(()=>mode),'play');
 // No redundant cut for rejected action; reduced-motion prevents visual even when learned.
 await p.evaluate(()=>{Q444Next.state.cool[0]=0;party[active].energy=0;});await p.locator('#q4skill0').dispatchEvent('click');await p.waitForTimeout(500);assert.equal(await p.locator('#branchCut1424').count(),0);
 await p.emulateMedia({reducedMotion:'reduce'});assert.equal(await p.evaluate(()=>QBranch992.cut(0,2,1)),false);
 assert.deepEqual(err,[]);console.log('PASS forge confirm, upgrade U, 3 paid branch tiers, free swap, locked tier, real cut-in, input-through, reduced motion');
 await c.close();
 }finally{await b.close();srv.close()}})().catch(e=>{console.error(e);process.exit(1)});
