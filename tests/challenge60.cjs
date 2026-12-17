// Challenge 6.0 · rank scaling on real deployments with the minimal DOM from tap59.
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
run(`(()=>{
 function deploy(c){
  ldAccepted=false;ldContract=c;chosen=0;ldGearChoice='medkit';ldDeploy();
  assert(ldAccepted&&mode==='play');ldEvent=ldRival=null;
 }
 function spawn(list){
  Q4.waves=[];Q4.spawns=[];enemies=[];q4QueueWave(list);
  for(const s of Q4.spawns)s.t=.005;
  update(.02);assert.equal(enemies.length,list.length);return enemies[0];
 }
 const tutorial=ldRoll('F').find(c=>c.a5==='tut');
 deploy({...tutorial,quick60:true});
 assert.equal(ldContract.rank,'F');assert.equal(Q4.plan.length,1);assert(!boss);
 assert.equal(spawn(['crawler']).hp,31,'beginner HP discount still applies');
 assert.equal(Q4.spec.kill,4);
 LD.completed=1;
 const rows=[];
 for(let i=0;i<7;i++){
  const c=Q4H.make(i);c.mod='thuong';c.boss=false;c.evt='none';
  const reward=[c.xp,c.coins,c.bonus];
  deploy(c);
  const e=spawn(['crawler','bat','spit']),base=Q4H.H.diff[i];
  const hp=Math.round(Math.round(60*base*q4Scale())*(112+4*i)/100);
  assert.equal(e.hp,hp);assert.equal(e.max,hp);assert(e.lwSpawn>0&&e.stun>0);
  Object.assign(e,{atk:1,stun:0,lwSpawn:0,qKind:null});
  const bat=enemies[1];Object.assign(bat,{stun:0,lwSpawn:0,st:'warn',t:.5});
  update(.02);
  assert(Math.abs(e.atk-(1-.02*(106+3*i)/100))<1e-6,'attack cooldown');
  assert(Math.abs(bat.t-.48)<1e-6,'dive warning retained');
  const lead=party[active],before=lead.hp;
  player.inv=0;hurt(20);
  const damage=before-lead.hp;
  assert.equal(damage,Math.round(20*(110+2*i)/100*base));
  hurt(20);assert.equal(before-lead.hp,damage,'hit immunity');
  player.inv=0;shield=1;hurt(20);assert.equal(before-lead.hp,damage,'shield');
  Q4.waves=[['crawler']];update(.02);
  assert.equal(Q4.spawns.length,0,'no early reinforcement before a kill');
  const overlap=i>=5?2:i>=3?1:0;
  for(let left=2;left>=overlap;left--){
   enemies[left].dead=true;update(.02);
   assert.equal(Q4.spawns.length,+(left===overlap),'wave at '+left+' remaining in '+c.rank);
  }
  assert(Q4.spawns[0].t>=.75,'full warning before new wave');
  assert.deepEqual([c.xp,c.coins,c.bonus],reward);
  rows.push([c.rank,hp,damage,overlap]);
 }
 // Story bosses and guardians author HP independently from the usual mobs.
 LD.xp=LD_THRESH[6];Q4S.state.flags.cuoi=true;
 const finale=ldRoll('S').find(c=>c.a5==='fin');
 deploy(finale);q4Enter(2);
 assert.equal(boss.max,Math.round(Math.round(390*1.28)*1.18));
 boss.awake=true;boss.action='warn';boss.timer=.85;
 update(.02);assert(Math.abs(boss.timer-.83)<1e-6,'boss telegraph');
 deploy(Q4B.contract(0));q4Enter(2);
 assert.equal(boss.max,Math.round(Math.round(Math.round(390*1.28)*(Q4B.SONGS[0].hp*q4Scale()))*1.18));
 deploy(Q4DEM.contract());
 assert.equal(ldContract.rank,'A');
 spawn(['crawler','crawler']);Q4.waves=[['dem0']];enemies[0].dead=true;update(.02);
 assert.equal(Q4.spawns.length,0,'guardian waits for full clear');
 enemies[1].dead=true;update(.02);assert.equal(Q4.spawns.length,1);
 Q4.spawns[0].t=.005;update(.02);
 const guardian=enemies.find(e=>e.dem===0);
 assert.equal(guardian.hp,Math.round(Math.round(165*(.95+.12*5))*1.16));
 menu();mode='select';Q59Tap.start();
 assert(Q59Tap.active&&Q4.spec.practice&&!q4Challenge());
 const before=party[active].hp;for(let i=0;i<240;i++)update(1/30);
 assert.equal(party[active].hp,before,'practice remains safe');
 console.log('PASS Challenge 6.0 · rank / crawler HP after one completion / damage per 20 / wave overlap',rows);
})()`);
