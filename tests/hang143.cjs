// 14.3. A disposable browser profile, real board, team growth, receipts and save reload.
// The cohort below is a design estimate, NOT measured player telemetry.
'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../11');
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.mp3':'audio/mpeg','.svg':'image/svg+xml','.json':'application/json'};
const srv=http.createServer((q,r)=>{
 const file=path.resolve(root,'.'+new URL(q.url,'http://localhost').pathname);
 if(!file.startsWith(root+path.sep)){r.writeHead(404);return r.end()}
 fs.readFile(file,(err,data)=>{r.writeHead(err?404:200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});r.end(err?'':data)});
});
function sample(){
 const check=(ok,msg)=>{if(!ok)throw Error(msg)};
 QCompass991.skip();Q14Story.skipIntro();
 for(const d of document.querySelectorAll('dialog[open]'))d.close();
 menu();
 const original=Math.random,old={xp:LD.xp,completed:LD.completed};
 let seed=444;
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const out=[];
 try{
  LD.completed=10;
  for(let r=0;r<=6;r++){
   LD.xp=LD_THRESH[r];
   const {rank,pct,next}=QHang143.progress();
   check(rank===LD_RANKS[r]&&pct===(r===6?100:0)&&next===(LD_RANKS[r+1]||null),'rank boundary '+r);
   check(Q4H.cap(r)===r,'clearance '+r);
   const row=[[],[],[],[]];out.push(row);
   const card=c=>({xp:c.xp,kill:c.optK?c.bonus:0,scan:c.optS?c.bonus:0,rooms:q4StageCount(c)});
   const checkRanks=()=>check(ldOffers.every(c=>c.ri<=r&&LD_RANKS[c.ri]===c.rank),'rank skip at '+r);
   ldBoard(true,'S');checkRanks();
   for(let i=0;i<7;i++)check(document.getElementById('hdRank'+i).disabled===(i>r),'filter '+r+' → '+i);
   if(r<6){
    ldBrief(ldMake('S'));check(!ldAccepted&&mode==='board','over-level brief');checkRanks();
   }
   for(let n=0;n<4;n++){
    ldBoard(true,rank);checkRanks();
    for(let risk=0;risk<3;risk++){
     if(risk)document.getElementById('harder68').click();
     checkRanks();const copy=ldOffers;
     check(copy.every(c=>c.ri===r&&c.risk68===risk),'wrong risk band '+r+'/'+risk);
     for(const c of copy){
      const p=QHang143.preview(c);
      check(p.samples===c.c+c.s+ldBossPay23(c)&&p.xp===c.xp&&p.coins===c.coins,'preview');
      row[risk].push(card(c));
     }
     if(risk===2){
      document.getElementById('draw87').click();checkRanks();
      check(ldOffers.every(c=>c.risk68===2),'retained risk');
     }
    }
   }
   for(let j=0;j<40;j++){
    Q30Next.deal();
    check(Q30Next.hand.every(c=>c.ri<=r),'quick rematch skipped rank');
    if(Q30Next.hand.length)row[3].push(card(Q30Next.hand[0]));
   }
  }
 }finally{Object.assign(LD,old);Math.random=original;menu()}
 return {pools:out,thresholds:LD_THRESH};
}
function estimate({pools,thresholds},expert=false){
 let seed=444;
 const roll=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const runs=2000,a=[],s=[],wa=[],ws=[];
 for(let j=0;j<runs;j++){
  let xp=0,secs=0,wins=0;
  while(xp<thresholds[6]){
   const r=thresholds.findLastIndex(x=>xp>=x);
   // 50% quick rematch. The rest use rank filters and normal / risky / extreme contracts.
   const x=roll(),risk=expert?2:x<.5?3:x<.85?0:x<.96?1:2;
   const options=pools[r][risk],c=options[Math.floor(roll()*options.length)];
   const won=roll()<(expert?.97:.93-r*.032);
   // Per room 24–39 seconds across F–A plus 18 seconds between hunts for
   // drafting, routes and upgrades. Losses typically end before the last room.
   secs+=(18+c.rooms*(24+3*r)*(.8+.4*roll())*(won?1:.65))*(expert?.58:1);
   if(!won)continue;
   xp+=c.xp+c.kill+(roll()<(expert?.90:.45)?c.scan:0);
   wins++;
   if(xp>=thresholds[5]&&a.length===j){a.push(secs/60);wa.push(wins)}
  }
  s.push(secs/60);ws.push(wins);
 }
 const med=values=>Math.round(values.sort((a,b)=>a-b)[runs/2]);
 const result={runs,expert,A_minutes:med(a),S_minutes:med(s),A_wins:med(wa),S_wins:med(ws)};
 console.log('Model',result);
 return result;
}
function checks(){
 const check=(ok,msg)=>{if(!ok)throw Error(msg)};
 menu();for(const d of document.querySelectorAll('dialog[open]'))d.close();
 const c={...ldMake('F'),mod:'thuong',evt:'none',risk68:0,boss:false};
 ldContract=c;ldAccepted=true;ldRewarded=false;chosen=0;mode='play';reset(0);mode='play';
 const original=globalThis.QPho143;
 try{
  for(const [hp,atk] of [[0,0],[.04,.03]]){
   globalThis.QPho143={bonus:()=>({hp,atk})};
   Q999.grow();Q999.grow();
   check(party.length===10,'all heroes');
   for(const [i,h] of party.entries()){
    check(h.maxhp===Math.round(chars[i].hp*.94*(1+hp))&&h.maxhp===Q999.hpAt(i)&&h.hp===h.maxhp,'HP '+i);
    check(h.atk===Math.round(chars[i].atk*.92*(1+atk))&&h.atk===Q999.atkAt(i)&&h.breakRate143===.92*(1+atk),'ATK '+i);
   }
   for(const flag of ['practice','arena999']){
    c[flag]=true;Q999.grow();
    check(party.every((h,i)=>h.maxhp===chars[i].hp&&h.atk===chars[i].atk&&h.breakRate143===1),flag);
    c[flag]=false;
   }
  }
 }finally{globalThis.QPho143=original}
 Q999.grow();
 // Only the fight state is staged. The original settlement and save path run twice.
 q4Enter(Q4.plan.length-1);Q4.spawns=[];Q4.waves=[];enemies=[];boss=null;ldRival=null;
 found=c.c;kills=c.k;archive=Array.from({length:c.s},()=>({name:'HOA HUYẾT'}));
 check(ldReady(),'final gate not ready');
 const before=LD.xp,completed=LD.completed;
 const dailyXP=()=>Q77Acc.daily?.orders.filter(o=>o.done).length*Q77Acc.ORDER_PAY.xp||0;
 const prior=dailyXP();
 ldComplete(true);
 const earned=LD.xp-before;
 check(earned===c.xp+dailyXP()-prior,'receipt mismatch '+JSON.stringify({earned,xp:c.xp,daily:dailyXP()-prior,completed:LD.completed}));
 ldComplete(true);
 check(LD.completed===completed+1&&LD.xp===before+earned,'receipt issued twice');
 return {xp:LD.xp,completed:LD.completed};
}
(async()=>{
 let browser;
 try{
  await new Promise(r=>srv.listen(0,'127.0.0.1',r));
  browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--mute-audio']});
  const p=await browser.newPage({viewport:{width:844,height:390},hasTouch:true,isMobile:true,reducedMotion:'reduce'}),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const entry=process.argv.includes('--source')?'goc.html':'index.html';
  const load=async()=>{await p.goto('http://127.0.0.1:'+srv.address().port+'/'+entry+'?khach=1');await p.waitForFunction(()=>window.QHang143&&window.Q75&&window.Q30Next,null,{timeout:60000})};
  await load();
  const data=await p.evaluate(sample),typical=estimate(data),fast=estimate(data,true);
  assert(typical.A_minutes>45&&typical.A_minutes<=90);
  assert(typical.S_minutes>150&&typical.S_minutes<=200&&fast.S_minutes>20);
  await load();
  // Verify the normal launch path applies the same figures shown in the forge.
  await p.evaluate(()=>{
   QCompass991.skip();Q14Story.skipIntro();
   for(const d of document.querySelectorAll('dialog[open]'))d.close();
   menu();
   if(!Q72Life.contract(0))throw Error('no contract slot');
   const c=ldOffers.find(o=>o.rank==='F');ldBrief(c);Q75.launchReady(c);
  });
  if(await p.evaluate(()=>mode==='entry69'))await p.keyboard.press('Enter');
  await p.waitForFunction(()=>ldAccepted&&mode==='play',null,{timeout:30000});
  assert(await p.evaluate(()=>party.every((h,i)=>h.maxhp===Q999.hpAt(i)&&h.atk===Q999.atkAt(i)&&h.breakRate143===.92)));
  const paid=await p.evaluate(checks);
  await load();
  assert.deepEqual(await p.evaluate(()=>({xp:LD.xp,completed:LD.completed})),paid);
  const save=async(xp,old)=>p.evaluate(([xp,old])=>{
   const s={...LD,xp,rankPaid23:old?6:5};if(old)delete s.ladder143;
   Q98Save.local.setItem('qt444-living-v1',JSON.stringify(s));
  },[xp,old]);
  await save(5580,false);await load();
  assert.equal(await p.evaluate(()=>ldRank()),5,'new profile promoted on reload');
  await save(5580,true);await load();
  assert.deepEqual(await p.evaluate(()=>[ldRank(),LD.xp,ldSave()]),[6,5580,true]);
  await load();
  assert.deepEqual(await p.evaluate(()=>[ldRank(),LD.xp,QHang143.progress().left]),[6,5580,0]);
  assert.deepEqual(errors,[]);
  console.log('PASS',entry,'rank filters, harder, redraw, rematch, 10 heroes, stats, save, legacy S');
 }finally{await browser?.close();srv.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
