'use strict';

const { run } = require('./harness.cjs')();
run(`(()=>{
 const D=Q4DEM;
 let rooms=0,guardians=0;
 function move(p){Object.assign(player,{x:p.x,y:p.y,z:0,inv:3,dash:0})}
 function tick(){player.inv=3;update(.05)}
 for(const [ri,rank] of LD_RANKS.entries()){
  LD.xp=LD_THRESH[ri];ldAccepted=false;ldRewarded=false;ldContract=null;chosen=ri%3;
  const take=ri%3!==0,order=D.contract(),n=[3,3,4,4,4,5,5][ri];
  assert.equal(order.rank,rank);ldBrief(order);ldDeploy();
  assert.equal(mode,'play');assert.equal(Q4.plan.length,n);
  assert.equal(order.k,Q4.plan.reduce((sum,s)=>sum+s.kill,0));
  const pre=LD.completed;
  let chapter=-1;
  for(let i=0;i<n;i++){
   const s=Q4.spec;rooms++;
   assert.equal(s.i,i);assert.equal(Q4.idx,i);assert.equal(s.n,n);
   assert(q4Reach([EXIT,...crystals,...heals,...specimens].map(v=>[v.x,v.y])),'Reachable stops');
   assert(!Q61.canTalk()&&!ldTryInteract(true));draw(.05);
   let resident;
   if(s.dem){
    chapter++;assert.equal(s.chapter,chapter);assert.equal(s.sg,D.maps[chapter].id);
    assert($('q4Banner').innerHTML.includes('ẢI 0'+(i+1)+' / 0'+n));
    resident=buildings.find(b=>b.record===chapter);
    assert(resident&&q4Reach([[resident.x,resident.y]]));
    move(resident);assert(!ldTryInteract(true));move(START);
   }else{
    assert(s.relay&&!s.sg&&!s.addS&&!specimens.length);
    assert(!$('q4Banner').classList.contains('r59entry'));
    assert(!buildings.some(b=>b.record!=null));
    assert(Q4.waves.flat().includes(s.relay===1?'trieu-cuong':'tru-dien'));
   }
   const before=kills;
   let seen=0;
   for(let t=0;t<260&&!Q61.canTalk();t++){
    tick();
    for(const e of enemies)if(!e.dead){
     if(e.dem!=null){
      assert(s.dem);assert.equal(e.dem,chapter);guardians++;seen++;
      assert(Number.isFinite(e.hp)&&e.hp>0);
      move(e);scanCD=0;scan();assert(D.book.scans&(1<<chapter));
     }
     hitEnemy(e,99999,false);
    }
   }
   assert.equal(seen,+!!s.dem);
   assert.equal(kills-before,s.kill,'all authored enemies spawned');
   assert(Q61.canTalk());
   for(const sp of specimens)if(!sp.got){move(sp);scanCD=0;scan();assert(sp.got)}
   for(const cr of crystals)if(!cr.got){move(cr);collect()}
   if(resident){
    U4.pin=-1;assert.strictEqual(u4NavTarget().t,resident);U4.pin=null;
    if(take){
     move(resident);assert(ldTryInteract(true));assert.equal(mode,'demTalk');
     $('db0').onclick();assert.equal(mode,'demTalk');$('db0').onclick();
     assert.equal(mode,'play');
    }
   }
   assert.equal(D.state.bits,take?(1<<(chapter+1))-1:0);
   assert(q4StageClear()&&ldReady());draw(.3);move(EXIT);collect();
   if(mode==='perk')$('a5pick0').onclick();
  }
  assert.equal(chapter,2);
  assert.equal(mode,'demEnd');
  assert.equal($('dialog').innerHTML.includes('GHÉP NHỊP CỦA CẢ HẺM'),take);
  $('db'+(ri%3===1?2:0)).onclick();assert.equal(mode,'demReceipt');
  $('db0').onclick();assert.equal(LD.completed,pre+1);assert(ldRewarded);
  const coins=LD.coins;finish(true);assert.equal(LD.coins,coins);
 }
 assert.equal(D.book.ends,7);assert.equal(D.book.scans,7);
 console.log('PASS Nhiễu Sóng: 7 ranks,',rooms,'rooms,',guardians,'guardians, all endings, tapes, payouts');
})()`);
