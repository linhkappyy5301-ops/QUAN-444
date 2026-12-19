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

vm.runInContext(`
 LD.completed=8;LD.roster75.joined=[0,1,2,3,4,5];
 const defs=QBoss997.defs;
 for(const id of Object.keys(defs)){
  const d=defs[id];ldAccepted=false;ldRewarded=false;QHard991.set(false);
  chosen=0;ldContract={...ldRoll(d.rank)[0],boss:true,boss997:id,song:null,dem:null,a5:null,special:null,do99:null};
  ldAccepted=true;mode='play';reset(ldContract.zone);q4Enter(Q4.plan.length-1);
  assert.equal(boss.boss997,id);assert.equal(boss.name,d.name);
  assert(ldObjective(ldContract).some(o=>o.label==='Hạ '+d.name));
  const b=boss,a=b.ai997;player.x=b.x-80;player.y=b.y;player.z=0;b.awake=true;
  a.dir=1;a.wait=0;const before=Q4B.fx.length;
  QBoss997.tick(b,player,.1);
  assert(Q4B.fx.length>before,id+' warning');assert(Q4B.fx.slice(before).every(f=>f.t>=.7));
  if(id==='ret'){assert(b.hide);assert(QBoss997.verdict(b,player,true,'attack',0));}
  if(id==='nhan'||id==='mieu')assert(QBoss997.verdict(b,player,true,'attack',0));
  if(id==='guong'){assert.equal(QBoss997.verdict(b,player,true,'attack',1),'');assert.equal(QBoss997.verdict(b,player,true,'attack',2),'');assert(QBoss997.verdict(b,player,true,'attack',3));assert.equal(QBoss997.verdict(b,player,true,'skill',4),'')}
  if(id==='tre')assert(Q4B.fx.slice(before).some(f=>f.dur>=2));
  a.state='recover';a.recovery=2;b.hide=false;
  assert.equal(QBoss997.verdict(b,player,true,'attack',5),'');
  const hp=b.hp;hitBoss(12,true);assert(b.hp<hp);
  hitBoss(b.hp*1000,true);assert(b.dead);
  assert(ldObjective(ldContract,true).some(o=>o.label==='Hạ '+d.name&&o.have===1));
  console.log('PASS '+d.name+' spawn, telegraph, weakness, defeat, objective');
 }
 assert(QBoss997.darkRift({theme:'hem'}));assert(!QBoss997.darkRift({theme:'cho'}));assert(!QBoss997.darkRift({theme:'ong'}));
 ldAccepted=false;ldRewarded=false;QHard991.set(true);QHard991.set(false);
 assert.equal(Q98Save.local.getItem('qt444-hiem991'),'off');
 console.log('PASS contextual gate, mode persistence');
`,c);
