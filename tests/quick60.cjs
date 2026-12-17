// One-click F contract, keyboard default, navigation, rewards and tape isolation.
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
for(const p of files){
 if(p==='keys59.js'){
  c.MutationObserver=class{observe(){}};
  document.querySelector=k=>k==='dialog[open]'?null:mk();
 }
 vm.runInContext(fs.readFileSync('dist/'+p,'utf8'),c,{filename:p});
}
for(const b of el('nav57').children){
 b.tagName='BUTTON';b.matches=()=>false;b.getClientRects=()=>[{}];b.scrollIntoView=noop;
}
const key={key:'Enter',preventDefault:noop,stopImmediatePropagation(){this.halt=true}};
const pressEnter=()=>{key.halt=false;for(const f of pageEvents.keydown){f(key);if(key.halt)return}};
assert(c.Q59Keys&&c.Q60Quick);assert.match(el('start').innerHTML,/CHƠI NGAY/);
assert.match(el('story60').innerHTML,/CHỌN ĐỘI/);
assert.match(el('start').innerHTML,/Có lưu/);
const original=run('JSON.stringify(Q4S.state)');
document.visibilityState='visible';
pressEnter();
run(`
 assert.equal(mode,'play');assert(Q60Quick.active);assert(!Q444LivingWorld.state.scene);
 assert.equal(active,0);assert.equal(ldContract.rank,'F');assert.equal(ldContract.a5,'tut');
 assert.equal(Q4.plan.length,1);assert(!Q4K.pending);assert(!Q59Tap.active);
 assert($('titleScreen').classList.contains('hidden'));assert(!U4.expanded);
 assert(!$('guideGo60').hidden);
 assert(!Q444LivingWorld.state.seen.has(Q4.spec.theme));
 const first=ldContract;Q60Quick.launch();assert.equal(ldContract,first);
 $('guideGo60').click();assert(U4.path?.length>0);assert.equal($('guideGo60').textContent,'Dừng');
 $('guideGo60').click();assert(!U4.path);
 for(let i=0;i<4;i++)update(.02);
 assert.equal(LD.completed,0);
`);
assert.equal(run('JSON.stringify(Q4S.state)'),original);
run(`
 menu();assert(!Q60Quick.active);assert($('guideGo60').hidden);assert(!ldAccepted);
 $('start').click();
 assert.equal(mode,'play');assert(!Q444LivingWorld.state.scene);
 for(let i=0;i<160&&(Q4.spawns.length||Q4.waves.length||enemies.some(e=>!e.dead));i++){
  for(const e of enemies)if(!e.dead)hitEnemy(e,9999,false);
  player.inv=8;update(.04)
 }
 found=Q4.spec.needC;while(archive.length<Q4.spec.needS)archive.push({name:'TEST'});
 assert(kills>=ldContract.k);assert(ldReady());assert(q4StageClear());
 player.x=EXIT.x;player.y=EXIT.y;update(.04);
 assert.equal(mode,'end');assert.equal(LD.completed,1);assert(Q4S.flag('tut'));
 assert(!Q4S.state.seen.includes(0));assert.equal(Q4S.ui.playing(),null);
 const savedCoins=LD.coins;assert(savedCoins>0);finish(true);assert.equal(savedCoins,LD.coins);
 menu();chosen=2;U4.touch=true;
 $('start').click();assert(Q60Quick.active&&!Q444LivingWorld.state.scene);
 assert.equal(active,2);assert.equal(ldContract.rank,'F');assert(!ldContract.a5);
 assert.equal(LD.completed,1);assert.equal(LD.coins,savedCoins);
 assert($('notice').textContent.includes('Kéo'));menu();
 // Pending choices or unlocked finale should stay in the player's hands.
 const progress=Q4S.state;
 progress.seen.push(0);progress.path='nho';progress.flags.cuoi=1;
 const savedStory=JSON.stringify(progress),board=ldOffers;
 $('start').click();
 assert(Q60Quick.active&&!ldContract.a5&&!ldContract.boss&&!ldContract.dem);
 assert.strictEqual(ldOffers,board);assert.equal(JSON.stringify(progress),savedStory);menu();
 progress.seen.pop();progress.path='';delete progress.flags.cuoi;
 $('story60').click();assert.equal(mode,'select');assert.equal(Q4S.ui.playing(),null);
 assert.equal(LD.completed,1);assert(!Q4S.state.path);
`);
console.log('PASS quick60 · Enter and click, first tutorial, routing, cancel, paid completion, return, untouched intro and choices');
