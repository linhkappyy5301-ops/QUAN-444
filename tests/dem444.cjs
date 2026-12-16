// End-to-end district simulation using the same mock canvas / DOM as saigon444.cjs.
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
const c=vm.createContext({console,document,window:{addEventListener:noop,speechSynthesis:null},navigator:{},localStorage:{getItem:k=>store.has(k)?store.get(k):null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)},Image:class{set src(v){this._s=v;this.naturalWidth=192;this.naturalHeight=192;if(this.onload)this.onload()}get src(){return this._s}},requestAnimationFrame:()=>1,cancelAnimationFrame:noop,performance,confirm:()=>true,Math,Date,JSON,setTimeout:()=>0,clearTimeout:noop,setInterval:()=>0,clearInterval:noop,assert,structuredClone});
c.globalThis=c;c.window=c;c.window.addEventListener=noop;c.fs=fs;
const ORDER=['living','game','contracts25','district25','stages444','ui444','q444-rules','q444-next','q444-frontier','hopdong444','music444','nhac444','bai444','juice444','kyuc444','story444','alpha53','saigon444-data','saigon444','khoi444','dem444-data','dem444','interface57'];
const html=fs.readFileSync('dist/index.html','utf8');const inPage=[...html.matchAll(/<script src="([^"]+)\.js"><\/script>/g)].map(m=>m[1]);
assert.deepStrictEqual(inPage,ORDER,'index.html script order changed: '+inPage.join(','));
assert(html.includes('href="bai444.css"'),'bai444.css linked');
for(const p of ORDER)vm.runInContext(fs.readFileSync('dist/'+p+'.js','utf8'),c,{filename:p+'.js'});
vm.runInContext(`(()=>{
// 5.7 · Switching art cannot move the collision object, drain energy or change damage.
assert.deepStrictEqual(chars.map(c=>c.height).join(','),'1m72,1m60,1m65');
assert(q444SpriteH('human-idle')>q444SpriteH('linh-new')&&q444SpriteH('linh-new')>q444SpriteH('dung-new'));
const drawImageBefore=ctx.drawImage;
for(const [i,a] of atlases57.entries()){
 const o={x:0,y:20,ground:true,face:1,attack:0};
 const frames=new Set();
 const oldReady=a.run.complete;
 a.run.complete=true;
 ctx.drawImage=(sheet,x,y)=>{if(sheet===a.run)frames.add(x+','+y)};
 for(let n=0;n<45;n++){
  o.x=n*2;const before=JSON.stringify(o);
  actor57(i,o,n/60,[55,70],i?chars[i].normal:'human-run',72,true,1,true);
  assert.equal(JSON.stringify(o),before,'draw must not change physics');
 }
 assert.equal(frames.size,4,'four distinct steps in each cycle');
 a.run.complete=oldReady;
}
ctx.drawImage=drawImageBefore;
assert(!fs.readFileSync('dist/alpha53.js','utf8').includes('setInterval('),'no active gallery timer');


const D=Q4DEM;
assert.equal(D.maps.length,3);
for(let run=0;run<6;run++){
 const order=D.contract();ldContract=null;ldAccepted=false;ldRewarded=false;chosen=run%3;ldGearChoice='medkit';ldBrief(order);ldDeploy();
 assert.equal(Q4.plan.length,3);assert.equal(mode,'play');
 const pre=LD.completed;
 for(let i=0;i<3;i++){
  const m=D.maps[i];
  assert.equal(Q4.idx,i);assert.equal(Q4.spec.sg,m.id);assert.equal(stage,i===1?1:0);
  assert.equal(buildings.filter(b=>b.kind==='sg').length,m.buildings.length);
  assert(buildings.some(b=>b.kind==='sg'&&Q4KHOI.SG3D[b.sgId]),'volumetric buildings');
  assert(q4Reach([EXIT,...crystals,...heals,...specimens,...m.npcs].map(v=>[v.x,v.y])),'all paths');
  const b=buildings.find(n=>n.record===i);
  function move(p){Object.assign(player,{x:p.x,y:p.y,z:0,inv:0,dash:0})}
  if(run%3!==0){
   move(b);for(const sp of specimens)if(dist(player,sp)<130)move(sp);
   scanCD=0;scan();if(mode==='play'){move(b);scanCD=0;scan()}
   assert.equal(mode,'demTalk');$('db0').onclick();assert(D.state.bits&(1<<i));
  }
  assert(!q4StageClear());draw(.1);
  for(let t=0;t<170&&Q4.spawns.length;t++)update(.05);
  assert.equal(enemies.length,2);
  for(const e of [...enemies])hitEnemy(e,5000);
  for(let t=0;t<200&&!enemies.some(e=>e.dem===i);t++)update(.05);
  const elite=enemies.find(e=>e.dem===i);assert(elite&&!elite.dead,'guardian');
  move({x:489,y:431});Object.assign(elite,{x:650,y:431,st:'track',cool:0,stun:0});
  let states=new Set();
  for(let t=0;t<150;t++){player.inv=1; q4AI(elite,player,.025);states.add(elite.st);if(t%7===0)draw(t/40)}
  assert(states.has('aim'));if(!i)assert(states.has('rewind'));
  if(i===2)assert(projectiles.some(b=>b.debt));
  move(elite);scanCD=0;scan();assert(D.book.scans&(1<<i));
  if(mode==='demTalk')$('db0').onclick();
  hitEnemy(elite,10000);projectiles=[];
  for(const sp of specimens)if(!sp.got){move(sp);scanCD=0;scan();assert(sp.got, JSON.stringify({mode,rank:run,i,sp,scanCD}))}
  for(const cr of crystals){move(cr);collect()}
  assert(q4StageClear(),'gate '+i+' open');move(EXIT);collect();
  if(i<2){if(mode==='perk')$('a5pick0').onclick();assert.equal(Q4.idx,i+1)}
 }
 assert.equal(mode,'demEnd');$('db'+(run%3===1?2:0)).onclick();assert.equal(mode,'demReceipt');
 $('db0').onclick();assert.equal(LD.completed,pre+1);assert(ldRewarded);
 const coins=LD.coins;finish(true);assert.equal(LD.coins,coins);
 assert.equal(Object.keys(Q4SG.MAPS).length,2);
}
assert.equal(D.book.ends,7);assert.equal(D.book.scans,7);
console.log('PASS dem444: 6 contracts, 18 reachable XYZ stages, three heroes, three guardians and endings, one payout per run.');
})()`,c);
