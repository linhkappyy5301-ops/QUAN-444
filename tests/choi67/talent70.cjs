'use strict';
const { run } = require('./harness.cjs')();
run(`(()=>{
 menu();ldContract=ldMake("F");chosen=0;ldGearChoice='medkit';ldDeploy();
 const offered=new Set();
 LD.completed=3;
 for(let n=0;n<300;n++){
  active=n%3;
  Q4K.api.reset(); Q4K.api.offer();
  assert.equal(mode,'perk');
  const [face,notes]=Q4K.el.innerHTML.split('<details class="notes70">');
  assert(notes.includes('<summary>Chuyện trong hẻm'));
  assert.equal(Q4K.offer.length,3);
  for(const p of Q4K.offer){
   offered.add(p.id);
   assert(face.includes(p.name));
   assert(!face.includes(p.mem));
   assert(notes.includes(p.mem));
   if(p.id==='no')assert(face.includes('−20 HP tối đa'));
   if(p.id==='quen')assert(face.includes('Quái thêm 15% máu'));
  }
  const id=Q4K.offer[n%3].id;
  $('a5pick'+n%3).onclick();
  assert.equal(mode,'play');assert.equal(Q4K.picks[id],1);
 }
 assert.equal(offered.size,Q4K.api.PERKS.length);
 menu();LD.coins=150;LD.crystals=6;LD.upgrades=[0,0,0];ldUpgrade();
 assert.equal(($('dialog').innerHTML.match(/7 HP và 2 ATK/g)||[]).length,1);
 $('upgrade-1').onclick();assert.equal(LD.upgrades[1],1);assert.equal(LD.coins,100);assert.equal(LD.crystals,4);
 menu();Q4S.state.seen.push(0);chosen=0;selectHero();Q59Tap.start();
 for(let i=0;i<3;i++){
  Q59Tap.swap(i);pause();
  assert.equal(mode,'pause');assert($('dialog').innerHTML.includes('tapTips70'));$('db0').onclick();
  assert.equal(mode,'play');
 }
})();`);
console.log('PASS 20 memory cards, visible tradeoffs, optional lore, upgrade prices and practice instructions');
