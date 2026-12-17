// Alpha 5.4 SÀI GÒN DỊ THỂ: 2 map + đạo cụ + dị thể + NPC từ gói R1 của ChatGPT. Chạy: node tests/saigon444.cjs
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
for(const p of ORDER)vm.runInContext(fs.readFileSync('dist/'+p+'.js','utf8'),c,{filename:p+'.js'});
vm.runInContext(`(()=>{
const SG=Q4SG,R=LD_RANKS;LD.completed=5;
assert.equal(Object.keys(SG.MAPS).length,2);assert.equal(SG.PK.monsters.length,10);assert.equal(SG.PK.actors.length,12);assert.equal(SG.PK.props.length,12);
for(const p of [...SG.PK.monsters.flatMap(m=>[m.asset,m.motion&&m.motion.asset]),...SG.PK.actors.flatMap(a=>[a.asset,a.motion&&a.motion.asset]),...SG.PK.props.map(p=>p.asset)].filter(Boolean))assert(fs.existsSync('dist/'+p),'asset '+p);
assert(!SG.USABLE.some(m=>m.rank==='S'),'S boss sprite not used as a normal mob');
const report=[];
for(const id of Object.keys(SG.MAPS))for(const ri of [0,3,6]){const M=SG.MAPS[id];
 let c=Q4H.make(ri);while(c.zone===1)c=Q4H.make(ri);c.evt='none';c.boss=false;ldContract=c;ldAccepted=false;ldRewarded=false;chosen=ri%3;ldGearChoice='medkit';ldBrief(c);ldDeploy();
 const k=Q4.plan.findIndex(s=>!s.boss&&s.z===0);assert(k>=0);const st=Q4.plan[k];st.sg=id;st.theme='sg_'+id;st.kinds=[];st.kiosk=null;q4Enter(k);
 assert.equal(Q4.spec.sg,id,'map kept (reachable)');assert.equal(START.x,M.START.x);assert.equal(EXIT.x,M.EXIT.x);assert.equal(Q4_THEMES[Q4.spec.theme].name,M.name);
 assert.equal(buildings.filter(b=>b.kind==='sg').length,M.buildings.length);assert.equal(buildings.filter(b=>b.kind==='sgnpc').length,M.npcs.length);
 const shops=[...new Set(M.buildings.map(b=>b.shop).filter(Boolean))];for(const s of shops)assert(ldLocations.some(l=>l.id===s),'shop '+s+' usable');
 assert(Q4.cells.length>500);for(const cr of crystals)assert(clearAt(cr.x,cr.y,15),'crystal on free ground');
 // sinh dị thể: theo hạng hợp đồng
 let t=0;while(Q4.spawns.length&&t<5){update(.05);t+=.05}
 const sk=enemies.filter(e=>e.sg);assert(sk.length>0&&sk.length===enemies.filter(e=>!e.infected64).length,'every native mob on the new map uses a Saigon monster');
 for(const e of sk){const m=SG.MON[e.sg];assert(R.indexOf(m.rank)<=ri+1,'rank gate '+m.rank+' in '+R[ri]);assert.equal(SG.AI2TYPE[m.aiArchetype],e.qKind,'AI matches archetype')}
 // chơi: đánh, quét, vẽ
 const kim0=LD.cards.includes('kim'),vo0=LD.cards.includes('vo'),mai0=LD.cards.includes('mai'),nh0=LD.cards.includes('nhieu');
 player.x=sk[0].x-40;player.y=sk[0].y;scan();
 assert.equal(LD.cards.includes('kim'),kim0);assert.equal(LD.cards.includes('vo'),vo0);assert.equal(LD.cards.includes('mai'),mai0);assert.equal(LD.cards.includes('nhieu'),nh0,'no wrong old card');
 assert(sk.every(e=>e.qKind),'AI kind restored after scan');
 let hpLost=0;for(let f=0;f<240;f++){keys.j=true;const p0=party[active].hp;update(1/30);hpLost+=Math.max(0,p0-party[active].hp);if(f%20===0)draw(f/30);if(mode!=='play')break}keys.j=false;draw(9);
 for(const e of enemies)e.dead=true;Q4.spawns=[];Q4.waves=[];
 report.push(M.name+' · hợp đồng '+R[ri]+': '+sk.map(e=>SG.MON[e.sg].name).filter((v,i,a)=>a.indexOf(v)===i).join(', '));
 menu()}
assert(Object.keys(SG.state.seen).length>0,'scans recorded in qt444-saigon-v1');assert(JSON.parse(localStorage.getItem('qt444-saigon-v1')).seen);
// Kế hoạch tự chọn map ~35%, không áp cho nhiệm vụ nhạc
let hit=0;for(let n=0;n<600;n++){const c=Q4H.make(3);const p=q4MakePlan(c);if(p.some(s=>s.sg))hit++}const rate=hit/600;
const elig=(()=>{let e=0;for(let n=0;n<300;n++){const p=q4MakePlan(Q4H.make(3));if(p.some(s=>!s.boss&&s.z===0))e++}return e/300})();
assert(Math.abs(rate-SG.CHANCE*elig)<.07,'map chance '+rate);assert(!q4MakePlan(Q4B.contract(0)).some(s=>s.sg),'song missions keep their maps');
console.log(report.join(String.fromCharCode(10)));
console.log('PASS saigon444: 2 maps (layout, shops, reachability), 9 new monsters with existing telegraphed AI + rank gate, 12 NPC sprites, scan archive without wrong cards, draw/update, plan chance '+(rate*100).toFixed(0)+'%');
})()`,c);
