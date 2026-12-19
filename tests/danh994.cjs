// node tests/danh994.cjs · Switch between Duy's two S+ outfits in an isolated guest.
'use strict';
const vm=require('node:vm'),world=require('./combat992.cjs');
function run(){
 const fallen='khong-ngay-tro-ve',sun='thien-menh-anh-hung';
 LD.roster75.joined=[0,1,2,3,4,5];
 const captions=chars.map(c=>c.evolution),key={textContent:'tiến hóa'};
 const small=$('u4over').querySelector('small'),head={textContent:'TIẾN HÓA'};
 $('u4over').querySelector=()=>small;
 $('keyboard').querySelectorAll=()=>[key];
 $('overload').querySelector=()=>head;
 const marks=LD.missions82.tailor85;
 marks[sun]=6;marks[fallen]=3;
 assert(Q444Skins.set(sun));assert(!Q444Skins.set(fallen));
 assert.equal(chars[0].evolution,'Hóa thân');
 marks[fallen]=4;
 // Stand in for loaded portraits without needing actual image decoding.
 assert.equal(typeof Q444Skins.fallenPortrait,'function');
 Q444Skins.fallenPortrait=evo=>evo?'fallen-evo':'fallen-base';
 Q444Skins.sunPortrait=evo=>evo?'sun-evo':'sun-base';
 chosen=0;mode='play';ldContract=ldRoll('F')[0];ldAccepted=true;mute=true;
 reset(0);combatHits=4;charge=100;
 function check(id,name,portrait){
  assert(Q444Skins.set(id));updateHUD();
  assert.equal(chars[0].evolution,name);
  assert.equal(portraitURL72(0),portrait+'-base');
  assert.equal(portraitURL72(0,true),portrait+'-evo');
  assert.equal($('transform').textContent,'Q · '+name.toUpperCase()+' −12 HP');
  assert.equal(head.textContent,name.toUpperCase());
  assert.equal(key.textContent,name.toLowerCase());
  assert.equal(small.textContent,name.toUpperCase());
  assert.equal($('tult').getAttribute('aria-label'),name);
  const title=name+' · '+Q444Skins.names[id][0];
  assert.equal($('u4over').getAttribute('aria-label'),title);
  const skill=u4SkillInfo('over');
  assert.equal(skill.name,title);
  assert(skill.rows.join(' ').includes(name+' −12 HP'));
  assert.equal(skill.rows.join(' ').includes('sáu tay'),id===sun);
 }
 // Direct S+ to S+ transitions must refresh labels even without a party reset.
 check(sun,'Hóa thân','sun');check(fallen,'Đọa quỷ','fallen');
 check(sun,'Hóa thân','sun');check(fallen,'Đọa quỷ','fallen');
 party[0].hp=12;updateHUD();overload();
 assert.equal(over,0);assert.equal(small.textContent,'CẦN 13');
 party[0].hp=100;overload();updateHUD();
 assert.equal(party[0].hp,88);assert.equal(over,EVOTIME);
 assert.equal($('formName').textContent,'ĐỌA QUỶ');
 assert.match($('notice').textContent,/ĐỌA QUỶ · KHÔNG NGÀY TRỞ VỀ/);
 assert.match($('transform').textContent,/^ĐỌA QUỶ ×2,25/);
 assert.match($('u4name').textContent,/ĐỌA QUỶ/);
 assert.match(u4SkillInfo('attack').rows[0],/Đọa quỷ ×2,25/);
 assert.match(u4SkillInfo('over').rows[0],/Đang đọa quỷ/);
 mode='select';ldAccepted=false;Q59Tap.start();
 assert.equal($('transform').textContent,'Q · ĐỌA QUỶ');
 assert.doesNotMatch($('notice').textContent,/sáu tay/);
 for(let i=1;i<chars.length;i++){
  Q59Tap.swap(i);assert.equal(active,i);
  assert.equal(chars[i].evolution,captions[i]);
  assert.equal(key.textContent,'tiến hóa');
  assert.equal(small.textContent,'QUÁ TẢI');
  assert.equal($('u4over').getAttribute('aria-label'),'Tiến hóa · '+captions[i]);
 }
 Q59Tap.swap(0);assert.equal(small.textContent,'ĐỌA QUỶ');
 const hp=party[0].hp;overload();updateHUD();
 assert.equal(over,EVOTIME);assert.equal(party[0].hp,hp);
 assert(Q444Skins.set('original'));updateHUD();
 assert.equal(chars[0].evolution,'Quái thể');
 assert.equal($('formName').textContent,'TIẾN HÓA');
 assert.equal(portraitURL72(0,true),'assets/duy-face.png');
 console.log('PASS Đọa quỷ · HUD, portraits, S+ swaps, Q cost, sparring and all captains');
}
vm.runInContext('('+run.toString()+')()',world,{filename:'danh994',timeout:15000});
