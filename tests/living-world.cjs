// Tập chiêu · exercise actual in-game skills, reset, exit and save isolation.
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
const progress=()=>new Map([...store].filter(([id])=>id!=='qt444-music-v1')); // Playlist rotation continues.
const pre=progress();
run(`(()=>{
 const P=Q59Tap,Q=Q444Next;
 Q4S.state.seen.push(0); // Match the selector after the introductory tape.
 const before=JSON.stringify(LD),scans=Q.scans().join(',');
 Q.state.crystal=2;Q.state.selected=9;
 const c=ldContract={id:'prior'};ldAccepted=ldRewarded=true;
 assert(!P.active);P.start();assert(!P.active,'only from selector');
 for(let hero=0;hero<3;hero++){
  chosen=hero;selectHero();mountControls();$('tap59start').click();
  assert(P.active&&mode==='play'&&Q4.spec.practice&&!ldContract&&!ldAccepted);
  assert.equal(enemies.length,3);assert.equal(Q.scans().length,4);
  assert.equal(Q.state.selected,0);assert.equal(Q.state.crystal,0);
  assert(enemies.every(e=>clearAt(e.x,e.y,16)&&visible(player,e)));
  assert(targets(player,86).length);assert.equal(charge,100);
  if(hero===0){
   const e=targets(player,86)[0],lead=party[active];
   lead.energy=30;
   support(2);assert.equal(Q59FX.counts().links,1);
   hitEnemy(e,2,false);assert.equal(lead.energy,30);
   hitEnemy(e,2,true);assert.equal(lead.energy,40);
   hitEnemy(e,2,true);assert.equal(lead.energy,40);
   P.regroup();support(2);for(let j=0;j<150;j++)update(.02);
   assert.equal(Q59FX.counts().links,0);P.regroup();
  }
  overload();assert(over>0);
  assert(Q.useSkill(0));if(hero===1)assert(Q.state.ally);
  for(let n=0;n<14;n++){update(1/60);if(n%7===0)draw(n/60)}
  assert(Q.useSkill(1));scan();assert(!Q.record('mom'));
  if(hero===1)assert.equal(Q.state.selected,1);
  if(hero===2)assert.equal(Q.state.crystal,1);
  for(let n=0;n<275;n++)update(1/60);
  assert(!Q.state.ally);assert(!Q.state.cool[0]);assert.equal(party[hero].energy,100);
  $('tap59reset').click();assert(!over&&charge===100);
  assert.equal(Q59FX.counts().effects,0);
  const a=enemies[0];attack();for(let n=0;n<16;n++)update(1/60);assert(a.hp<a.max);assert(P.chain.hits>=1);
  hitEnemy(a,9999);assert(a.dead);
  for(let n=0;n<108;n++)update(1/60);
  assert(enemies[0]!==a&&!enemies[0].dead);
  pause();assert(mode==='pause');$('db0').onclick();assert(mode==='play');
  for(let i=0;i<3;i++){
   const switched=i!==active;$('tap59hero'+i).click();assert.equal(active,i);
   if(switched)assert.equal(Q59FX.counts().effects,0);press('b');
   assert.equal(player.x,480);
   assert(Q.useSkill(0));
   support(supports()[0]);dash();update(.035);draw(.25);
  }
  finish(true);ldComplete(true);finish(false);assert.equal(mode,'play');
  for(const e of enemies)if(!e.dead)hitEnemy(e,9999);
  assert(!Q4J.state.stamp);
  press('c');assert.equal(active,0);
  if(hero===0)$('tap59exit').click();else{pause();$('db1').onclick()}
  assert.equal(mode,'select');assert(!P.active);
  assert.strictEqual(ldContract,c);assert(ldRewarded&&ldAccepted);
  assert.equal(Q.state.selected,9);assert.equal(Q.state.crystal,2);
  assert.equal(Q.scans().join(','),scans);assert.equal(JSON.stringify(LD),before);
 }
})()`);
assert.deepStrictEqual(progress(),pre,'practice must not write campaign or unlocks');
run(`(()=>{
 ldContract=null;ldAccepted=false;ldRewarded=false;
 const contract=Q4DEM.contract();
 ldBrief(contract);ldDeploy();
 assert.equal(mode,'play');assert(Q4.spec.dem);
 assert(!Q59Tap.active&&ldAccepted);assert.equal(Q4.plan.length,3);
 assert(charge<100);assert(!Q444Next.state.ally);
 assert(Q444Next.record('mom'));
})()`);
console.log('PASS tap59 · 3 heroes, 4 loaners, skills, swap, reset, respawn, pause, exit, untouched progress and campaign re-entry');
run(`(()=>{
const L=Q444LivingWorld;assert(L&&Q444StreetHub);
Q4.spec={theme:'sg_hem-khoi-444',sg:'hem-khoi-444',z:0,i:0,n:1,boss:false};
q4Layout(Q4.spec);ldPlaceLocations();ldAccepted=true;ldContract={coins:100};mode='play';
for(const f of Q4.onEnter.slice(-2))f(Q4.spec,0);
assert(L.state.npcs.length>0,'populated district');
const b=L.state.npcs[0];assert.equal(b.solid,false);const p={x:b.x,y:b.y,z:0,life:1,enemy:false};
const prior=ldEventBonus;assert(L.projectile(p));assert.equal(p.life,0);assert.equal(ldEventBonus,prior-3);assert(b.lw.panic>0);
const repeat={...p,life:1};L.projectile(repeat);assert.equal(ldEventBonus,prior-3,'no repeated penalty in contact cooldown');
console.log('PASS living world NPC spawn, non-solid geometry, projectile contact, panic, capped incident cooldown and optional hub module');
})()`);
