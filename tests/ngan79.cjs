// Run with CHROMIUM_PATH set to the Chromium executable. Uses an isolated guest profile.
'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const path=require('node:path'),{pathToFileURL}=require('node:url');
const url=pathToFileURL(path.resolve(__dirname,'../choi/index.html')).href+'?khach';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const page=await browser.newPage({reducedMotion:'reduce'}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(url);
  const report=await page.evaluate(()=>{
   const check=(ok,why)=>{if(!ok)throw Error(why)};
   let plans=0,story=0,cards=0;
   for(const [i,rank] of LD_RANKS.entries()){
    LD.xp=LD_THRESH[i];
    const n=[3,3,4,4,4,5,5][i],dem=Q4DEM.contract(),route=q4MakePlan(dem);
    check(route.length===n&&route.filter(s=>s.dem).map(s=>s.chapter).join()==='0,1,2','Nhiễu sóng '+rank);
    check(route.reduce((count,s)=>count+s.kill,0)===dem.k,'relay quota '+rank);story++;
    if(i>=Q4B.SPECIAL.from)for(const [j,song] of Q4B.SONGS.entries()){
     const c=Q4B.contract(j),p=q4MakePlan(c);
     check(p.length===n&&p.at(-1).boss&&p.at(-1).theme==='bai_'+song.id+'_2',c.title);
     check(p.reduce((k,s)=>k+(s.boss?2:s.kill),0)>=c.optK&&p.reduce((k,s)=>k+s.addS,0)>=c.optS,'song bonuses');story++;
    }
    const sources=i===6?S_CONTRACTS:i===4?[...A_CONTRACTS,...S_CONTRACTS.filter(s=>!s[8])]:A_CONTRACTS;
    for(const src of sources)for(const risk68 of [0,1,2])for(const mod of ['thuong','tinhnhue']){
     const c={...ldMake(rank,0,src),risk68,mod},p=q4MakePlan(c);
     const count=c.boss||i>=4&&(risk68===2||mod==='tinhnhue')?3:2;
     check(q4StageCount(c)===count&&p.length===count&&p.every((s,j)=>s.n===count&&s.i===j),rank+' '+c.title);
     let k=0,scans=0,loot=0;
     for(const s of p){
      k+=s.boss?2:s.kill-(s.i?2:0);
      scans+=s.addS;loot+=s.addC;
      check(s.needC<=loot&&s.needS<=scans,'gate '+c.title);
     }
     check(loot===c.c&&p.at(-1).needS===c.s&&scans===Math.max(c.s,c.optS)&&k>=Math.max(c.k,c.optK),'shortcut '+c.title);
     plans++;
    }
    ldBoard(true,rank);
    for(const [j,c] of ldOffers.entries()){
     check($('ldOffer'+j).querySelector('.by60').textContent===q4StageCount(c)+' ải','board '+rank);cards++;
    }
    $('ldOffer0').click();
    check(document.querySelector('.briefHero b').textContent.startsWith(q4StageCount(ldContract)+' ẢI'),'brief '+rank);
   }
   check(q4StageCount({rank:'F',a5:'tut'})===3&&q4StageCount({rank:'S',a5:'fin'})===5,'story beats');
   return {plans,story,cards};
  });
  await page.reload();
  const results=await page.evaluate(()=>{
   const check=(ok,why)=>{if(!ok)throw Error(why)};
   const move=t=>Object.assign(player,{x:t.x,y:t.y,z:0,dash:0});
   return [['F',0,A_CONTRACTS.find(t=>t[6]===0)],['S',0,S_CONTRACTS.find(t=>t[7]===10)],['B',2,A_CONTRACTS[0]],['S',0,S_CONTRACTS.find(t=>t[8])]].map(([rank,risk68,source])=>{
    menu();chosen=0;LD.xp=LD_THRESH[LD_RANKS.indexOf(rank)];
    const c={...ldMake(rank,0,source),risk68,mod:'thuong',evt:'none'},wins=LD.completed;
    ldBrief(c);$('db0').click();$('db0').click();$('doi75Confirm').click();
    document.querySelector('button[aria-label="Bỏ qua cảnh mở màn"]')?.click();
    const n=c.boss||risk68===2?3:2;
    check(mode==='play'&&Q4.plan.length===n,'start '+rank);
    for(let i=0;i<n;i++){
     check(Q4.idx===i&&!ldReady()&&!!boss===(c.boss&&i===n-1),'room '+i);
     const task=globalThis.Q80Director?.state?.task;
     for(let f=0;f<700&&(!Q61.canTalk()||task&&!task.done);f++){
      if(task&&!task.wait&&!task.done)move(task.target);
      player.inv=5;if(boss)boss.awake=true;update(.04);
      for(const e of enemies)if(!e.dead)hitEnemy(e,99999,false);
      if(boss&&!boss.dead)hitBoss(99999,false);
      if(Q64Meteor.state?.phase==='hunt')hitEnemy(Q64Meteor.state.entity,99999,false);
     }
     for(const t of crystals)if(!t.got){move(t);collect()}
     if(i===n-1&&c.s===0)check(ldReady(),'optional scan locked gate');
     for(const t of specimens)if(!t.got){move(t);scanCD=0;scan()}
     check(ldReady()&&LD.completed===wins,'premature settlement or gate locked');
     if(i===n-1)check(kills>=c.optK&&archive.length>=c.optS,'bonus '+rank);
     move(EXIT);collect();
     if(i<n-1){
      const actions=document.querySelectorAll('#route786[open] [data-route]');
      check(mode==='route786'&&actions.length===2,'two route choices '+mode);
      (Array.from(actions).find(b=>b.dataset.action==='market')||actions[i%2]).click();
     }
    }
    check(ldRewarded&&LD.completed===wins+1,'one payout '+rank);
    return rank+' × '+n;
   });
  });
  assert.deepEqual(errors,[]);console.log('PASS',report,results);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
