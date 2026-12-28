// node tests/gia-mau1393.cjs — no npm dependencies.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const src=n=>fs.readFileSync(path.join(__dirname,'../11/choi',n+'.js'),'utf8');
const part=(n,begin,end)=>{
 const s=src(n),i=s.indexOf(begin),j=s.indexOf(end,i);
 assert(i>=0&&j>i,n+' source boundary missing');
 return s.slice(i,j);
};
const noop=()=>{},el=()=>({
 style:{},children:[],append(x){this.children.push(x)},replaceChildren(){this.children=[]},
 setAttribute:noop,querySelector(q){return this.children.find(x=>'#'+x.id===q)},
 getBoundingClientRect(){return {left:0,top:0,width:100,bottom:40}}
});
const hero={hp:135,maxhp:135},viewport=el(),box=el(),contract={rank:'F'};
const c=vm.createContext({
 document:{createElement:el,head:el(),getElementById:()=>viewport,querySelector:q=>q.includes('grade')?box:viewport},
 addEventListener:noop,Q4:{spec:{}},U4:{touch:false},LD:{completed:0},
 Q59FX:{skill:(i,perform)=>perform()},Q444Next:{},chars:[{},{},{}],
 Q60Quick:{interrupted(){c.resumes++}},resumes:0,
 party:[hero],active:0,mode:'play',ldContract:contract,ldAccepted:true,ldRewarded:false,
 updateHUD:noop,ui:noop,ldComplete(win){if(c.ldRewarded)return;c.ldRewarded=true;if(win)c.LD.completed++},
 player:{z:0,inv:0,dash:0},shield:0,charge:100,combatHits:4,over:0,EVOTIME:13,
 ldDifficulty:()=>1,ldHas:()=>false,ldGear:'medkit',ldKitUsed:false,
 burst:noop,sound:noop,toast:noop,ring:noop,finish:()=>{c.finished=true},
 $:id=>id==='transform'?{}:null,duyForm994:()=>({title:'Quái'}),hudAt:0,
 hitEnemy:noop,hitBoss:noop,buildParty:noop,attack:noop,u4SkillInfo:noop
});
const run=s=>vm.runInContext(s,c);
run(part('district25','function hurt(n)','function jump()'));
run(part('district25','function overload()','function scan()'));
run(src('risks64'));run(src('gia-mau1393'));
const hp=c.Q1393HP,live=viewport.children[0],data=()=>JSON.parse(JSON.stringify(hp.read()));
const balance=()=>{const r=data();assert.equal(r.start-r.hit-r.other-r.cost+r.heal,r.hp);assert.equal(r.hp,hero.hp)};
hp.begin(contract);c.overload();c.overload();
assert.equal(hero.hp,123);assert.equal(hp.read().paid.Q,12);
c.U4.path=[{}];
assert.equal(c.Q59FX.skill(0,()=>false),false);assert.equal(hero.hp,123);
assert.equal(c.resumes,0);
c.Q59FX.skill(0,()=>{c.U4.path=null;return true});
assert.equal(c.resumes,1);assert.equal(hero.hp,117);
c.Q59FX.skill(1,()=>true);assert.equal(hero.hp,109);
c.hurt(50);assert.equal(hero.hp,109); // temporary transformation invulnerability
c.player.inv=0;c.shield=1;c.hurt(50);assert.equal(hero.hp,109);
c.player.inv=0;c.hurt(64); // 109 -> 45 -> 80 in a single hurt()
assert.deepEqual(data(),{start:135,hp:80,hit:64,cost:26,paid:{Q:12,U:6,I:8},heal:35,other:0});
c.updateHUD();assert(!live.hidden);
assert.deepEqual(live.children.map(n=>n.textContent),['Trúng đòn −64','Đổi máu −26','Hồi +35']);
c.U4.expanded=true;c.updateHUD();assert(live.hidden);c.U4.expanded=false;
hero.hp=76; // Legacy map toll. Never attribute this to an enemy.
hero.hp=135;hp.record(hero,76,'room');balance();assert.equal(data().other,4);
assert.equal(data().heal,94);
c.ldComplete(true);c.ldComplete(true);assert.equal(box.children.length,1);
assert.equal(box.children[0].children.at(-1).textContent,'Q −12 · U −6 · I −8');
hero.hp=4;assert.equal(data().hp,135); // Receipt is immutable after settlement.
c.ldRewarded=false;box.replaceChildren();hp.begin(contract);
assert.equal(c.Q59FX.skill(0,()=>true),false);assert.equal(hero.hp,4);
c.player.inv=0;c.hurt(99);assert(c.finished);assert.equal(data().hit,4);balance();
c.ldComplete(false);assert.equal(box.children.length,0);assert(live.hidden);
hero.hp=120;c.ldHas=key=>key==='armor';c.player.inv=0;hp.begin(contract);
c.hurt(20);assert.equal(data().hit,14);balance();
for(const kind of ['practice','arena999','gate22']){
 hp.begin({[kind]:true});assert.equal(hp.read(),null);
}
c.Q59Tap={active:true};hp.begin(contract);assert.equal(hp.read(),null);
console.log('HP • successful casts, rejected and repeated inputs, path interruption, shield and armour, medkit, overkill, settlement and exclusions passed');
Object.assign(c,{q4StageClear:()=>c.clear,q4Final:()=>c.final,clear:false,final:false,
 EXIT:{x:42},enemies:[{},{dead:true}],dist:()=>3,found:0,archive:[]});
Object.assign(c.Q4,{spawns:[{}],waves:[[{},{}]],idx:0});
run(part('ui444','function u4Nearest','function u4SkillInfo'));
c.ldObjective=()=>[{label:'Hạ dị thể',have:1,need:1}];
assert.equal(c.u4NavTarget().goal,'Hạ 4 con để mở cổng');
c.enemies=[];assert.equal(c.u4NavTarget().goal,'Đợt tới · 3 dị thể');
assert.equal(c.u4NavTarget().t,null);
c.clear=true;assert.equal(c.u4NavTarget().goal,'Tới cửa ải 2');
c.final=true;assert.equal(c.u4NavTarget().t,c.EXIT);
console.log('Gate • quota complete, pending spawns and waves, room and exit passed');
const joined=new Set([0]);let pin=null;
c.Q75={pin:()=>pin,unlocked:i=>joined.has(i)};c.chosen=0;
c.LD.roster75={voices:[0]};c.Q11={rescued:()=>true};
run('const W=globalThis;'+part('hopdong444','function recruit1393','function dossier87'));
const offer=rank=>c.recruit1393({rank});
assert.equal(offer('F'),null);
pin=1;assert.equal(offer('F'),null);pin=2;assert.equal(offer('F').name,'Linh');
joined.add(2);assert.equal(offer('F'),null);pin=1;assert(offer('F'));joined.add(1);
pin=3;assert(offer('F'));pin=4;assert(!offer('F'));c.chosen=1;assert(offer('F'));
pin=5;assert(offer('F'));c.chosen=0;assert(!offer('F'));
pin=6;assert(!offer('D'));assert(offer('C'));c.Q11.rescued=()=>false;assert(!offer('C'));
pin=7;assert(!offer('B'));assert(offer('A'));
for(pin of [8,9]){
 assert(!offer('E'));assert(offer('D'));assert(offer('S+'));assert(!offer('X'));
 for(const kind of ['practice','arena999','gate22'])assert(!c.recruit1393({rank:'A',[kind]:true}));
}
console.log('Pinned offers • all recruits, prerequisites, rank & mode exclusions passed');
