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
const ORDER=['living','game','contracts25','district25','stages444','ui444','q444-rules','q444-next','q444-frontier','hopdong444','music444','nhac444','bai444','juice444','kyuc444','story444','alpha53','saigon444-data','saigon444','khoi444','dem444-data','dem444','skins444-data','skins444','pho444','interface57','foley59','creatures59','vfx59','reel59','verbs59','tap59','keys59','duy-human24','duy-run24','dung24','linh24','duy24','living-world','street-hub','poses60','impact60','quick60','pixel60','beats61','signal61','thread61','hem62','observe62','score62','touch64','brains64','infection64','meteor64','risks64'];
const html=fs.readFileSync('dist/index.html','utf8');const inPage=[...html.matchAll(/<script src="([^"]+)\.js(?:\?[^"]*)?"><\/script>/g)].map(m=>m[1]);
assert.deepStrictEqual(inPage,ORDER,'index.html script order changed: '+inPage.join(','));
assert(html.includes('href="bai444.css"'),'bai444.css linked');
const initialGlobals={...c};
function reloadBook(){
 const fresh=vm.createContext({...initialGlobals});
 fresh.globalThis=fresh.window=fresh;
 for(const p of ORDER)vm.runInContext(fs.readFileSync('dist/'+p+'.js','utf8'),fresh,{filename:p+'.js'});
 return JSON.parse(JSON.stringify(fresh.Q4DEM.book));
}
for(const p of ORDER)vm.runInContext(fs.readFileSync('dist/'+p+'.js','utf8'),c,{filename:p+'.js'});
vm.runInContext(`(()=>{
// 5.7 · Switching art cannot move the collision object, drain energy or change damage.
assert.deepStrictEqual(chars.map(c=>c.height).join(','),'1m72,1m60,1m65');
assert(q444SpriteH('human-idle')>q444SpriteH('linh-new')&&q444SpriteH('linh-new')>q444SpriteH('dung-new'));
const drawImageBefore=ctx.drawImage;
// The new 24 Hz rig paints Duy through a cached canvas. Exercise it, then
// simulate a missing 2D context to test the four-cell fallback independently.
const rig=globalThis.Duy24,clock=Q4J.state.clock;
const actor24={x:0,y:20,ground:true,face:1,attack:0};
const blits=[];
ctx.drawImage=(im,...args)=>{if(im.width===464&&im.height===320)blits.push(im)};
for(let i=0;i<30;i++){
 Q4J.state.clock=i/24;actor24.x=2*i;
 const before=JSON.stringify(actor24);
 actor57(0,actor24,i/24,[55,70],'human-run',72,true,1,true);
 assert.equal(JSON.stringify(actor24),before);
}
assert.equal(blits.length,30,'24 Hz rig must render each sample');
assert.equal(new Set(blits).size,1,'reuse the actor canvas');
Q4J.state.clock=clock;globalThis.Duy24=undefined;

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
ctx.drawImage=drawImageBefore;globalThis.Duy24=rig;
// 5.7.1 Cosmetic pairs: every source rectangle fits a single atlas, four human run steps,
// all monster actions, saved selection, and a renderer that never mutates gameplay.
assert.equal(Q444Skins.current,'original');
assert(!Q444Skins.set('invalid'));
for(const [id,forms] of Object.entries(Q444_SKIN_DATA)){
 assert(Q444Skins.set(id));assert.equal(localStorage.getItem('q444-skin-v1'),id);
 for(const [form,rects] of Object.entries(forms)){
  assert.equal(rects.length,form==='human'?9:4);
  assert(fs.existsSync('dist/assets/skins/'+id+'-'+form+'.webp'));
  const columns=form==='human'?3:2,cell=840/columns;
  rects.forEach(([x,y,w,h],i)=>{
   assert(w>0&&h>0&&x>=i%columns*cell&&x+w<=(i%columns+1)*cell&&y>=Math.floor(i/columns)*cell&&y+h<=(Math.floor(i/columns)+1)*cell);
  });
 }
 assert.equal(new Set([0,.25,.5,.75].map(t=>Q444Skins.frame(false,'run',t))).size,4);
 assert.equal(new Set(['idle','run','attack','jump'].map(m=>Q444Skins.frame(true,m,0))).size,4);
 const actor={x:0,y:0,face:-1,attack:0,ground:true},before=JSON.stringify(actor);
 Image.prototype.complete=true;
 const sources=[];
 ctx.drawImage=im=>{if(im.src)sources.push(im.src)};
 actor57(0,actor,0,[30,40],'human-idle',75,false,1,true);
 actor57(0,actor,1,[30,40],'duy-idle',84,false,1,true);
 assert.equal(JSON.stringify(actor),before);
 assert.deepStrictEqual(sources,['assets/skins/'+id+'-human.webp','assets/skins/'+id+'-quai.webp']);
 ctx.drawImage=drawImageBefore;delete Image.prototype.complete;
}
Q444Skins.set('original');
// 5.7.2 Linh keeps her own selection and uses the appropriate form in the native renderer.
assert.equal(Q444Skins.currentLinh,'original');
assert(!Q444Skins.setLinh('invalid'));
for(const [id,forms] of Object.entries(Q444_LINH_SKIN_DATA)){
 assert(Q444Skins.setLinh(id));assert.equal(localStorage.getItem('q444-skin-linh-v1'),id);
 assert.equal(Q444Skins.current,'original');
 assert(fs.existsSync('dist/assets/skins/'+id+'.webp'));
 for(const [form,rects] of Object.entries(forms)){
  assert.equal(rects.length,4);
  rects.forEach(([x,y,w,h],i)=>assert(w>0&&h>0&&x>=i*300&&x+w<=(i+1)*300&&y>=(form==='elf'?300:0)&&y+h<=(form==='elf'?600:300)));
 }
 const actor={x:0,y:0,face:-1,attack:0,ground:true},before=JSON.stringify(actor);
 Image.prototype.complete=true;
 const sources=[];ctx.drawImage=(im,x,y)=>sources.push([im.src,x,y]);
 actor57(2,actor,0,[30,40],'linh-new',72,false,1,true);
 actor57(2,actor,1,[30,40],'linh-evo',82,false,1,true);
 assert.equal(JSON.stringify(actor),before);
 assert.equal(sources[0][0],'assets/skins/'+id+'.webp');
 assert.equal(sources[1][0],sources[0][0]);assert(sources[0][2]<300&&sources[1][2]>=300);
 ctx.drawImage=drawImageBefore;delete Image.prototype.complete;
}
assert.notEqual(Q444Skins.linFrame('run',0),Q444Skins.linFrame('run',.5));
assert.equal(Q444Skins.linFrame('attack',0),3);
Q444Skins.setLinh('original');
assert(!fs.readFileSync('dist/alpha53.js','utf8').includes('setInterval('),'no active gallery timer');


const D=Q4DEM;
assert.equal(D.maps.length,3);
assert.strictEqual(D.contract().title,'Nhiễu sóng');
D.maps.forEach((m,i)=>assert(fs.existsSync('dist/'+Q4Street.vista(i))));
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
  U4.pin=-1;assert.strictEqual(u4NavTarget().t,b);U4.pin=null;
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
// In the actual world draw queue, an assist is the only reason to render
// a second team member. The assisted character disappears on expiry.
const renderActor=actor57;
const seenTeam=[];
actor57=function(i,...rest){seenTeam.push(i);return renderActor(i,...rest)};
function teamAt(t){seenTeam.length=0;draw(t);return seenTeam.slice().sort().join(',')}
const oldAid=LD.aid;
LD.aid=true; // An old save with automatic backup enabled may still exist.
for(let leader=0;leader<3;leader++){
 chosen=leader;ldContract=null;ldAccepted=false;ldRewarded=false;
 ldBrief(D.contract());ldDeploy();
 for(let t=0;t<7;t++)update(.05);
 assert.equal(teamAt(.35),String(leader),'solo exploration');
 enemies.push(q4Enemy('crawler',player.x+45,player.y,0));
 player.inv=1;update(.05);
 assert.equal(summons.length,0,'nearby threat must wait for an assist command');
 assert.equal(teamAt(.4),String(leader),'solo until manual assist');
 const ally=(leader+1)%3;
 support(ally);assert.equal(summons.length,1);
 assert.equal(teamAt(.45),[leader,ally].sort().join(','),'one active assist');
 for(let t=0;t<32;t++){player.inv=1;update(.05)}
 assert.equal(summons.length,0);
 assert.equal(teamAt(2),String(leader),'solo after assist');
}
actor57=renderActor;LD.aid=oldAid;
console.log('PASS dem444: three solo leads, each temporary assist appears and expires.');
assert.equal(D.book.ends,7);assert.equal(D.book.scans,7);
console.log('PASS dem444: 6 contracts, 18 reachable XYZ stages, three heroes, three guardians and endings, one payout per run.');
})()`,c);

assert.deepStrictEqual(reloadBook(),{scans:7,ends:7});
store.set('qt444-dem-v1',JSON.stringify({scans:3,ends:7}));
store.delete('qt444-nhieusong-v1');
assert.deepStrictEqual(reloadBook(),{scans:3,ends:0});
store.set('qt444-nhieusong-v1','bad');
assert.deepStrictEqual(reloadBook(),{scans:3,ends:0});
console.log('PASS dem444: reload and migration preserve scans, separate endings.');
