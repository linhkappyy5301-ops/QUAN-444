// node tests/combat992.cjs · No browser, network or player save required.
// This exercises the actual combat logic. The browser test skill992.html
// separately exercises the menu and wallet against the same page.
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const base=path.resolve(__dirname,'..');
const store=new Map(),els=new Map(),noop=()=>{};
const pixels=(w,h)=>({data:new Uint8ClampedArray(w*h*4)});
const gradient=()=>({addColorStop:noop});
const ctx=new Proxy({
 createRadialGradient:gradient,createLinearGradient:gradient,measureText:()=>({width:40}),
 createImageData:pixels,getImageData:(x,y,w,h)=>pixels(w,h)
},{get:(t,k)=>t[k]||noop,set:(t,k,v)=>(t[k]=v,true)});
function mk(id=''){
 const cls=new Set(),attrs={};
 const el={
  id,showModal:noop,close:noop,firstElementChild:null,cloneNode:()=>mk(),append:noop,
  matches:()=>false,removeEventListener:noop,insertBefore:noop,contains:()=>false,
  replaceChildren:noop,style:{setProperty:noop,removeProperty:noop},dataset:{},children:[],
  innerHTML:'',textContent:'',value:'',src:'',onclick:null,disabled:false,offsetWidth:100,parentNode:null,
  classList:{
   add:(...a)=>a.forEach(x=>cls.add(x)),remove:(...a)=>a.forEach(x=>cls.delete(x)),
   toggle:(x,f)=>{const on=f===undefined?!cls.has(x):!!f;on?cls.add(x):cls.delete(x);return on},
   contains:x=>cls.has(x)
  },
  getContext:()=>ctx,addEventListener:noop,getAttribute:k=>k in attrs?attrs[k]:null,
  setAttribute:(k,v)=>{attrs[k]=String(v)},removeAttribute:k=>{delete attrs[k]},
  querySelector:()=>mk(),querySelectorAll:()=>[],closest:()=>null,
  appendChild:c=>(el.children.push(c),c),insertAdjacentHTML:(p,h)=>{el.innerHTML+=h},
  before:noop,after:noop,remove:noop,focus:noop,blur:noop,click:()=>el.onclick?.(),
  getBoundingClientRect:()=>({left:0,top:0,width:100,height:100,right:100,bottom:100}),play:()=>Promise.resolve(),
  pause:noop,load:noop
 };
 Object.defineProperty(el,'className',{get:()=>[...cls].join(' '),set:v=>{
  cls.clear();String(v).split(/\s+/).filter(Boolean).forEach(x=>cls.add(x));
 }});
 return el;
}
const document={
 baseURI:'https://example.test/choi/',head:mk('head'),body:mk('body'),documentElement:mk('html'),
 removeEventListener:noop,createElementNS:()=>mk(),createTextNode:()=>mk(),createDocumentFragment:()=>mk(),
 fonts:{ready:Promise.resolve()},getElementById(id){if(!els.has(id))els.set(id,mk(id));return els.get(id)},
 querySelector:()=>mk(),querySelectorAll:()=>[],addEventListener:noop,createElement:()=>mk(),hidden:false
};
const storage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)};
const c=vm.createContext({
 console,document,navigator:{userAgent:'',maxTouchPoints:0},localStorage:storage,sessionStorage:storage,
 Image:class{decode(){return Promise.resolve()}},requestAnimationFrame:()=>1,cancelAnimationFrame:noop,
 performance,confirm:()=>true,setTimeout:()=>0,clearTimeout:noop,setInterval:()=>0,clearInterval:noop,
 assert,structuredClone,location:new URL('https://example.test/?khach=1'),
 matchMedia:()=>({matches:false,addEventListener:noop}),addEventListener:noop,removeEventListener:noop,
 devicePixelRatio:1,URL,URLSearchParams,innerWidth:1080,innerHeight:660,getComputedStyle:()=>({getPropertyValue:()=>''}),
 MutationObserver:class{observe(){} disconnect(){}},CanvasRenderingContext2D:class{},Path2D:class{},screen:{},
 TextDecoder,TextEncoder,btoa,atob,Audio:class{},Element:class{},HTMLElement:class{},queueMicrotask:noop
});
c.window=c;c.globalThis=c;
// Deterministic room geometry, reward rolls and critical hits.
vm.runInContext('let testSeed992=812;Math.random=()=>((testSeed992=(Math.imul(testSeed992,1664525)+1013904223)>>>0)/4294967296)',c);
const page=fs.readFileSync(path.join(base,'index.html'),'utf8');
const files=[...page.matchAll(/<script src="([^"?]+\.js)/g)].map(m=>m[1]);
assert(files.includes('nhanh992.js'));
for(const file of files){
 vm.runInContext(fs.readFileSync(path.join(base,'choi',file),'utf8'),c,{filename:file});
}
function run(){
 const tree=QBranch992.trees;
 assert.equal(tree.length,6);
 for(const hero of tree){
  assert.equal(hero.length,5);
  for(const row of hero){
   assert.equal(row.length,2);
   for(const item of row)assert(item.name&&item.name.length<=19&&item.desc&&item.desc.length<=90);
  }
 }
 // Load paid ranks and branch picks through the game's own save adapter.
 function choose(i,side){
  const picks=Array.from({length:6},()=>Array(5).fill(-1));
  picks[i]=Array.isArray(side)?side:Array(5).fill(side);
  Q98Save.local.setItem(Q78Phong.KEY,JSON.stringify({v:1,lv:Array(6).fill(5),picks}));
  Q78Phong.reload();
  assert.equal(Q78Phong.choice(i,0),picks[i][0]);
 }
 LD.roster75.joined=[0,1,2,3,4,5];
 LD.missions82.second=Array(6).fill(true);LD.completed=10;
 const q=Q444Next.state,clearOld=clearAt,visibleOld=visible,moveOld=moveO;
 function start(i,hard=false){
  clearAt=clearOld;visible=visibleOld;moveO=moveOld;
  ldAccepted=false;ldRewarded=false;assert(QHard991.set(hard));
  chosen=i;ldContract={...ldRoll('F')[0],mod:'thuong',evt:'none',risk68:0};
  ldAccepted=true;mode='play';reset(0);
  assert.equal(active,i);
  // Clear a test lane only after generating the native map.
  Object.assign(player,{x:300,y:300,inv:0});
  buildings=[];visible=()=>true;clearAt=()=>true;moveO=(p,dx,dy)=>{p.x+=dx;p.y+=dy};
  enemies=[];boss=null;mute=true;
  Q4J.state.crit=0;Q4J.state.fin=false;Q4J.state.hitstop=0;
  return party[i];
 }
 function mob(hp=100,x=32){
  const e=Object.assign(q4Enemy('crawler',player.x+x,player.y,0),{lwSpawn:0,hp,max:hp,stun:10});
  enemies.push(e);return e;
 }
 function use(n){assert(Q444Next.useSkill(n),'cast '+n)}
 for(const hard of [false,true]){
  choose(0,[1,0,0,0,0]);
  const p=start(0,hard);p.hp=35;
  const e=mob(.01);use(0);assert(q.rush);update(.03);
  // 9.9.9d: Hút Hồn hồi 5% máu tối đa cho mỗi địch Duy tự hạ.
  const kill=p.maxhp*.05;
  assert(e.dead&&Math.abs(p.hp-(35+kill))<1e-6,'U must heal on delayed contact');
  const a=mob(.01),b=mob(.01);use(1);for(let i=0;i<30;i++){heals.length=0;update(.02)} // 9.9.9: Giáng Trảo chạm đất sau 0,42 giây
  assert(a.dead&&b.dead&&p.hp>=35+3*kill-1e-6,'I must heal once per victim');
  {const hp=p.hp;assert(!Q444Next.useSkill(1)&&p.hp===hp,'failed skill must not heal');}
  const h=start(0,hard);h.hp=21;
  const assist=mob(.01);use(0);hitEnemy(assist,100,false);update(.02);
  assert.equal(h.hp,21,'support kill during U');
  const other=mob(.01);q.cool[0]=0;use(0);hitEnemy(other,100,true);update(.02);
  assert(Math.abs(h.hp-(21+h.maxhp*.05))<1e-6,'Hút Hồn: mọi địch Duy tự hạ đều hồi máu');h.hp=21;
  mob(.01);q.cool[0]=0;use(0);active=1;party[1].hp=30;update(.02);
  assert(h.hp===21&&party[1].hp===30,'cannot transfer heal to another hero');
  const training=start(0,hard);training.hp=12;mob(.01);Q4.spec.practice=true;use(1);for(let i=0;i<30;i++){heals.length=0;update(.02)}
  assert.equal(training.hp,12,'skip practice');
  start(0,hard);const target=mob(100,195);
  attack();assert.equal(Q444LivingWorld.state.pending?.stride,138);
  for(let i=0;i<10;i++)update(.025);
  assert(player.x>400&&target.hp<target.max,'extended approach must land');
  assert.equal(target.max,100*QHard991.multiplier);
  choose(0,[0,1,1,1,1]);
  const guard=start(0,hard);guard.hp=40;mob(.01);use(1);
  assert(Math.abs(q.cool[1]-3.5)<1e-9,'I cooldown (Chớp Nhoáng −30%)');for(let i=0;i<30;i++){heals.length=0;update(.02)}
  assert.equal(guard.hp,40,'other side must suppress healing');
  console.log('PASS Duy J, U and I at ×'+QHard991.multiplier);
 }
 for(let i=1;i<6;i++)for(const k of [0,1]){
  choose(i,k);
  const p=start(i);p.hp=40;
  const e=mob(5000);e.marked=4;
  if(i===1){
   Q444Next.record('mom');scanCD=0;scan();
   assert((k&&player.inv>0)||(!k&&scanCD>0&&scanCD<.8));
  }
  if(i===5){
   for(let m=0;m<3;m++){Q72Duo.fire(5,12);Q72Duo.collide(projectiles.pop(),e)}
   assert.equal(QGhost.marks,3);
  }
  if(i===4){Q72Duo.fire(4,20);Q72Duo.collide(projectiles.pop(),e);assert(e.curse72>0)}
  use(0);
  if(i===1){
   assert.equal(q.ally.left,k?10:14);if(k)assert.equal(shield,3);
   const energy=p.energy;hitEnemy(e,2);if(k)assert.equal(p.energy,Math.min(100,energy+4));
   hitEnemy(e,10000);if(k)assert.equal(p.hp,50);
  }
  if(i===2){
   assert(Math.abs(p.hp-(k?40:40+p.maxhp*.1))<1e-6,'Suối Ngọc hồi 10% máu');
   const cd=q.cool[0];e.frozen=0;
   for(let n=0;n<3;n++)hitEnemy(e,2);
   if(k)assert(Math.abs(q.cool[0]-cd+1.8)<1e-6);
   else assert.equal(e.frozen,1.5);
   {const hp=p.hp;use(1);assert.equal(p.hp,hp,'free crystal switch');}
  }
  if(i===3){assert.equal(p.energy,k?78:90);use(1);if(k)assert.equal(player.inv,1.5)}
  if(i===4){assert.equal(p.hp,k?52:40);if(!k)assert(q.cool[0]<7);use(1);assert(Q72Duo.ally)}
  if(i===5){use(1);if(k){assert.equal(shield,4);assert.equal(p.hp,58)}}
 }
 console.log('PASS 60 skill definitions and both loadout directions on six heroes');
}
if(require.main!==module)module.exports=c;
else vm.runInContext('('+run.toString()+')()',c,{filename:'combat992',timeout:15000});
