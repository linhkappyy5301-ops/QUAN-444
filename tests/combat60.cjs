// Combat 6.0 · execute every shipped script in index order, with the minimal DOM used by tap59.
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
const html=fs.readFileSync('dist/index.html','utf8');
for(const [,p] of html.matchAll(/<script src="([^"]+\.js)(?:\?[^"]*)?"><\/script>/g)){
 if(p==='tap59.js'){
  // Expose the practice-specific controls to the VM's minimal DOM.
  c.MutationObserver=class{constructor(cb){c.mountControls??=cb}observe(){}};
  const original=el('dialog').querySelector;
  el('dialog').querySelector=k=>k==='.selectActions'?el('dialog').innerHTML.includes('selectActions')&&mk():original(k);
  el('enterHero').before=b=>els.set(b.id,b);
  document.getElementById=k=>k==='tap59start'?(els.get(k)||null):el(k);
  el('q4skills').appendChild=b=>els.set(b.id,b);
 }
 vm.runInContext(fs.readFileSync('dist/'+p,'utf8'),c,{filename:p});
}
c.press=key=>docListeners.keydown.forEach(f=>f({key,preventDefault:noop}));
const run=s=>vm.runInContext(s,c);
c.release=key=>docListeners.keyup.forEach(f=>f({key,preventDefault:noop}));
run(`(()=>{
 const L=Q444LivingWorld, j=Q4J.state, P=Q59Tap;
 const tap=key=>{press(key);release(key)};
 const tick=(frames,hz=60)=>{for(let i=0;i<frames;i++)update(1/hz)};
 // Use a real deployed contract and a still target so movement, RNG and waves
 // cannot influence hit timing. The actual damage, AI, hit stop and HUD run.
 function setup(){
  ldContract=ldMake('F');ldContract.coins=100;ldAccepted=false;chosen=0;ldDeploy();
  assert.equal(mode,'play');assert(!P.active);
  Q4.spawns=[];Q4.waves=[];boss=null;ldEvent=ldRival=null;L.state.npcs=[];
  buildings=[];crystals=[];specimens=[];heals=[];
  Object.assign(player,{x:400,y:380,dx:1,dy:0,face:1,inv:60});
  const target={x:450,y:380,type:'crawler',hp:5000,max:5000,dead:false,
    stun:0,frozen:60,marked:0,atk:0,dir:-1,hit:0,phase:0};
  // Ordinary attacks refresh stun so keep this target close enough for every hit.
  enemies=[target];return target;
 }
 function civilian(x){
  const n={x,y:380,w:10,d:5,h:66,solid:false,kind:'lwNPC',
   lw:{actor:Q444_SAIGON_PACK.actors[0],homeX:x,homeY:380,role:'vendor',phase:0,panic:0,contact:0}};
  L.state.npcs.push(n);return n;
 }
 for(const hz of [30,60]){
  let target=setup();
  tap('j');assert(L.state.pending,'tap starts wind-up');assert.equal(target.hp,target.max);
  assert.equal(j.focus,target,'focus starts before contact');
  const frames=Math.ceil(3*hz/24);tick(frames-1,hz);
  assert.equal(target.hp,target.max,'no damage before frame 3/24');
  const before=L.attackPose(player);assert(before.progress<.35);
  tick(1,hz);assert(target.hp<target.max,'first contact at 3/24');
  assert(!L.state.pending);assert(L.attackPose(player).progress>=.35,'pose does not rewind at contact');
  const hp=target.hp;tick(hz,hz);
  assert.equal(target.hp,hp,'tap deals damage once');assert.equal(L.attackPose(player),null);

  target=setup();press('j');const steps=[],moments=[];
  for(let i=1;i<=hz*2.4&&steps.length<4;i++){
   const hp=target.hp;tick(1,hz);
   if(target.hp<hp){steps.push(j.duyStep);moments.push(i);
    assert.equal(L.attackPose(player).step,j.duyStep);
    assert(L.attackPose(player).progress>=.35);
   }
  }
  release('j');assert.deepStrictEqual(steps,[0,1,2,0],'hold cycles all three attacks at '+hz+'Hz');
  const after=target.hp;tick(hz,hz);assert.equal(target.hp,after,'release must not buffer another held attack');
  console.log('PASS '+hz+' Hz · contact frames '+moments.join(', ')+' · combo '+steps.join(', '));

  target=setup();tap('j');tick(frames,hz);
  for(let n=0;n<hz&&atkCD>.10;n++)tick(1,hz);
  assert(atkCD>0&&atkCD<=.10);tap('j');tick(hz,hz);
  assert.equal(j.duyStep,1,'a late tap is buffered exactly once');
 }
 let target=setup();tap('j');tap('k');tick(28);
 assert.equal(target.hp,target.max,'dash cancels queued attack');assert(!L.state.pending);
 target=setup();tap('j');assert(Q444Next.useSkill(1));const hp=target.hp;assert(hp<target.max);
 tick(36);assert.equal(target.hp,hp,'successful cast cancels queued attack');
 assert(!L.state.pending);
 target=setup();Q444Next.state.cool[1]=2;tap('j');assert(!Q444Next.useSkill(1));tick(10);
 assert(target.hp<target.max,'failed cast does not eat queued attack');
 target=setup();const back=civilian(370);tap('j');tick(10);
 assert.equal(L.state.penalty,0,'a civilian behind the strike is safe');assert.equal(back.lw.contact,0);
 assert(target.hp<target.max);
 setup();enemies=[];const front=civilian(432);tap('j');tick(10);
 assert.equal(L.state.penalty,3,'forward contact is penalized');assert.equal(ldEventBonus,-3);
 assert(front.lw.panic>0&&front.lw.contact>0);
 setup();enemies=[];civilian(432);tap('j');party[0].energy=0;tick(12);
 assert.equal(atkCD,0);assert.equal(ldEventBonus,0,'no civilian penalty on an aborted attack');
 assert(!L.state.pending);
 Q4S.state.seen.push(0);ldAccepted=false;selectHero();P.start();assert(P.active);
 tap('j');P.regroup();tick(12);assert.equal(P.chain.hits,0,'regroup cancels wind-up');
 tap('j');P.swap(1);tick(20);assert.equal(P.chain.hits,0,'hero swap cancels wind-up');P.exit();
 console.log('PASS single taps, late buffer, dash and skill priority, civilian safety, regroup and swap');
})()`);
