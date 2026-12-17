// Combat 6.4 · game scripts in production order with the quick60 DOM harness.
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
const loadedScripts=fs.readFileSync('dist/index.html','utf8');
const files=[...loadedScripts.matchAll(/<script src="([^"]+\.js)(?:\?[^"]*)?"><\/script>/g)].map(x=>x[1]);
assert(files.includes('quick60.js'),'include quick60.js in the page');
const run=s=>vm.runInContext(s,c);
const pageEvents={};
c.addEventListener=(k,f)=>(pageEvents[k]??=[]).push(f);
c.getComputedStyle=()=>({visibility:'visible'});
el('start').innerHTML='THÁM HIỂM';
el('start').after=b=>{els.set(b.id,b);el('nav57').children.push(b)};
el('u4quest').appendChild=b=>els.set(b.id,b);
el('titleScreen').querySelectorAll=()=>el('nav57').children;
el('nav57').children.push(el('start'));
const hooks={};
for(const id of ['q4skill0','q4skill1','u4over','u4attack']){
 hooks[id]={};
 el(id).addEventListener=(type,f)=>(hooks[id][type]??=[]).push(f);
}
c.contact=(id,...events)=>{for(const type of events)for(const f of hooks[id][type]||[])f({type,button:0,detail:1,pointerId:17,preventDefault:noop,stopPropagation:noop})};
for(const p of files){
 if(p==='keys59.js'){
  c.MutationObserver=class{observe(){}};
  document.querySelector=k=>k==='dialog[open]'?null:mk();
 }
 vm.runInContext(fs.readFileSync('dist/'+p,'utf8'),c,{filename:p});
}
c.tap=key=>{for(const type of ['keydown','keyup'])for(const f of docListeners[type])f({key,preventDefault:noop})};
const label=mk();el('u4attack').querySelector=()=>label;c.attackCaption=label;
run(`(()=>{
 u4Bind();
 const R=Q64Risks,Q=Q444Next.state,J=Q4J.state,L=Q444LivingWorld.state;
 const tick=n=>{for(let i=0;i<n;i++)update(1/60)};
 function launch(i,quick=false){
  if(mode!=='menu')menu();
  chosen=i;
  if(quick){Q60Quick.launch();assert(Q60Quick.active)}
  else{ldContract=ldMake('F');ldAccepted=false;ldDeploy()}
  assert.equal(mode,'play');assert.equal(active,i);
  buildings=[];heals=[];crystals=[];specimens=[];L.npcs=[];J.crit=0;
  Q4.spawns=[];Q4.waves=[];boss=ldEvent=ldRival=null;
  Object.assign(player,{x:400,y:380,dx:1,dy:0,inv:90});
  enemies=[{x:430,y:380,type:'crawler',hp:5000,max:5000,dead:false,
   stun:60,frozen:60,marked:0,atk:0,dir:-1,hit:0,phase:0}];
  return party[i];
 }
 const empower=()=>{charge=100;combatHits=4;updateHUD();tap('q')};
 LD.upgrades=[0,0,0];
 let p=launch(0,true),e=enemies[0];
 assert(Q444Next.useSkill(1));assert.equal(p.hp,135);assert(Math.abs(e.max-e.hp-24*1.6)<1e-6);
 tap('q');assert.equal(p.hp,135);assert.equal(over,0);
 p.hp=12;empower();assert.equal(p.hp,12);assert.equal(over,0);assert.equal(charge,100);
 p.hp=135;shield=4;tap('q');assert(over>0);assert.equal(shield,4);
 assert.equal(p.hp,123);tap('q');assert.equal(p.hp,123);assert.equal(p.maxhp,135);
 assert(!Q444Next.useSkill(1));assert.equal(p.hp,123);
 Q.cool[1]=0;enemies=[];assert(!Q444Next.useSkill(0));assert(!Q444Next.useSkill(1));
 assert.equal(p.hp,123);enemies=[e];p.energy=1;assert(!Q444Next.useSkill(1));
 assert.equal(p.hp,123);p.energy=100;p.hp=8;assert(!Q444Next.useSkill(1));
 assert.equal(p.hp,8);assert.equal(p.energy,100);assert.equal(Q.cool[1],0);
 p.hp=9;const prev=e.hp;tap('v');assert.equal(p.hp,1);
 assert(Math.abs(prev-e.hp-24*2.2*1.25)<1e-6);
 assert.equal(J.hits,0);assert.equal(J.roomHits,0);
 p.hp=100;e.x=430;const before=e.hp;tap('r');assert.equal(p.hp,94);
 tick(8);assert(!Q.rush);assert.equal(before-e.hp,78);
 assert.equal(p.hp,94);assert.equal(p.atk,24);
 const base=e.hp;hitEnemy(e,20,false);assert.equal(base-e.hp,20);
 updateHUD();assert.equal($('q4skill1').dataset.blood64,'−8 HP');
 p=launch(0);e=enemies[0];empower();tick(35);tap('j');tick(10);
 assert.equal(e.max-e.hp,54);assert.equal(p.hp,123);
 for(let i=0;i<4;i++){
  over=.001;tick(3);assert.equal(over,0);assert.equal(p.atk,24);
  empower();assert.equal(p.hp,123-12*(i+1));assert.equal(p.atk,24);
 }
 boss={x:450,y:380,hp:500,max:500,dead:false,marked:0};
 hitBoss(20);assert.equal(boss.hp,475);hitBoss(20,false);assert.equal(boss.hp,455);
 console.log('PASS Duy · normal, transformed, shields, casting failures, HP floor, repeated cycles, boss and supports');

 p=launch(0);charge=100;combatHits=4;updateHUD();$('transform').click();assert.equal(p.hp,123);
 contact('q4skill1','pointerdown','click');assert.equal(p.hp,115);
 p=launch(0);charge=100;combatHits=4;contact('u4over','pointerdown','pointerup');assert.equal(p.hp,123);
 contact('q4skill0','click');assert.equal(p.hp,117);
 p=launch(1,true);
 for(let j=0;j<40;j++)updateHUD();
 assert.equal(($('heroStatus').textContent.match(/CHỤP/g)||[]).length,1);
assert.equal(R.ammo,6);enemies=[];tap('j');tap('k');tick(20);
 assert.equal(R.ammo,6);assert.equal(projectiles.length,0);
 tap('j');p.energy=0;tick(9);assert.equal(R.ammo,6);p.energy=100;
 for(let i=0;i<6;i++){
  if(i===0)contact('u4attack','pointerdown','pointerup');else tap('j');assert(L.pending);assert.equal(R.ammo,6-i);
  tick(8);assert.equal(R.ammo,5-i);if(i<5)tick(32);
 }
 assert(R.reload>2.1&&R.reload<=2.2);assert(attackCaption.textContent.startsWith('NẠP'));
 assert($('heroStatus').textContent.includes('NẠP'));
 const wait=R.reload;pause();assert.equal(mode,'pause');assert.equal(R.reload,wait);play();
 tick(50);tap('j');assert(!L.pending);assert.equal(R.ammo,0);assert.equal(atkCD,0);
 const hp=p.hp;tap('e');empower();assert.equal(p.hp,hp);assert.equal(R.ammo,0);
 tick(85);assert.equal(R.ammo,6);assert.equal(R.reload,0);
 tap('j');tick(8);assert.equal(R.ammo,5);assert.equal(p.hp,hp);
 assert.equal(attackCaption.textContent,'CHỤP 5/6');
 p=launch(1);assert.equal(R.ammo,6);support(0);assert.equal(p.hp,115);
 assert.equal(R.ammo,6);assert.equal(enemies[0].max-enemies[0].hp,39);
 console.log('PASS Dũng · contact-only film, cancel, insufficient EN, empty roll, pause, automatic reload, deployment');

 LD.upgrades=[0,0,3];p=launch(2,true);assert.equal(p.maxhp,99);assert.equal(p.hp,99);
 assert.equal(p.atk,38);support(1);assert.equal(R.ammo,6);
 empower();assert.equal(p.hp,99);Q.crystal=1;assert(Q444Next.useSkill(0));assert.equal(p.hp,99);
 p.maxhp+=25;p.atk*=1.18;updateHUD();assert.equal(p.maxhp,124);assert.equal(p.atk,38*1.18);
 p=launch(2);assert.equal(p.maxhp,99);assert.equal(p.atk,38);assert.equal(chars[2].hp,78);
 assert.deepStrictEqual(LD.upgrades,[0,0,3]);
 menu();chosen=0;Q4S.state.seen.push(0);selectHero();Q59Tap.start();assert(Q59Tap.active);
 empower();assert.equal(party[0].hp,135);assert(Q444Next.useSkill(1));assert.equal(party[0].hp,135);
 Q59Tap.swap(1);tap('j');tick(10);assert.equal(R.ammo,5);Q59Tap.regroup();assert.equal(R.ammo,6);
 Q59Tap.swap(2);assert.equal(party[2].hp,99);assert.equal(party[2].atk,38);
 Q59Tap.swap(0);assert.equal(party[0].atk,24);Q59Tap.exit();
 assert.deepStrictEqual(LD.upgrades,[0,0,3]);
 console.log('PASS Linh · base adjustment, upgrades, memory, no stacking, safe practice and hero swap');
})()`);
