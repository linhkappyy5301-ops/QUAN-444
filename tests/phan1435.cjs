// Né và phản đòn dùng đồng hồ trận. Không ghi hồ sơ, không cần trình duyệt.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const source=name=>fs.readFileSync(path.resolve(__dirname,'../11/choi',name),'utf8');
const district=source('district25.js'),beat=source('nhip76.js'),armour=source('hiem991.js');
const actions=district.slice(district.indexOf('function hurt(n)'),district.indexOf('function overload()'));
const rhythm=beat.slice(0,beat.indexOf('\n})();')+6);
const foe=()=>({hp:100,max:100,x:0,y:0,dead:false});
function testRoom(hard=false){
 const actor={hp:100,energy:50},boss=foe(),mob=foe(),star={...foe(),meteor64:true};
 const calls={hits:0,branch:0,counters:0};
 function damage(e,n){
  calls.hits++;
  if(e.blocked||e.dead)return;
  e.hp=Math.max(0,e.hp-n);e.dead=e.hp===0;
 }
 const g=vm.createContext({
  mode:'play',ldAccepted:true,ldRewarded:false,ldContract:{rank:'B'},document:{hidden:false},
  player:{x:0,y:0,z:0,dash:0,inv:0},party:[actor],active:0,enemies:[mob],boss,
  elapsed:0,gameTime:0,over:0,hudAt:0,shield:0,dashCD:0,ldHas:()=>false,
  Q4:{onEnter:[],spec:{}},Q4J:{state:{reduce:true,style:{},combo:3,comboT:.4},num(){}},
  Q98Save:{local:{getItem:()=>hard?'on':'off'}},Q64Meteor:{active:false,state:null},
  Q82:{strike993(counter){if(counter)calls.counters++}},
  QPressure992:{dealt:()=>1,breakScale:()=>1},
  QBranch992:{hit(fn,obj,e,args){calls.branch++;return fn.apply(obj,args)}},
  q4StoryRoute:c=>c.a5||c.dem||c.special||c.song!=null,
  drawPerson(){},sound(){},ring(){},hitEnemy:damage,hitBoss:n=>damage(boss,n),
  q4Enter(i=0){for(const fn of g.Q4.onEnter)fn(g.Q4.spec,i)},
  update(dt){
   g.elapsed+=dt;g.gameTime+=dt;
   for(const k of ['dash','inv'])g.player[k]=Math.max(0,g.player[k]-dt);
   g.dashCD=Math.max(0,g.dashCD-dt);
  }
 });
 for(const [filename,code] of [['district25.js',actions],['nhip76.js',rhythm],['hiem991.js',armour]])
  vm.runInContext(code,g,{filename});
 g.q4Enter();
 assert.equal(g.QHard991.multiplier,hard?80:1);
 assert.equal(g.QHard991.counterDuration,2);
 function dodge(dt=.12){
  g.dash();g.update(dt);g.hurt(12);g.hurt(12);g.update(0);
 }
 return {g,actor,boss,mob,star,calls,dodge,left:()=>g.QHard991.counterLeft};
}
{
 const {g,actor,mob,boss,calls,dodge,left}=testRoom();
 assert.equal(left(),0);
 dodge();
 assert.equal(g.Q76Beat.count,1,'Hai va chạm trong một lần lướt');
 assert.equal(actor.energy,40,'Lướt tốn 18 EN, né chuẩn hồi 8 EN');
 assert.equal(actor.hp,100);
 assert.equal(g.Q4J.state.comboT,2.8);
 assert.equal(left(),2);
 g.hitEnemy(mob,5,false);
 boss.blocked=true;g.hitBoss(7);boss.blocked=false;
 assert.equal(actor.energy,40,'Hỗ trợ hoặc trùm miễn sát thương');
 assert.equal(left(),2);
 g.update(1.99);assert.ok(left()>0&&left()<.011);
 g.hitBoss(7);
 assert.equal(actor.energy,50);assert.equal(left(),0);
 g.hitEnemy(mob,5,true);g.update(.1);g.hitBoss(7);
 assert.equal(actor.energy,50,'Không nhân đôi khi trúng nhiều mục tiêu');
 assert.equal(mob.hp,90);assert.equal(boss.hp,86);
 assert.equal(calls.hits,5);assert.equal(calls.branch,5,'Mỗi đòn chỉ qua nhánh kỹ năng một lần');
}
{
 const {g,actor,mob,dodge,left}=testRoom();
 dodge();actor.energy=97;g.hitEnemy(mob,100);
 assert.equal(actor.energy,100,'Không quá 100 EN kể cả đòn kết liễu');
 assert.equal(left(),0);
}
{
 const {g,actor,mob,boss,calls,dodge,left}=testRoom();
 // Một hiệu ứng vũ khí gọi ngược hitEnemy khi đòn chính chưa trả về.
 const branch=g.QBranch992.hit;
 g.QBranch992.hit=(fn,obj,e,args)=>{
  if(e===boss)g.hitEnemy(mob,3,true);
  return branch(fn,obj,e,args);
 };
 dodge();g.hitBoss(10);
 assert.equal(calls.hits,2);assert.equal(mob.hp,97);assert.equal(boss.hp,90);
 assert.equal(actor.energy,50,'Đòn phụ lồng không được hoàn EN thêm lần nữa');
 assert.equal(left(),0);
}
{
 const {g,actor,mob,dodge,left}=testRoom();
 dodge();actor.energy=100;g.hitEnemy(mob,8);
 assert.equal(left(),0,'Vẫn tiêu lượt khi EN đã đầy');
 actor.energy=40;g.hitEnemy(mob,8);assert.equal(actor.energy,40);
}
{
 const {g,actor,mob,dodge,left}=testRoom();
 dodge();g.party.push({hp:100,energy:30});g.active=1;
 assert.equal(left(),0,'Không chuyển quyền phản đòn sang đồng đội');
 g.hitEnemy(mob,10);assert.equal(actor.energy,40);assert.equal(g.party[1].energy,30);
}
{
 const {g,actor,star,dodge,left}=testRoom();
 g.Q64Meteor={active:true,state:{entity:star,phase:'hunt',room:g.Q4.spec,story22:false}};
 dodge();g.hitEnemy(star,12);
 assert.equal(star.hp,88);assert.equal(actor.energy,50);assert.equal(left(),0);
}
{
 const {g,actor,mob,dodge,left}=testRoom();
 dodge(.121);
 assert.equal(g.Q76Beat.count,0);assert.equal(left(),0);
 g.hitEnemy(mob,5);assert.equal(actor.energy,32,'Lướt sớm hơn cửa sổ 120 ms');
}
for(const end of ['timeout','boundary','nextRoom','newRun']){
 const {g,actor,mob,dodge,left}=testRoom();
 dodge();
 if(end==='timeout')g.update(2.001);
 else if(end==='boundary')g.update(2);
 else if(end==='nextRoom'){g.Q4.spec={};g.q4Enter(1)}
 else g.ldContract={rank:'B'};
 assert.equal(left(),0,end);
 g.hitEnemy(mob,5);assert.equal(actor.energy,40,end);
}
for(const blocked of ['arena999','practice','tap','training','story22','cutscene','song','gate22','roomSong','contractPractice']){
 const {g,actor,mob,star,dodge,left}=testRoom();
 if(blocked==='arena999'){g.ldContract.arena999=true;g.Q4.spec.arena999=true;g.QArena999={active:true}}
 if(blocked==='practice')g.Q4.spec.practice=true;
 if(blocked==='tap')g.Q59Tap={active:true};
 if(blocked==='training')g.Q80Training={active:true};
 if(blocked==='cutscene')g.Q14Story={active:true};
 if(blocked==='song')g.ldContract.song=0;
 if(blocked==='roomSong')g.Q4.spec.song=0;
 if(blocked==='contractPractice')g.ldContract.practice=true;
 if(blocked==='gate22')g.ldContract.gate22=true;
 if(blocked==='story22'){
  g.Q64Meteor={active:true,state:{entity:star,phase:'hunt',room:g.Q4.spec,story22:true}};
  g.Q14Story={pending22:true};
 }
 dodge();assert.equal(left(),0,blocked);
 g.hitEnemy(blocked==='story22'?star:mob,5);
 assert.equal(actor.energy,40,blocked);
}
{
 const {g,actor,mob,star,dodge,left}=testRoom();
 // release22() bỏ entity và đánh dấu rời phòng, vẫn giữ cờ story22.
 const track={entity:star,active:true,story22:true,room:g.Q4.spec,phase:'hunt'};
 g.Q64Meteor={get active(){return track.active},state:track};
 dodge();assert.equal(left(),0);
 Object.assign(track,{active:false,entity:null,room:null,phase:'left'});
 g.update(1);assert.equal(left(),0,'Không chuyển lượt né từ cảnh truyện');
 dodge();assert.equal(left(),2,'Mở lại phản đòn trong kèo sau cảnh cứu Sao Băng');
 g.hitEnemy(mob,6);assert.equal(actor.energy,40);assert.equal(left(),0);
}
{
 const {g,actor,boss,mob,calls,dodge,left}=testRoom(true);
 dodge();assert.equal(left(),2);
 g.hitEnemy(mob,5,false);assert.equal(left(),2);
 g.hitBoss(10);assert.equal(boss.hp,8000-10-8000*.19,'Giữ phản đòn phá giáp ×80');
 assert.equal(left(),0);assert.equal(actor.energy,40,'Giáp ×80 không hồi thêm 10 EN');
 g.update(.1);g.hitBoss(10);
 assert.equal(boss.hp,8000-20-8000*.19);
 assert.equal(calls.counters,1);assert.equal(actor.energy,40);
}
console.log('✓ Né 120 ms, phản đòn 2 giây, EN, giáp ×80, Sao Băng và các chế độ loại trừ');
