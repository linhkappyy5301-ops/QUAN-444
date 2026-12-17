// Alpha 5.3 "SỔ LỆNH F–S": hợp đồng 7 hạng, bốc đa hạng theo hạng nhà thám hiểm, tin báo sự kiện thật, biến thể, nhiệm vụ khả thi, save cũ.
// Chạy: node tests/hopdong444.cjs (từ thư mục gốc repo).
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
const c=vm.createContext({console,document,window:{addEventListener:noop,speechSynthesis:null},navigator:{},localStorage:{getItem:k=>store.has(k)?store.get(k):null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)},Image:class{},requestAnimationFrame:()=>1,cancelAnimationFrame:noop,performance,confirm:()=>true,Math,Date,JSON,setTimeout:()=>0,clearTimeout:noop,setInterval:()=>0,clearInterval:noop,assert,structuredClone});
c.globalThis=c;c.window=c;c.window.addEventListener=noop;c.fs=fs;
const ORDER=['living','game','contracts25','district25','stages444','ui444','q444-rules','q444-next','q444-frontier','hopdong444','music444','nhac444','bai444','juice444','kyuc444','story444','alpha53','saigon444-data','saigon444','khoi444','dem444-data','dem444','skins444-data','skins444','pho444','interface57','foley59','creatures59','vfx59','reel59','verbs59','tap59','keys59','duy-human24','duy-run24','dung24','linh24','duy24','living-world','street-hub','poses60','impact60','quick60','pixel60','beats61','signal61','thread61','hem62','observe62','score62','touch64','brains64','infection64','meteor64','risks64'];
const html=fs.readFileSync('dist/index.html','utf8');const inPage=[...html.matchAll(/<script src="([^"]+)\.js(?:\?[^"]*)?"><\/script>/g)].map(m=>m[1]);
assert.deepStrictEqual(inPage,ORDER,'index.html script order changed: '+inPage.join(','));
assert(html.includes('href="bai444.css"'),'bai444.css linked');
for(const p of ORDER)vm.runInContext(fs.readFileSync('dist/'+p+'.js','utf8'),c,{filename:p+'.js'});
vm.runInContext(`(()=>{
const R=LD_RANKS,N=3000,table=[];LD.completed=5;
assert.deepStrictEqual(R,['F','E','D','C','B','A','S']);
// ---------- phân phối theo hạng nhà thám hiểm ----------
for(let r=0;r<7;r++){LD.xp=LD_THRESH[r];assert.equal(ldRank(),r);const cnt={},mix={};let boards=0;
 for(let n=0;n<N;n++){const o=ldRoll().filter(x=>x.song==null&&!x.a5);boards++;
  for(const c of o){assert(R.includes(c.rank)&&R.indexOf(c.rank)===c.ri,'rank/ri agree');assert(c.ri<=Q4H.cap(r),'not above cap');cnt[c.rank]=(cnt[c.rank]||0)+1;
   assert(c.c>=0&&c.s>=0&&c.k>=1&&c.c<=6&&c.s<=4&&c.k<=14,'objective sizes '+JSON.stringify([c.rank,c.c,c.s,c.k]));
   assert(ldObjective(c).length>0,'has objectives');assert(LEVELS[c.zone]&&ldNPC(c.npc),'zone+npc');
   assert(Q4H.EVT[c.evt]&&c.mod in Q4H.MOD,'event+mod');assert(c.ri===6||!c.boss,'boss only at S');
   assert.equal(c.xp,Q4H.H.xp[c.ri]);}
  if(o.length===3){const k=new Set(o.map(x=>x.rank)).size;mix[k]=(mix[k]||0)+1;if(r>0)assert(k>1,'board mixes ranks');assert(o.some(x=>x.ri<=r),'one safe contract');
   assert.equal(new Set(o.map(x=>x.npc)).size,3,'3 clients');assert.equal(new Set(o.map(x=>x.zone)).size,3,'3 zones')}}
 const tot=Object.values(cnt).reduce((a,b)=>a+b,0),exp=Q4H.chance(r);
 // bảng có điều kiện (≥2 hạng khác nhau, ≥1 hợp đồng an toàn) nên lệch nhẹ khỏi xác suất gốc; kiểm tra hình dạng phân phối
 assert((cnt[R[r]]||0)/tot>=.25,'own rank is common');if(r<6)console.log('  '+R[r]+' -> '+R[r+1]+' '+((cnt[R[r+1]]||0)/tot).toFixed(2));
 for(const k in exp)assert(Math.abs((cnt[k]||0)/tot-exp[k])<.16,'rank '+R[r]+' share of '+k+' roughly '+exp[k].toFixed(2));
 table.push('Nhà thám hiểm '+R[r]+': '+R.filter(k=>cnt[k]).map(k=>k+' '+Math.round(100*cnt[k]/tot)+'%').join(' · '))}
console.log(table.join(String.fromCharCode(10)));
// lọc theo hạng
LD.xp=LD_THRESH[3];for(const f of ['F','D','B']){const o=ldRoll(f);assert(o.every(x=>x.rank===f))}
// ---------- độ khó: A/S giữ đúng số cũ; hợp đồng cũ đang lưu (không có v) vẫn đúng ----------
for(let i=0;i<7;i++){ldContract=Q4H.make(i);ldContract.mod='thuong';assert.equal(ldDifficulty(),Q4H.H.diff[i])}
assert.equal(Q4H.H.diff[5],.88);assert.equal(Q4H.H.diff[6],1.28);
ldContract={rank:'S',ri:6,c:4,s:2,k:6};assert.equal(ldDifficulty(),1.28);ldContract={rank:'A',ri:5,c:2,s:1,k:3};assert.equal(ldDifficulty(),.88);
ldContract=Q4H.make(3);ldContract.mod='tinhnhue';assert(Math.abs(ldDifficulty()-Q4H.H.diff[3]*1.12)<1e-9);
// ---------- triển khai từng hạng: kế hoạch ải đủ mục tiêu, tin báo đúng sự kiện, vẽ không lỗi ----------
LD.completed=3;
for(let i=0;i<7;i++)for(const ev of ['rival','cache','none']){const c=Q4H.make(i);c.evt=ev;ldContract=c;ldAccepted=false;ldRewarded=false;chosen=i%3;ldGearChoice='medkit';ldBrief(c);ldDeploy();
 assert.equal(mode,'play');assert.equal(ldEvent.type,ev,'event matches the board intel');const P=Q4.plan,last=P[P.length-1];
 assert.equal(last.needC,c.c);assert.equal(last.needS,c.s);assert(P.reduce((a,p)=>a+p.kill,0)>=c.k,'enough enemies for '+c.rank);
 for(let k=0;k<P.length;k++){q4Enter(k);assert(crystals.filter(x=>!x.got).length>=P[k].addC,'crystals placed');for(let f=0;f<4;f++)update(.03);draw(0)}
 menu()}
// ---------- trả thưởng hợp đồng thấp + lưu ----------
LD.xp=0;LD.coins=0;const c=Q4H.make(0);c.evt='none';ldContract=c;ldAccepted=false;ldRewarded=false;ldBrief(c);ldDeploy();
q4Enter(Q4.plan.length-1);for(const e of enemies)e.dead=true;Q4.spawns=[];Q4.waves=[];found=c.c;archive=Array.from({length:c.s},(_,k)=>({name:'T'+k,type:'T',desc:'t'}));kills=Math.max(kills,c.k);if(boss)boss.dead=true;
assert(ldReady(),'low-rank contract completable');const xp0=LD.xp;ldComplete(true);assert(LD.xp>=xp0+c.xp,'xp paid');const saved=JSON.parse(localStorage.getItem('qt444-living-v1'));assert.equal(saved.xp,LD.xp,'saved to qt444-living-v1');
// ---------- âm nhạc: catalog của QUÁI! Lê Duy, không đổi bài tự do ----------
for(const sg of Q4B.SONGS){const l=Q4Music.PLAYLIST['bai_'+sg.id];assert.equal(l.length,1);assert(Q4Music.TRACKS[l[0]].silent,'song map waits for official audio (silent)');assert(Q4Nhac.waiting('bai_'+sg.id))}
Q4Nhac.parseList('vndna.mp3 | VNDNA | VNDNA · QUÁI! Lê Duy');
assert(!('open' in Q4Nhac)||typeof Q4Nhac.open==='function');assert(!Q4Nhac.state().mine,'no player uploads');
// ---------- menu dị thể + thẻ bài mới ----------
const page=fs.readFileSync('dist/index.html','utf8'),title=page.slice(page.indexOf('id="titleScreen"'),page.indexOf('ldTitleFooter'));
assert(!/human-run|dung-new|linh-new|u4Crew/.test(title),'menu no longer shows the trio');assert(!title.includes('id="mnDiThe"'));
assert(page.includes('id="select')||/selectHero/.test(fs.readFileSync('dist/game.js','utf8')),'character select kept');
assert(Q4A53.menu.list.length>=4&&Q4A53.menu.list.every(x=>fs.existsSync('dist/'+x.bg)&&(!x.quai||fs.existsSync('dist/'+x.quai))),'menu story art exists');const n0=Q4A53.menu.list.length;
Q4A53.useManifest({anh:[{file:'../x.webp'},{file:'dithe-01.webp',ten:'THỬ'}]});assert.equal(Q4A53.menu.list.length,n0+1,'unsafe path rejected');assert(Q4A53.menu.art);
Q4A53.useCards({khung:{doi444:'khung-doi444.webp',bad:'../a.png'},the:{duy:{art:'duy.webp',khung:'doi444'},linh:{art:'x.svg'}}});
assert(Q4THE.the.duy&&!Q4THE.the.linh&&!Q4THE.khung.bad);const h=ldCardHTML({id:'duy'});assert(h.includes('assets/the/duy.webp')&&h.includes('q4khung')&&h.includes('Quái! Lê Duy'),'new card art + frame, same card data');
assert(!ldCardHTML({id:'dung'}).includes('q4v2'),'cards without new art keep the old look');
console.log('PASS hopdong444: F–S boards ('+7*N+'), mixed ranks, cap, intel→event, mods, difficulty (A/S unchanged), stage plans for every rank, reward + save, music catalog (silent until official audio), menu monster gallery, new card-art slots');
})()`,c);
