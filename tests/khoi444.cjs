// Alpha 5.5 PHỐ KHỐI + CHUYỆN KỲ DỊ: nhà khối 3D theo mật độ địa điểm, công trình gói ChatGPT dựng khối, slide chuyện ở menu. Chạy: node tests/khoi444.cjs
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
assert(!/mnNext|mnDiThe|mnDots|mnCap|CHUYỆN KỲ DỊ/i.test(html),'5.7 has no menu slideshow');
assert(html.includes('id="headquarters"') && html.includes('aria-label="Quận 444"'));
assert(html.includes('<span>QUẬN</span> <strong>444</strong>'),'5.8 uses the Vietnamese title as live text');
for(const file of ['hem444.css','hem-hud.css','hem-panels.css','assets/fonts/Hem444.ttf','assets/fonts/Hem444Panel.ttf','assets/hem/mark.png','assets/hem/ton-dan.webp']){
  assert(html.includes('href="'+file+'"')&&fs.existsSync('dist/'+file),file);
}
for(const p of ORDER)vm.runInContext(fs.readFileSync('dist/'+p+'.js','utf8'),c,{filename:p+'.js'});
vm.runInContext(`(()=>{
const K=Q4KHOI;assert(K&&!K.OFF);LD.completed=5;
let c=Q4H.make(3);while(c.zone===1)c=Q4H.make(3);c.evt='none';c.boss=false;ldContract=c;ldAccepted=false;chosen=0;ldGearChoice='medkit';ldBrief(c);ldDeploy();
const k=Q4.plan.findIndex(s=>!s.boss&&s.z===0);assert(k>=0);
const stat={},drawn=new Set();
const enter=(theme,zone,kinds,sg)=>{const st=Q4.plan[k];st.theme=theme;st.zone=zone;st.z=0;st.kinds=kinds;st.kiosk=null;st.sg=sg||null;q4Enter(k)};
for(const [theme,zone,kinds] of [['hem',0,['com']],['cho',2,['stall']],['san',0,['chungcu']],['kho',2,[]],['xe',0,['power']],['kenh',0,[]],['cont',3,['container']],['ray',3,[]]]){
 let n=0,rooms=40;for(let r=0;r<rooms;r++){enter(theme,zone,[...kinds]);const H=buildings.filter(b=>b.kind==='house');n+=H.length;
  assert.equal(Q4.spec.khoi.dens,K.DENS[theme],'density '+theme);
  for(const h of H){assert(h.solid!==false,'houses block');assert(h.y<Q4.R.y0+20,'houses hug the back wall');for(const o of buildings)if(o!==h&&o.solid!==false&&o.kind!=='lamp')assert(!q4Overlap(h,o,0),'no overlap '+o.kind)}
  assert(q4Reach([[EXIT.x,EXIT.y],...buildings.filter(b=>b.shop).map(b=>q4Front(b))]),'exit + shops reachable in '+theme);
  for(const cr of crystals)assert(clearAt(cr.x,cr.y,15),'crystal free');
  if(r<2){player.x=(Q4.R.x0+Q4.R.x1)/2;player.y=Q4.R.y0+150;for(let f=0;f<3;f++){update(1/30);draw(f/30)}}}
 stat[theme]=n/rooms}
// đông > vừa > thưa (thưa = không có nhà chen trong ải)
assert(stat.hem>=1.6&&stat.cho>=1.6,'dense places get 2-3 houses: '+JSON.stringify(stat));
assert(stat.san>0.5&&stat.san<=1&&stat.kho>0.5,'medium places get ~1 house');
for(const t of ['xe','kenh','cont','ray'])assert.equal(stat[t],0,'sparse '+t);
// B3 không đổi
{const st=Q4.plan[k];st.theme='ong';st.z=1;st.zone=1;st.kinds=['pump'];st.sg=null;q4Enter(k);assert.equal(buildings.filter(b=>b.kind==='house').length,0);assert.equal(Q4.spec.khoi.dens,0);draw(1)}
// công trình lớn của gói ChatGPT -> khối 3D, đồ nhỏ vẫn là ảnh
const big=['nha-pho','com-tam','oc','bep-than','banh-mi','sua-xe','chot-bao-ve','bai-xe'];for(const id of big)assert(K.SG3D[id],'3D '+id);
for(const id of ['xe-may','ban-ghe','thung-dau','rao'])assert(!K.SG3D[id],'image prop '+id);
for(const m of Object.keys(Q4SG.MAPS)){enter('sg_'+m,0,[],m);assert.equal(Q4.spec.sg,m);assert.equal(buildings.filter(b=>b.kind==='house').length,0,'pack maps keep their own layout');
 for(const b of buildings.filter(b=>b.kind==='sg'))assert(b.sgId,'pack id kept');player.x=600;player.y=300;for(let f=0;f<3;f++){update(1/30);draw(f/30)}}
// menu: 8 chuyện bản nháp, ảnh có thật, chuyen.json ghi đè theo id
const A=Q4A53;assert.equal(A.STORIES.length,8);
for(const s of A.STORIES){assert(s.tieude&&s.chuyen&&s.bg,'story '+s.id);assert(fs.existsSync('dist/'+s.bg),'bg '+s.bg);if(s.quai)assert(fs.existsSync('dist/'+s.quai),'quai '+s.quai)}
const j=JSON.parse(fs.readFileSync('dist/assets/menu/chuyen.json','utf8'));assert(Array.isArray(j.chuyen));
A.useStories({chuyen:[{id:'bai-xe',anh:'chuyen/x.webp',duyet:true},{id:'moi',tieude:'MỚI',chuyen:'abc',anh:'chuyen/moi.webp'},{id:'xau',anh:'../../etc.webp',tieude:'x',chuyen:'y'}]});
const bx=A.menu.list.find(s=>s.id==='bai-xe');assert.equal(bx.bg,'assets/menu/chuyen/x.webp');assert(bx.duyet);assert(A.menu.list.some(s=>s.id==='moi'));assert(!A.menu.list.some(s=>s.id==='xau'),'unsafe path rejected');
console.log('PASS khoi444: houses per room '+JSON.stringify(stat)+'; B3 unchanged; 8 pack buildings as 3D blocks; 8 archived draft stories + chuyen.json overrides');
})()`,c);
