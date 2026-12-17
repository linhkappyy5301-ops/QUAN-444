// Alpha 5 "ÂM BẢN": nạp ĐỦ thứ tự script như index.html rồi chơi trọn cốt truyện bằng máy (không cần trình duyệt).
// Kiểm tra: hợp đồng đêm đầu, 7 chương ngoài phố, xem lại băng mở đầu, lựa chọn, dân số, trả ký ức, 2 kết thúc, ký ức kết tinh,
// xếp hạng, chết -> TÍN HIỆU MẤT -> kết quả, và save chính giữ nguyên cấu trúc.
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const store=new Map(),els=new Map();const noop=()=>{};
const ctx=new Proxy({createRadialGradient:()=>({addColorStop:noop}),createLinearGradient:()=>({addColorStop:noop}),measureText:()=>({width:40}),createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get:(t,k)=>t[k]||noop,set:(t,k,v)=>(t[k]=v,true)});
function mk(id=''){const cls=new Set(),attrs={};const e={id,style:{setProperty:noop,removeProperty:noop},dataset:{},children:[],innerHTML:'',textContent:'',value:'',src:'',onclick:null,disabled:false,offsetWidth:100,parentNode:null,
 classList:{add:(...a)=>a.forEach(x=>cls.add(x)),remove:(...a)=>a.forEach(x=>cls.delete(x)),toggle:(x,f)=>{const on=f===undefined?!cls.has(x):!!f;on?cls.add(x):cls.delete(x);return on},contains:x=>cls.has(x)},
 getContext:()=>ctx,addEventListener:noop,removeEventListener:noop,getAttribute:k=>k in attrs?attrs[k]:null,setAttribute:(k,v)=>{attrs[k]=String(v)},removeAttribute:k=>{delete attrs[k]},
 querySelector:()=>mk(),querySelectorAll:()=>[],closest:()=>null,appendChild:c=>(e.children.push(c),c),insertAdjacentHTML:(p,h)=>{e.innerHTML+=h},before:noop,after:noop,remove:noop,focus:noop,blur:noop,click:()=>e.onclick&&e.onclick(),
 getBoundingClientRect:()=>({left:0,top:0,width:100,height:100,right:100,bottom:100}),play:()=>Promise.resolve(),pause:noop,load:noop};
 Object.defineProperty(e,'className',{get:()=>[...cls].join(' '),set:v=>{cls.clear();String(v).split(/\s+/).filter(Boolean).forEach(x=>cls.add(x))}});return e}
function el(id){if(!els.has(id))els.set(id,mk(id));return els.get(id)}
const body=mk('body');const docListeners={};
const document={getElementById:el,querySelector:()=>mk(),querySelectorAll:()=>[],addEventListener:(t,f)=>{(docListeners[t]=docListeners[t]||[]).push(f)},createElement:()=>mk(),body,documentElement:mk('html'),hidden:false};
const c=vm.createContext({console,document,window:{addEventListener:noop,speechSynthesis:null},navigator:{},localStorage:{getItem:k=>store.has(k)?store.get(k):null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)},Image:class{},requestAnimationFrame:()=>1,cancelAnimationFrame:noop,performance,confirm:()=>true,Math,Date,JSON,setTimeout:()=>0,clearTimeout:noop,setInterval:()=>0,clearInterval:noop,assert,structuredClone});
c.globalThis=c;c.window=c;c.window.addEventListener=noop;
const ORDER=['living','game','contracts25','district25','stages444','ui444','q444-rules','q444-next','q444-frontier','hopdong444','music444','nhac444','bai444','juice444','kyuc444','story444','alpha53','saigon444-data','saigon444','khoi444','dem444-data','dem444','skins444-data','skins444','pho444','interface57','foley59','creatures59','vfx59','reel59','verbs59','tap59','keys59','duy-human24','duy-run24','dung24','linh24','duy24','living-world','street-hub','poses60','impact60','quick60','pixel60','beats61','signal61','thread61','hem62','observe62','score62','touch64','brains64','infection64','meteor64','risks64'];
const html=fs.readFileSync('dist/index.html','utf8');const inPage=[...html.matchAll(/<script src="([^"]+)\.js(?:\?[^"]*)?"><\/script>/g)].map(m=>m[1]);
assert.deepStrictEqual(inPage,ORDER,'index.html script order changed: '+inPage.join(','));
for(const p of ORDER)vm.runInContext(fs.readFileSync('dist/'+p+'.js','utf8'),c,{filename:p+'.js'});
c.__key=k=>{for(const f of docListeners.keydown||[])f({key:k,repeat:false,preventDefault:noop,stopPropagation:noop})};
vm.runInContext(`(()=>{
const S=()=>Q4S.state;
function watchTape(pickChoice){let n=0;while(Q4S.ui.playing()!=null&&n++<400){const ch=Q4S.ui.choice();if(ch){Q4S.ui.choose(pickChoice!=null?pickChoice:ch.def||0);continue}Q4S.ui.next()}assert(Q4S.ui.playing()==null,'tape did not finish');}
function clearRoom(){for(let i=0;i<160&&(Q4.spawns.length||Q4.waves.length||enemies.some(e=>!e.dead)||(boss&&!boss.dead));i++){if(boss){boss.awake=true;if(!boss.dead)hitBoss(9999,false)}for(const e of enemies)if(!e.dead)hitEnemy(e,9999,false);player.inv=9;if(mode==='perk')Q4K.api.choose(0);update(.05)}
 found=Math.max(found,Q4.spec.needC);while(archive.length<Q4.spec.needS)archive.push({name:'TEST',type:'TEST',desc:'test'});kills=Math.max(kills,ldContract.k);update(.03)}
function runContract(c,opt={}){ldContract=c;ldAccepted=false;ldRewarded=false;chosen=opt.main||0;ldGearChoice='medkit';ldDeploy();assert.equal(mode,'play');
 const rooms=Q4.plan.length;for(let k=0;k<rooms;k++){clearRoom();assert(q4StageClear(),'room '+k+' not clear');player.x=EXIT.x;player.y=EXIT.y;
  if(k<rooms-1){const before=Q4.idx;update(.03);if(mode==='perk'){assert(Q4K.pending,'perk offer pending');Q4K.api.choose(0)}assert.equal(Q4.idx,before+1,'no advance')}
  else{assert(ldReady(),'contract not ready');const n0=LD.completed;update(.03);if(mode!=='end')finish(true);assert.equal(LD.completed,n0+1,'contract not completed')}}
 return c}
function board(){
 const pending=Q4S.due();ldBoard(true);
 assert.equal(mode,'board');assert.strictEqual(Q4S.ui.playing(),null,'board must not autoplay');
 assert.equal(Q4S.due(),pending,'board must not resolve the pending chapter');
 return ldOffers
}
function resolveChapter(id,pick=0){
 assert.equal(Q4S.due(),id);board();ldHQ();
 assert.equal(mode,'hq');assert.strictEqual(Q4S.ui.playing(),null,'HQ must not autoplay');
 assert.equal(Q4S.due(),id,'HQ must leave the chapter pending');
 const before=JSON.stringify(LD),pending=JSON.stringify(S());
 assert.strictEqual(Q4S.resolveField(id,2),false,'invalid choice must be rejected');
 assert.equal(JSON.stringify(S()),pending);
 assert.strictEqual(Q4S.resolveField(id,pick),true,'pending chapter resolves exactly once');
 assert.equal(mode,'hq');assert.strictEqual(Q4S.ui.playing(),null);
 assert(S().seen.includes(id));assert.equal(S().lastN,Q4S.nights());
 const resolved=JSON.stringify(S());
 assert.strictEqual(Q4S.resolveField(id,1-pick),false,'cannot revise a resolved chapter');
 assert.equal(JSON.stringify(S()),resolved);
 assert.equal(localStorage.getItem('qt444-story-v1'),resolved,'choice persists immediately');
 assert.equal(JSON.stringify(LD),before,'story resolution must leave campaign progress alone');
}
// ---------- 0. người chơi mới: vào chọn đội trực tiếp, hợp đồng đêm đầu tiên ----------
assert.equal(LD.completed,0);assert.equal(S().base,0);assert.equal(Q4S.due(),-1);
assert.strictEqual(Q4S.resolveField(1,0),false,'cannot unlock a chapter before its night');
assert.equal(S().seen.length,0);
selectHero();assert.equal(mode,'select');assert.equal(Q4S.ui.playing(),null);assert(!S().seen.includes(0));
let offers=board();assert.equal(offers[0].a5,'tut','tutorial first');assert(offers[0].c+offers[0].s+offers[0].k<8,'tutorial = 1 room');
runContract(offers[0]);assert.equal(Q4.plan.length,1);assert(S().flags.tut);assert(S().lost>=2,'crystals counted as lost names');
assert.equal(Q4S.due(),1,'chapter 1 due after first night');
const hp0=Q4J.grade();assert('SABCD'.includes(hp0));
// ---------- 1..6: tiến độ cốt truyện theo đêm ----------
resolveChapter(1);assert(S().flags.anh);
const seenAt={1:1};let night=1,guard=0;
while(!S().flags.cuoi&&guard++<20){
 offers=board();assert(!offers.some(o=>o.a5==='tut'),'tutorial only once');
 let c=offers.find(o=>!o.a5)||offers[0];if(S().seen.includes(3)&&!S().boss){for(const o of offers)if(o.boss){c=o;break}}
 runContract(c,{main:night%3});night++;
 const d=Q4S.due();if(d>0){seenAt[d]=night;resolveChapter(d,d===6?1:0)}
}
assert.deepStrictEqual(Object.keys(seenAt).map(Number),[1,2,3,4,5,6],'chapters in order');
assert(seenAt[2]===2&&seenAt[3]===3&&seenAt[4]>=4&&seenAt[5]>=6&&seenAt[6]>=8,'chapter pacing '+JSON.stringify(seenAt));
assert(S().flags.dem&&S().flags.vang&&S().flags.ten&&S().flags.so&&S().flags.ban&&S().flags.hoi,'flags '+JSON.stringify(S().flags));
assert(!S().flags.giau,'chapter 3 choices are exclusive');assert.equal(S().path,'nho','chose to keep the tape');
console.log('Story pacing: chapters at nights '+JSON.stringify(seenAt)+'; lost '+S().lost+' names, population '+Q4S.pop());
// ---------- trả ký ức: tốn tinh thể, không vượt số đã mất ----------
LD.crystals=3;const r0=S().returned;Q4S.returnMem(5);assert.equal(LD.crystals,0);assert.equal(S().returned,r0+3);assert(S().mem.length>=3);
const saved=JSON.parse(localStorage.getItem('qt444-living-v1'));assert.equal(saved.crystals,0,'crystal spend saved');
// ---------- hợp đồng cuối: chưa đủ ký ức -> KẾT TRẮNG ----------
offers=board();assert.equal(offers[0].a5,'fin','final contract on board');assert(offers[0].boss&&offers[0].zone===1);
runContract(offers[0]);assert.equal(Q4S.due(),7);assert(!Q4S.isGood());resolveChapter(7);assert(S().endings.includes('trang'));assert(!S().flags.finale);
// ---------- trả đủ ký ức, đánh lại -> KẾT ĐEN ----------
// Force the edge case: every previously lost memory returned, fewer than the cap.
S().lost=20;LD.crystals=200;Q4S.returnMem(Q4S.goodNeed());assert(Q4S.isGood(),'good ending ready');
offers=board();assert.equal(offers[0].a5,'fin');runContract(offers[0]);assert.equal(Q4S.due(),7,'final chapter unlocked again');assert(S().lost>20&&Q4S.isGood(),'final mission cannot move an already-earned ending goal');resolveChapter(7);assert(S().endings.includes('den'));
offers=board();assert(!offers.some(o=>o.a5==='tut'||o.a5==='fin'),'no story contract after good ending');
assert(Q4S.pop()<=4444&&Q4S.pop()>4444-S().lost,'population '+Q4S.pop());
console.log('Endings: '+S().endings.join(' + ')+'; returned '+S().returned+'/'+S().lost);
// ---------- ký ức kết tinh ----------
let c=ldMake('S');for(let t=0;t<80&&(c.boss||c.zone>1);t++)c=ldMake('S',t);ldContract=c;ldAccepted=false;chosen=0;ldDeploy();
Q4K.api.offer(null);assert.equal(mode,'perk');const sat=Q4K.api.PERKS.find(p=>p.id==='satnung');Q4K.offer=[sat];const atk=party[active].atk;Q4K.api.choose(0);assert.equal(mode,'play');assert(Math.abs(party[active].atk-atk*1.18)<1e-6,'perk applied');
assert.equal(Q4K.picks.satnung,1);
clearRoom();player.x=EXIT.x;player.y=EXIT.y;update(.03);assert.equal(mode,'perk','perk offer between rooms');__key('1');assert.equal(mode,'play','key 1 picks perk');assert.equal(Q4.idx,1,'advanced after perk');
const picks=Object.values(Q4K.picks).reduce((a,b)=>a+b,0);assert(picks>=2,'two perks picked: '+JSON.stringify(Q4K.picks));
ldContract=ldMake('A');ldAccepted=false;ldDeploy();assert.equal(Object.keys(Q4K.picks).length,0,'perks reset each contract');
for(let i=0;i<300;i++){const r=Q4K.api.roll();assert(r.length>=2&&r.length<=3&&new Set(r).size===r.length,'perk roll');assert(r.every(p=>p.only==null||p.only===active))}
// ---------- chết: TÍN HIỆU MẤT -> màn kết quả + thử lại ----------
mode='play';party[active].hp=1;player.inv=0;player.dash=0;player.z=0;shield=0;hurt(999);assert.equal(mode,'dying');for(let i=0;i<90;i++)draw(i/60);assert.equal(mode,'end','death screen ends in result');
const cc=ldContract,j=Q4J.state;
Object.assign(j,{score:1200,hits:5,rooms:3,maxCombo:4,clean:2,clock:8,duyStep:2,duyLast:7.9,focus:{dead:false},focusT:.3,hintQ:['evo']});
Q4J.retry(cc);assert.equal(mode,'play','retry redeploys');assert.equal(ldContract,cc);
assert.equal(j.rooms,1,'retry counts only its first room');
for(const key of ['score','hits','maxCombo','clean','clock','duyStep','focusT'])assert.equal(j[key],0,'retry resets '+key);
assert.equal(j.duyLast,-9);assert.equal(j.focus,null);assert.equal(j.hintQ.length,0);
// ---------- combat clarity: ordinary crawlers spread, without moving specialists or player ----------
const origin={...player},spot=freeNear(player.x+48,player.y+10);
const mob=(extra={})=>({x:spot.x,y:spot.y,type:'crawler',hp:1000,max:1000,dead:false,stun:0,frozen:0,dir:1,...extra});
const a=mob(),b=mob(),ice=mob({frozen:2}),warn=mob({qWarn:{}}),special=mob({qAI:'pounce'}),fly=mob({type:'fly'}),legacy=mob({ai:true});
enemies=[a,b,ice,warn,special,fly,legacy];boss=null;
for(let i=0;i<20;i++)Q4J.separateCrowd(.05);
assert(dist(a,b)>8,'overlapping ordinary enemies separate');
for(const e of [ice,warn,special,fly,legacy])assert.equal(dist(e,spot),0,'special/frozen/telegraph enemy does not drift');
assert.equal(dist(player,origin),0,'crowd does not move player');
for(const e of [a,b]){assert(clearAt(e.x,e.y,16),'separation respects walls');assert.equal(e.hp,1000)}
const before={x:a.x,y:a.y};mode='pause';Q4J.separateCrowd(.05);assert.equal(dist(a,before),0);mode='play';
enemies=[mob()];const m=enemies[0];m.x=player.x;m.y=player.y;
for(const i of [0,1,2]){active=i;party[i].energy=100;atkCD=0;attack();for(let f=0;f<4;f++)update(.04);assert.equal(j.focus,m,'focus uses nearest target for character '+i);assert(j.focusT>0);draw(4)}
m.dead=true;update(.05);assert.equal(j.focus,null,'dead target clears');
// ---------- quest arrow: do not direct to a locked gate after the nominal quota ----------
found=Math.max(ldContract.c,Q4.spec.needC);while(archive.length<Math.max(ldContract.s,Q4.spec.needS))archive.push({name:'TEST'});
kills=ldContract.k;Q4.spawns=[];Q4.waves=[];enemies=[mob()];U4.pin=null;
assert.equal(u4NavTarget().t,enemies[0],'still points to required last enemy');
assert(u4NavTarget().goal.includes('còn lại'),'explicit remaining wave');
enemies=[];Q4.spawns=[{x:spot.x,y:spot.y}];assert.equal(u4NavTarget().t,null,'do not point to exit while waiting for wave');
Q4.spawns=[];Q4.waves=[];assert.equal(u4NavTarget().t,EXIT,'guide to gate only after room clear');
if(!q4Final())assert.equal(u4NavTarget().label,'Cửa ải');else assert.equal(u4NavTarget().label,'Cổng thoát');
// ---------- save giữ cấu trúc, đọc lại được ----------
const saveKeys=Object.keys(JSON.parse(localStorage.getItem('qt444-living-v1'))).sort();assert.deepStrictEqual(saveKeys,Object.keys(LD_DEFAULT()).sort(),'save schema unchanged');
const back=ldRead(JSON.parse(localStorage.getItem('qt444-living-v1')));assert.equal(back.completed,LD.completed);
const st=JSON.parse(localStorage.getItem('qt444-story-v1'));assert.equal(st.seen.slice().sort().join(','),'1,2,3,4,5,6,7');assert.equal(st.endings.length,2);
Q4S.play(0,null,{replay:true});assert.equal(Q4S.ui.playing(),0);watchTape();
assert.equal(JSON.stringify(st),localStorage.getItem('qt444-story-v1'),'optional prologue replay leaves the story intact');
draw(5);
console.log('PASS alpha5: tutorial, 7 field chapters + choices, optional replay, population, return memories, both endings, perks, grade, death/retry, crowd separation, target focus, locked-gate guidance, stable ending eligibility, save schema');
})()`,c);
// ---------- save cũ / save hỏng không làm sập ----------
for(const raw of ['{"seen":"x","flags":5,"lost":-3,"base":"a"}','not json','{"seen":[0,1,99,1.5],"path":"evil","endings":["den","x"],"lost":12.7}']){
 store.clear();store.set('qt444-story-v1',raw);store.set('qt444-living-v1',JSON.stringify({completed:7,coins:50}));
 const c2=vm.createContext({...c});c2.globalThis=c2;c2.window=c2;
 for(const p of ORDER)vm.runInContext(fs.readFileSync('dist/'+p+'.js','utf8'),c2,{filename:p+'.js'});
 vm.runInContext(`assert(Array.isArray(Q4S.state.seen)&&Q4S.state.seen.every(n=>Number.isInteger(n)&&n<16));assert(['','nho','giao'].includes(Q4S.state.path));assert(Q4S.state.lost>=0);assert.equal(Q4S.state.base,typeof Q4S.state.base==='number'?Q4S.state.base:-1);assert.equal(LD.completed,7);`,c2);
}
console.log('PASS story save tolerates broken/old data; returning players start the story from their current night');
