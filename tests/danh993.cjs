// node tests/danh993.cjs · Isolated guest. Check the real HUD and cost hooks.
'use strict';
const vm=require('node:vm'),world=require('./combat992.cjs');
function run(){
 const id='thien-menh-anh-hung';
 LD.roster75.joined=[0,1,2,3,4,5];
 const captions=chars.map(c=>c.evolution);
 const small=$('u4over').querySelector('small');
 $('u4over').querySelector=()=>small;
 const key={textContent:'tiến hóa'};
 $('keyboard').querySelectorAll=()=>[key];
 function start(hero){
  chosen=hero;mode='play';ldContract=ldRoll('F')[0];ldAccepted=true;mute=true;
  reset(0);combatHits=4;charge=100;updateHUD();
  assert.equal(active,hero);
 }
 assert(!Q444Skins.set(id),'must earn before changing the form');
 start(0);
 assert.equal($('transform').textContent,'Q · HÓA QUÁI −12 HP');
 // Simulate a previously earned outfit on this test profile.
 LD.missions82.tailor85[id]=6;
 assert(Q444Skins.set(id));start(0);
 assert.equal(key.textContent,'hóa thân');
 assert.equal(chars[0].evolution,'Hóa thân');
 assert.equal($('transform').textContent,'Q · HÓA THÂN −12 HP');
 assert.equal(small.textContent,'HÓA THÂN');
 assert.match($('u4over').getAttribute('aria-label'),/^Hóa thân/);
 assert.match(u4SkillInfo('over').name,/^Hóa thân/);
 assert.match(u4SkillInfo('over').rows.join(' '),/Hóa thân −12 HP/);
 party[0].hp=12;updateHUD();overload();
 assert.equal($('transform').textContent,'Q · CẦN 13 HP');
 assert.equal(small.textContent,'CẦN 13');
 assert.equal(over,0);
 party[0].hp=100;overload();updateHUD();
 assert.equal(party[0].hp,88);
 assert.equal(over,EVOTIME);
 assert.equal($('formName').textContent,'HÓA THÂN');
 assert.match($('transform').textContent,/^HÓA THÂN ×2,25/);
 assert.match($('u4name').textContent,/HÓA THÂN/);
 assert.match(u4SkillInfo('attack').rows[0],/Hóa thân ×2,25/);
 for(let i=1;i<chars.length;i++){
  start(i);assert.equal(chars[i].evolution,captions[i]);
  assert.equal(key.textContent,'tiến hóa');
  assert.equal($('transform').textContent,'Q · TIẾN HÓA');
  assert.equal(small.textContent,'QUÁ TẢI');
  assert.equal($('u4over').getAttribute('aria-label'),'Tiến hóa · '+captions[i]);
 }
 start(0);assert(Q444Skins.set('original'));updateHUD();
 assert.equal(chars[0].evolution,'Quái thể');
 assert.equal($('transform').textContent,'Q · HÓA QUÁI −12 HP');
 assert.equal($('u4over').getAttribute('aria-label'),'Tiến hóa · Quái thể');
 assert.equal(key.textContent,'tiến hóa');
 // Enter the native free sparring room. Switch captains in place, then return.
 assert(Q444Skins.set(id));mode='select';ldAccepted=false;
 Q59Tap.start();
 assert.equal($('transform').textContent,'Q · HÓA THÂN');
 assert.equal(small.textContent,'HÓA THÂN');
 Q59Tap.swap(1);assert.equal(small.textContent,'QUÁ TẢI');
 Q59Tap.swap(0);assert.match($('notice').textContent,/sáu tay/);
 const hp=party[0].hp;overload();updateHUD();
 assert.equal(over,EVOTIME);assert.equal(party[0].hp,hp);
 assert.equal($('formName').textContent,'HÓA THÂN');
 console.log('PASS Thiên Mệnh · HUD, Q, HP cost, other captains, unequip and sparring');
}
vm.runInContext('('+run.toString()+')()',world,{filename:'danh993',timeout:15000});
