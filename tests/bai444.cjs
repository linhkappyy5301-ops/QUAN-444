// Alpha 5.1 "ĐĨA 444": 9 bài = 9 bản đồ = 9 trùm. Nạp đủ thứ tự script như index.html rồi chơi qua cả 9 bài bằng máy.
// Kiểm tra: khóa/mở theo thứ tự, kế hoạch 3 ải + chủ đề riêng, khe nhạc riêng + đoán bài từ tên file, bẫy từng bản đồ,
// trùm dùng đủ mọi chiêu (cả pha 2), đánh trúng người chơi, chết đúng cách, thưởng lần đầu, mở bài kế, vẽ không lỗi, save riêng chịu lỗi.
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
c.globalThis=c;c.window=c;c.window.addEventListener=noop;
const ORDER=['living','game','contracts25','district25','stages444','ui444','q444-rules','q444-next','q444-frontier','hopdong444','music444','nhac444','bai444','juice444','kyuc444','story444','alpha53','saigon444-data','saigon444','khoi444','dem444-data','dem444','skins444-data','skins444','pho444','interface57','foley59','creatures59','vfx59','reel59','verbs59','tap59','keys59','duy-human24','duy-run24','dung24','linh24','duy24','living-world','street-hub','poses60','impact60','quick60','pixel60','beats61','signal61','thread61','hem62','observe62','score62','touch64','brains64','infection64','meteor64','risks64'];
const html=fs.readFileSync('dist/index.html','utf8');const inPage=[...html.matchAll(/<script src="([^"]+)\.js(?:\?[^"]*)?"><\/script>/g)].map(m=>m[1]);
assert.deepStrictEqual(inPage,ORDER,'index.html script order changed: '+inPage.join(','));
assert(html.includes('href="bai444.css"'),'bai444.css linked');
for(const p of ORDER)vm.runInContext(fs.readFileSync('dist/'+p+'.js','utf8'),c,{filename:p+'.js'});
vm.runInContext(`(()=>{
const SONGS=Q4B.SONGS;
assert.equal(SONGS.length,9);
assert.deepStrictEqual(SONGS.map(s=>s.title),['VNDNA','tại vì sao?','RẮN ĐEN FREESTYLE!','TẾT ĐẾN RỒI!','SAO BĂNG XÉ TRỜI!','SAVE MY SOUL!','XÁC THIÊN THẦN!','CÚI XUỐNG! (tận thế rồi)','THẦN CHẾT KHÔNG CÓ MIỆNG!'],'verified song titles');
for(const k of ['ai','haz','boss','id'])assert.equal(new Set(SONGS.map(s=>s[k])).size,9,'9 distinct '+k);
// ---------- khóa/mở ----------
assert.equal(LD.completed,0);
// ---------- Alpha 5.3: pool nhiệm vụ nhạc hiếm theo hạng nhà thám hiểm, không mở tuần tự ----------
assert(!Q4B.isOpen(0),'no song missions for a rank F explorer');LD.completed=1;assert(!Q4B.isOpen(0),'first night no longer opens VNDNA');
for(let r=0;r<2;r++){LD.xp=LD_THRESH[r];assert.equal(Q4B.chance(),0);for(let k=0;k<200;k++)assert(!ldRoll().some(o=>o.song!=null),'no song mission below threshold')}
const seenRate=[];for(let r=2;r<7;r++){LD.xp=LD_THRESH[r];assert(SONGS.every((s,i)=>Q4B.isOpen(i)),'pool open at rank '+LD_RANKS[r]);let n=0;const N=4000;
 for(let k=0;k<N;k++){const o=ldRoll();const sp=o.filter(x=>x.song!=null);assert(sp.length<=1);if(sp.length){n++;const c=sp[0];assert.equal(c.ri,r,'song contract rank follows explorer rank');assert(c.boss&&c.c>0&&c.k>0)}}
 const p=n/N;seenRate.push(LD_RANKS[r]+' '+(p*100).toFixed(1)+'%');assert(Math.abs(p-Q4B.chance())<.03,'rate near '+Q4B.chance()+' got '+p)}
console.log('Song-mission chance per board: '+seenRate.join(', '));
assert(ldRoll('A').every(o=>o.song==null),'filtered boards never contain song missions');
assert(Q4B.state.seen.length===9,'meeting songs is recorded');
LD.xp=LD_THRESH[2];
// ---------- nhạc: khe riêng mỗi bản đồ + đoán bài từ tên file ----------
for(const s of SONGS){assert(Q4Music.PLAYLIST['bai_'+s.id]&&Q4Music.PLAYLIST['bai_'+s.id].length,'playlist '+s.id);assert(Q4Music.SONG['bai:'+s.id].step&&Q4Music.TRACKS['bai:'+s.id].bpm,'placeholder '+s.id)}
assert.deepStrictEqual(Q4Nhac.guess('Quai Le Duy - XÁC THIÊN THẦN!.mp3'),['bai_xacthienthan']);
assert.deepStrictEqual(Q4Nhac.guess('tai-vi-sao.mp3'),['bai_taivisao']);
assert.deepStrictEqual(Q4Nhac.guess('CUI XUONG (tan the roi).m4a'),['bai_cuixuong']);
assert.deepStrictEqual(Q4Nhac.guess('than chet khong co mieng.mp3'),['bai_thanchet']);
assert.deepStrictEqual(Q4Nhac.guess('SAVE MY SOUL! (live).wav'),['bai_savemysoul']);
assert.equal(Q4Nhac.guess('beat-hem-444.mp3'),null);
assert.deepStrictEqual(Q4Nhac.parsePlaces('CÚI XUỐNG! (tận thế rồi)'),['bai_cuixuong']);
assert.deepStrictEqual(Q4Nhac.parsePlaces('VNDNA, trum'),['bai_vndna','boss']);
const L=Q4Nhac.parseList('vndna-live.mp3 | VNDNA | VNDNA\\nxac-thien-than.mp3\\nbeat.mp3');
assert.deepStrictEqual(L.map(x=>x.places),[['bai_vndna'],['bai_xacthienthan'],['street','b3']]);
assert.equal(Q4Nhac.places().filter(p=>p[2]==='bai').length,9);
assert(Q4Nhac.parsePlaces('tất cả').length>=19,'all places include song maps');
// ---------- chơi qua 9 bài ----------
let hurts=0;const _hurt=hurt;hurt=function(n){const c=party[active],hp=c.hp;_hurt(n);if(c.hp<hp)hurts++};
const keyOff=()=>{for(const k of ['w','a','s','d'])keys[k]=false};
const report=[];
for(let i=0;i<9;i++){const s=SONGS[i];assert(Q4B.isOpen(i),'song '+i+' open');
 const c=Q4B.contract(i);ldContract=c;ldAccepted=false;ldRewarded=false;chosen=i%3;ldGearChoice='medkit';ldBrief(c);ldDeploy();
 assert.equal(mode,'play');assert.equal(Q4.plan.length,3,'3 stages');assert(Q4.plan.every((p,k)=>p.song===i&&p.theme==='bai_'+s.id+'_'+k),'song themes');assert(Q4.plan[2].boss&&!Q4.plan[0].boss);
 assert.equal(Q4.zone,s.zone===1?0:s.zone,'start zone');assert.equal(Q4_THEMES[Q4.spec.theme].name,s.maps[0]);
 assert.equal(Q4Music.sceneOf(),'bai_'+s.id,'song map plays its own slot');
 assert(Q4B.hz&&Q4B.hz.type===s.haz,'hazard '+s.haz);
 assert(ldObjective(c,true).some(o=>o.label==='Hạ '+s.bn),'objective names the boss');
 // ---- ải 1: bẫy của bản đồ ----
 for(const e of enemies){e.dead=true}Q4.spawns=[];Q4.waves=[];for(const cr of crystals)cr.got=true;
 const coin0=LD.coins;let hz0=hurts,saw=0,t=0,start={x:player.x,y:player.y};
 if(s.haz==='phao'){const st=Q4B.hz.str[0];player.x=st.x;player.y=st.y}
 if(s.haz==='wire'){const w=Q4B.hz.wires[0];player.x=w.x+Math.cos(w.a)*w.L/2;player.y=w.y+Math.sin(w.a)*w.L/2;for(const v of Q4B.hz.wires){v.x=player.x-Math.cos(v.a)*v.L/2;v.y=player.y-Math.sin(v.a)*v.L/2}}
 if(s.haz==='tar'){const o=Q4B.hz.pools[0];player.x=o.x-20;player.y=o.y;keyOff();keys.d=true;const x0=player.x;for(let k=0;k<8;k++)update(.05);const inPool=player.x-x0;
  player.x=START.x;player.y=START.y;let p0=player.x;for(let k=0;k<8;k++)update(.05);const outPool=player.x-p0;keyOff();assert(inPool>0&&inPool<outPool*.7,'black water slows: '+inPool.toFixed(1)+' vs '+outPool.toFixed(1))}
 if(s.haz==='beacon'){const h=Q4B.hz;assert(h.on,'beacon on in stage 1');const cc=party[active];cc.hp=cc.maxhp*.5;const hp0=cc.hp;for(let k=0;k<40;k++){player.x=h.x+Math.cos(h.a)*110;player.y=h.y+Math.sin(h.a)*110;player.inv=9;update(.05)}assert(cc.hp>hp0+3,'rescue light heals');player.inv=0}
 let far=0;for(t=0;t<16;t+=.05){const cc=party[active];cc.hp=cc.maxhp;player.inv=0;player.dash=0;for(const f of Q4B.fx)if(f.dmg>0&&!f.seen){f.seen=1;saw++;if(f.shape==='circle'&&Math.hypot(f.x-player.x,f.y-player.y)>140)far++}update(.05);if(mode!=='play')break;if((t*20|0)%7===0)draw(t)}
 if(['wire','rain','meteor','feather','sweep','phao'].includes(s.haz))assert(saw>0,'hazard strikes appear: '+s.haz);
 if(['wire','sweep','phao'].includes(s.haz))assert(hurts>hz0,'hazard can hurt: '+s.haz);
 if(['rain','meteor','feather'].includes(s.haz))assert.equal(far,0,'sky hazards target the player: '+s.haz);
 {const h1=hurts;Q4B.strike({shape:'circle',x:player.x,y:player.y,r:40,t:.1,dmg:5});player.inv=0;for(let k=0;k<4;k++)update(.05);assert(hurts>h1,'telegraphed strike lands')}
 // ---- ải trùm ----
 found=Math.max(found,Q4.plan[1].needC);while(archive.length<Q4.plan[1].needS)archive.push({name:'T',type:'T',desc:'t'});
 q4Enter(2);assert(boss&&boss.song===i&&boss.name===s.boss&&boss.action==='song','song boss '+s.boss);assert.equal(Q4.waves.length,0,'no Mồm Cống waves');
 assert.equal(Q4_THEMES[Q4.spec.theme].name,s.maps[2]);assert(boss.max>200,'boss hp '+boss.max);
 const A=Q4B.AI[s.ai],names=[...new Set([...A.p1,...A.p2])],calls={};for(const n of names){const f=A[n];A[n]=function(){calls[n]=(calls[n]||0)+1;return f.apply(this,arguments)}}
 const h0=hurts;boss.awake=true;player.x=boss.x-150;player.y=boss.y;let phase2At=-1;
 for(t=0;t<120&&!(t>24&&names.every(n=>calls[n]>0)&&hurts>h0);t+=.05){const cc=party[active];cc.hp=cc.maxhp;player.dash=0;player.z=0;
  const a=t*.7,q=freeNear(boss.x+Math.cos(a)*150,boss.y+Math.sin(a)*105);if(!boss.dash&&!boss.jump){player.x=q.x;player.y=q.y}
  if(t>18&&boss.hp>boss.max*.45){boss.hp=boss.max*.45}if(boss.phase===2&&phase2At<0)phase2At=t;
  update(.05);if(mode!=='play')break;if((t*20|0)%4===0)draw(t)}
 for(const n of names)assert(calls[n]>0,s.boss+' never used '+n+' '+JSON.stringify(calls));
 assert(phase2At>0,'phase 2 reached');assert(hurts>h0,s.boss+' never hit the player');
 // giết trùm
 boss.hide=false;hitBoss(1e7,false);assert(boss.dead,'boss dead');assert(enemies.every(e=>e.dead),'minions dissolve');assert.equal(Q4.spawns.length,0);assert(!Q4B.fx.some(f=>f.dmg>0&&!f.done),'no live strikes after death');
 found=Math.max(found,c.c);while(archive.length<c.s)archive.push({name:'T',type:'T',desc:'t'});kills=Math.max(kills,c.k);
 for(let k=0;k<20;k++){update(.05);draw(k)}player.x=EXIT.x;player.y=EXIT.y;update(.03);if(mode!=='end')finish(true);
 assert.equal(mode,'end','contract finished');assert(!LD.cards.includes('mom'),'song boss does not grant the Mồm Cống card');assert(Q4B.cleared(i),'clear recorded');assert(LD.coins>=coin0+c.coins+60+i*15,'first-clear bonus');
 assert('SABCD'.includes(Q4B.state.clear[s.id].g));draw(0);
 assert.deepStrictEqual(Q4B.errs,[],'draw/hazard errors: '+Q4B.errs.join('\\n'));
 report.push(s.boss+' '+Object.keys(calls).length+' chiêu, trúng '+(hurts-h0)+' lần');
}
assert(SONGS.every((s,i)=>Q4B.cleared(i)&&Q4B.isOpen(i)),'all 9 cleared');
// replay: không thưởng lần đầu lần nữa
{const c=Q4B.contract(0);ldContract=c;ldAccepted=false;ldRewarded=false;ldDeploy();const n0=Q4B.state.clear.vndna.n;q4Enter(2);boss.awake=true;hitBoss(1e7,false);found=Math.max(found,c.c);while(archive.length<c.s)archive.push({name:'T',type:'T',desc:'t'});kills=Math.max(kills,c.k);for(const e of enemies)e.dead=true;Q4.spawns=[];
 const co=LD.coins;player.x=EXIT.x;player.y=EXIT.y;update(.03);if(mode!=='end')finish(true);assert.equal(Q4B.state.clear.vndna.n,n0+1);assert(LD.coins<co+c.coins+60,'no second first-clear bonus')}
// hợp đồng thường không bị ảnh hưởng
{const c=ldMake('S');c.boss=true;ldContract=c;ldAccepted=false;ldRewarded=false;ldDeploy();assert(Q4.plan.every(p=>p.song==null));assert.notEqual(Q4Music.sceneOf().slice(0,4),'bai_');q4Enter(Q4.plan.length-1);assert(boss&&boss.song==null&&boss.action!=='song','Mồm Cống stays Mồm Cống');update(.05);draw(1);assert.deepStrictEqual(Q4B.errs,[])}
// save riêng chịu dữ liệu hỏng, save chính không đổi cấu trúc
localStorage.setItem('qt444-bai-v1','{hỏng');Q4B.reload();assert.equal(Object.keys(Q4B.state.clear).length,0);
localStorage.setItem('qt444-bai-v1',JSON.stringify({clear:{vndna:{n:'3',g:'Z',score:-5},nope:{n:1},tet:'x'}}));Q4B.reload();assert.deepStrictEqual(Object.keys(Q4B.state.clear),['vndna']);assert.equal(Q4B.state.clear.vndna.g,'D');assert.equal(Q4B.state.clear.vndna.n,3);
const main=JSON.parse(localStorage.getItem('qt444-living-v1'));assert(main&&typeof main.completed==='number'&&!('bai' in main),'main save untouched');
console.log(report.join('\\n'));
console.log('PASS bai444: 9 songs -> 9 maps (3 stages, own theme, hazard, music slot) -> 9 bosses (all moves + phase 2), rare rank-based pool (no chain), first-clear bonus, file-name matching, save tolerance');
})()`,c);
