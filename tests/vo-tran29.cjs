// node tests/vo-tran29.cjs · Use the game's actual rig, room-clear and defeat functions.
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm');
const read=name=>fs.readFileSync(path.join(__dirname,'../choi',name+'.js'),'utf8');
const district=read('district25');
const fn=(file,name)=>file.split('\n').find(line=>line.startsWith('function '+name+'('));
const source=[
 fn(district,'hitEnemy'),fn(read('stages444'),'q4StageClear'),
 district.slice(district.indexOf('function strike57('),district.indexOf('function drawPerson(')),
 district.slice(district.indexOf('const Q444_SPRITE='),district.indexOf('function q444SpriteH(')),
 fn(district,'q444SpriteH'),read('vo-tran29')
].join('\n');
const noop=()=>{};
function fixture(active=0,quiet=false){
 const events={},poses=[],finished=[],defeats=[];
 const resident=(kind,role)=>({kind,x:84,y:70,lw:{actor:{role}}});
 const a=resident('lwNPC','vendor'),b=resident('sgnpc','walk'),guide=resident('sgnpc','explorer');
 const record={...resident('sgnpc','vendor'),record:0};
 const world={room:1,npcs:[a,b,guide,record],seen:new Set([a,b,record])};
 const addEventListener=(name,listener)=>{events[name]=listener};
 const g={
  active,player:{x:130,y:95,face:1},party:Array.from({length:6},()=>({hp:60})),over:0,charge:5,
  mode:'play',ldAccepted:true,ldRewarded:false,ldContract:{rank:'S'},boss:null,
  buildings:[...world.npcs,{kind:'radio'}],projectiles:[{enemy:true},{enemy:false}],
  enemies:[{hp:23,stun:0},{hp:4,stun:0,lwSpawn:.2},{dead:true,hp:0}],kills:0,heals:[],archive:[],found:0,
  Q4:{spec:{z:0,needC:1,needS:0},onEnter:[],spawns:[],waves:[['bat']]},
  Q444LivingWorld:{state:world},Q82:{defeat:(e,own)=>defeats.push(own)},U4:{pin:a,pathGoal:b},
  u4Cancel(){g.U4.pathGoal=null},
  VW:480,VH:810,addEventListener,canvas:{addEventListener},document:{addEventListener,querySelector:()=>null},
  matchMedia:()=>({matches:quiet}),performance:{now:()=>0},requestAnimationFrame:fn=>(g.tick=fn,1),
  cancelAnimationFrame:noop,setTimeout:fn=>(g.timeout=fn,2),clearTimeout:noop,clearKeys:noop,
  drawPerson:noop,draw(){g.drawPerson(g.active,g.player,0,true)},sound:noop,burst:noop,
  gait57:new WeakMap(),atlases57:[{},{},{}],chars:[{},{evo:'dung-evo'},{evo:'linh-evo'}],
  clamp:(v,l,h)=>Math.max(l,Math.min(h,v)),pr:(x,y)=>[x,y],
  sprite:pose=>poses.push([pose==='dung-new'?1:pose==='linh-new'?2:0,pose]),
  ctx:{save:noop,restore:noop,fillRect:noop,beginPath:noop,ellipse:noop,translate:noop,
   rotate:noop,scale:noop,moveTo:noop,lineTo:noop,fill:noop,
   stroke(){g.strokes++},createRadialGradient:()=>({addColorStop:noop})},strokes:0,
  console:{error:(label,error)=>{throw error}}
 };
 vm.runInNewContext(source,g);
 return {g,events,world,poses,finished,defeats,api:g.Q29Burst,start:()=>g.Q29Burst.begin(r=>finished.push({...r}))};
}

for(const block of [
 g=>g.mode='menu',g=>g.mode='dying',g=>g.ldAccepted=false,g=>g.ldRewarded=true,g=>g.boss={},
 g=>g.Q4.spec.boss=true,g=>g.Q4.spec.z=1,g=>g.Q4.spec.practice=true,g=>g.ldContract.arena999=true,
 g=>g.ldContract.a5=true,g=>g.ldContract.song=0,g=>g.Q4.spec.route786={id:'rescue'},
 g=>g.Q80Director={state:{task:{kind:'aid'}}},g=>g.Q444StreetHub={active:true},g=>g.U4.expanded=true,
 g=>g.document.hidden=true,g=>g.document.querySelector=()=>true,g=>g.Q59Tap={active:true},
 g=>g.enemies[0].lwSpawn=.9,g=>g.buildings=[]
]){
 const {g,api,start,finished}=fixture();block(g);
 assert.equal(api.ready(),false);assert.equal(start(),false);assert.equal(finished.length,0);assert.equal(g.kills,0);
}

for(const i of [0,1,2,5]){
 const {g,api,world,poses,finished,events,defeats,start}=fixture(i);
 assert.equal(api.civilians,2);
 const hero=g.player, render=g.drawPerson;
 assert.equal(start(),true);assert.equal(start(),false);assert.equal(api.active,true);
 g.tick(200);g.tick(940);assert.equal(g.kills,0);assert.equal(g.drawPerson,render);
 assert.deepEqual(poses.filter(([actor])=>actor===0),[[0,'human-idle'],[0,'duy-attack']]);
 for(const witness of [1,2])assert.equal(poses.some(([actor])=>actor===witness),witness!==i);
 g.tick(1400);g.tick(2300);events.blur();g.timeout();g.tick(2500);
 assert.deepEqual(finished,[{applied:true,civilians:2,monsters:2}]);
 assert.equal(g.mode,'play');assert.equal(api.active,false);assert.equal(g.active,i);assert.equal(g.player,hero);
 assert.equal(g.party[i].hp,60);assert.equal(g.over,0);assert.equal(g.charge,5);
 assert.equal(g.kills,2);assert.deepEqual(defeats,[false,false]);assert.deepEqual(g.projectiles,[{enemy:false}]);
 assert.equal(world.npcs.length,2);assert.equal(world.seen.size,1);assert.equal(g.buildings.length,3);
 assert.equal(g.U4.pin,null);assert.equal(g.U4.pathGoal,null);
 assert.equal(g.q4StageClear(),false);assert.equal(g.Q4.waves.length,1);
 g.Q4.waves=[];assert.equal(g.q4StageClear(),false);g.found=1;assert.equal(g.q4StageClear(),true);
}

for(const interrupt of [
 ({events})=>events.blur(),({events})=>events.pagehide(),({events})=>events.contextlost(),
 ({events,g})=>{g.document.hidden=true;events.visibilitychange()},({g})=>g.timeout(),
 ({g})=>g.Q4.onEnter[0](),({g})=>g.Q4.spec={z:0},({g})=>g.player={x:5,y:6},({g})=>g.mode='menu'
]){
 const f=fixture();f.start();interrupt(f);f.g.tick(2100);f.g.timeout();
 assert.deepEqual(f.finished,[{applied:false,civilians:0,monsters:0}]);assert.equal(f.api.active,false);
 assert.equal(f.world.npcs.length,4);assert.equal(f.g.kills,0);assert.ok(['menu','play'].includes(f.g.mode));
}
{
 const {g,api,start,events,finished}=fixture(2,true);
 start();g.tick(700);assert.equal(g.strokes,0);events.blur();g.tick(1200);g.timeout();
 assert.equal(api.active,false);assert.deepEqual(finished,[{applied:true,civilians:2,monsters:2}]);
}
console.log('Vỡ trận · encounter eligibility, impact, cleanup, reduced motion and room progression passed.');
