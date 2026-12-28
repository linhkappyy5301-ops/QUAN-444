'use strict';
// Alpha 4 extension — isolated from ui444.js and core gameplay scripts.
(function(){
const R=Q444Rules, Q={cool:[0,0],crystal:0,selected:0,rush:null,ally:null,people:[],deck:null,match:null,track:null,lastTrackAt:-99,trackLock:0,dock:null};
const K='qt444-dossier-v2';
const ESC=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MON=['bo','cot','gac','loc','hoa','bao','mom','song','meo','kim','vo','mai','nhieu'];
const variants={
 bo:{art:'crawler',tone:'#a69eac',factor:.9,type:'crawler',name:'Kẻ Bò Hầm B',special:'Phục kích'},
 cot:{art:'crawler',tone:'#a0ddac',factor:1.2,type:'fly',name:'Cột Mặt',special:'Ký sinh tầm xa'},
 gac:{art:'crawler',tone:'#c5a6a0',factor:1.4,type:'crawler',name:'Kẻ Gác Cầu',special:'Giáp dày'},
 loc:{art:'crawler',tone:'#86bccf',factor:1.15,type:'fly',name:'Lộc Thủy',special:'Dòng chảy tầm xa'},
 hoa:{art:'crawler',tone:'#d57683',factor:1.28,type:'crawler',name:'Hoa Huyết',special:'Sức sống dị thường'},
 bao:{art:'crawler',tone:'#b7c978',factor:.8,type:'fly',name:'Bào Tử B3',special:'Bắn bào tử'},
 mom:{art:'boss',tone:'#a8dd88',factor:1,type:'boss',name:'Mồm Cống',special:'Áp suất'},
 song:{art:'crawler',tone:'#c4bdef',factor:.9,type:'fly',name:'Nhiễu Tần Số',special:'Nhiễu điện'},
 meo:{art:'crawler',tone:'#9891ba',factor:1.1,type:'crawler',name:'Bóng Rơi',special:'Đột biến bóng tối'},
 kim:{art:'q444/foe-kim',tone:'#e8b36f',factor:1.03,type:'crawler',name:'Kim Tuyến',special:'Bắn tỉa xuyên hẻm'},
 vo:{art:'q444/foe-vo',tone:'#dc8675',factor:1.12,type:'crawler',name:'Vồ Mái Tôn',special:'Vồ khóa mục tiêu'},
 mai:{art:'q444/foe-mai',tone:'#cec19a',factor:1.48,type:'crawler',name:'Mai Sắt',special:'Hóa giáp, nện địa chấn'},
 nhieu:{art:'q444/foe-nhieu',tone:'#b5a1e0',factor:.92,type:'fly',name:'Sứa Nhiễu',special:'Vùng nhiễu hút EN'}
};
for(const c of R.cards){const x=LD_CARDS.find(a=>a.id===c.id),entry={...c,category:c.kind,kind:c.elements[0]};if(x)Object.assign(x,entry);else LD_CARDS.push(entry)}
try{const raw=JSON.parse(Q98Save.local.getItem('qt444-living-v1')||'null');if(raw){LD=ldRead(raw);LD.voice=false}}catch{}
let book={};try{const v=JSON.parse(Q98Save.local.getItem(K)||'{}');if(v&&typeof v==='object')for(const id of MON)if(v[id]&&typeof v[id]==='object')book[id]={count:Math.max(1,Math.min(999,Math.floor(+v[id].count||1)))}}catch{}
function saveBook(){try{Q98Save.local.setItem(K,JSON.stringify(book))}catch{}}
function record(id){if(globalThis.Q59Tap?.active||!MON.includes(id))return false;const fresh=!book[id];if(fresh){book[id]={count:1};saveBook();if(!LD.cards.includes(id)){LD.cards.push(id);ldSave()}return true}return false}
function scans(){return globalThis.Q59Tap?.active?globalThis.Q59Tap.samples:MON.filter(id=>book[id])}
function q4Art(c,cls='q4art'){
 // Alpha 5.3: artwork thẻ mới (ChatGPT) khai báo trong assets/the/danh-sach.json -> globalThis.Q4THE (alpha53.js).
 const nv=(globalThis.Q4THE&&globalThis.Q4THE.the||{})[c.id];
 if(nv)return '<div class="'+cls+' q4newart"><img src="assets/the/'+ESC(nv.art)+'" alt="'+ESC(c.name)+'" loading="lazy"'+(nv.focus?' style="object-position:'+ESC(nv.focus)+'"':'')+'></div>';
 if(['duy','dung','linh'].includes(c.id))return '<div class="'+cls+' crew57 art57-'+c.id+'" role="img" aria-label="'+ESC(c.name)+'"></div>';
 const crop={m037:'m037',m112:'m112',m127:'m127',m136:'m136',m150:'m150'}[c.art];
 if(crop)return '<div class="'+cls+' q4art-'+crop+'" role="img" aria-label="'+ESC(c.name)+'"></div>';
 const path='assets/'+c.art+(c.art.startsWith('npc-')?'.webp':'.png');
 return '<div class="'+cls+' q4spriteart"><img src="'+ESC(path)+'" alt="'+ESC(c.name)+'"></div>';
}
function cardHTML(c,loan=false){if(!c)return '';const T=globalThis.Q4THE||{},nv=(T.the||{})[c.id],kh=nv&&nv.khung&&(T.khung||{})[nv.khung];return '<article class="q4card rank'+ESC(c.rarity)+(nv?' q4v2':'')+(kh?' q4khung':'')+'"'+(kh?' style="--khung:url(assets/the/'+ESC(kh)+')"':'')+(nv&&nv.khung?' data-khung="'+ESC(nv.khung)+'"':'')+'><div class="q4cardTop"><span>Q444 · HỒ SƠ</span><span>'+ESC(c.code.replace('Q444-',''))+'</span></div>'+q4Art(c)+'<div class="q4cardBody"><b>'+ESC(c.name)+'</b><div class="q4cardStats"><span>ATK <strong>'+c.atk+'</strong></span><span>DEF <strong>'+c.def+'</strong></span><span>COST <strong>'+c.cost+'</strong></span></div><small>'+ESC(c.elements.join(' / '))+' · '+ESC(c.origin)+(loan?' · MƯỢN TẬP':'')+'</small><p>'+ESC(c.desc)+'</p></div></article>'}
ldCardHTML=function(c){return cardHTML(R.byId[c?.id])};
function dossierCard(id){const c=R.byId[id];return '<article class="q4dossier">'+q4Art(c)+'<div><small>HỒ SƠ THU THẬP · '+ESC(c.code)+'</small><h3>'+ESC(c.name)+'</h3><p>'+ESC(variants[id]?.special||c.kind)+' • '+ESC(c.origin)+'</p><div class="q4dStats">ATK '+c.atk+'　DEF '+c.def+'　COST '+c.cost+'</div><p>Hệ: '+ESC(c.elements.join(' / '))+'</p><p>'+ESC(c.desc)+'</p><strong>ĐÃ QUÉT · DŨNG CÓ THỂ TRIỆU HỒI</strong></div></article>'}
showArchive=function(fromGame){const list=scans();let body='<div class="q4intro">Hồ sơ dị thể '+list.length+'/'+MON.length+' · Vật chứng nhiệm vụ '+archive.length+'</div>'+ (list.length?list.map(dossierCard).join(''):'<p>Chưa quét dị thể. Đến gần dị thể và bấm E/quét để lưu hình ảnh, hồ sơ và mở thẻ.</p>')+(archive.length?'<h3>VẬT CHỨNG ĐANG MANG VỀ</h3>'+archive.map(a=>'<div class="q4sample"><b>'+ESC(a.name)+'</b> · '+ESC(a.type)+'<p>'+ESC(a.desc)+'</p></div>').join(''):'');ldModal('HỒ SƠ THU THẬP','TRUNG TÂM DỮ LIỆU',body,[['QUAY LẠI',fromGame?play:ldHQ]],'archive5')};
const oldLoad=loadLevel;
function decorate(){Q.cool=[0,0];Q.rush=null;Q.ally=null;Q.people=[];Q.lastTrackAt=-99;
 // Alpha 5: dị thể nhận tên/hồ sơ ngay lúc xuất hiện trong ải (stages444 · q4Enemy); ở đây chỉ còn trùm.
 for(const e of enemies)if(!e.qKind&&!e.ai&&!e.qAI){const pool=['bo','gac','bo','meo','song','cot'];const id=pool[(e.phase||0)%pool.length],v=variants[id];e.qKind=id;e.qSpecialAt=3+(e.phase||0)*.24;e.type=v.type}
 if(boss)boss.qKind='mom';
}
// Cư dân trong ải: tối đa 1 người mỗi ải (không có ở ải trùm), đứng ở chỗ đi tới được.
function placeResident(spec){Q.people=Q.people.filter(n=>n.done&&false);if(!ldAccepted||!spec||spec.boss||typeof q4Spot!=='function')return;if(Math.random()>.42)return;
 const ids=['ngoc','an','han','sen','phuc','tam'],id=ids[Math.floor(Math.random()*ids.length)];if(!ldNPC(id))return;const p=q4Spot(150,[{x:EXIT.x,y:EXIT.y}]);Q.people.push({x:p.x,y:p.y,id,done:false,role:0})}
if(typeof Q4!=='undefined'&&Q4.onEnter)Q4.onEnter.push(spec=>{placeResident(spec);if(boss&&!boss.qKind)boss.qKind='mom'});
loadLevel=function(i,carry=true){oldLoad(i,carry);decorate()};
const oldScan=scan;
scan=function(){const can=mode==='play'&&scanCD<=0;const marked=can?targets(player,160).slice():[],proof=archive.length;oldScan();if(can&&mode==='play'&&scanCD>0){if(archive.length>proof||marked.some(e=>!e.dead&&e.hp>0&&e.marked>0))globalThis.Q75?.scanned();const fresh=marked.map(e=>e.qKind||(e===boss?'mom':null)).filter(Boolean).filter(record);if(fresh.length){toast('HỒ SƠ MỚI · '+[...new Set(fresh)].map(id=>R.byId[id].name).join(' / '));q4Sfx('scan')}refreshDock()}};
const oldNearby=ldNearby;
function nearPerson(){
 if(!globalThis.Q61?.canTalk())return null;
 const selected=globalThis.Q444LivingWorld?.selected;
 return Q.people.find(n=>(!selected||n===selected)&&!n.done&&dist(n,player)<63&&visible(player,n))
}
const oldInteract=ldTryInteract;
ldTryInteract=function(force=false){if(mode!=='play')return false;const sample=specimens.some(s=>!s.got&&dist(s,player)<(ldHas('photo')||ldHas('lens')?130:82));if(!force&&sample)return oldInteract(force);if(oldNearby())return oldInteract(force);
 const n=nearPerson();if(!n)return oldInteract(force);const npc=ldNPC(n.id);
 const choices=n.id==='an'?[['CHIA SẺ DỮ LIỆU',()=>{ldBuff('photo',45);resumePerson(n,'PHÂN TÍCH · TẦM QUÉT TĂNG') }]]:n.id==='han'?[['PHỐI HỢP TẠM THỜI',()=>{ldBuff('haste',25);resumePerson(n,'ĐỒNG MINH · HỒI CHIÊU NHANH')}]]:[['HỖ TRỢ CƯ DÂN',()=>{const p=party[active];p.hp=Math.min(p.maxhp,p.hp+20);resumePerson(n,'CƯ DÂN · HỒI 20 HP')}]];
 ldModal(npc.name,npc.job,'<div class="ldClient">'+ldPortrait(npc)+'<div><b>'+ESC(npc.name)+'</b><p>'+ESC(n.id==='an'?'Tăng tầm quét 45 giây.':n.id==='han'?'Hồi chiêu nhanh trong 25 giây.':'Hồi 20 HP.')+'</p></div></div>',[...choices,['ĐI TIẾP',()=>resumePerson(n,'')]],'encounter5');return true;
};
function resumePerson(n,msg){n.done=true;play();if(msg)toast(msg)}
const summonHeal=12;
const CRYSTALS=[{name:'Thạch Anh Trắng',cost:22,cd:8,col:'#dfefe2',desc:'Khiên 5s và kết tinh kẻ địch quanh mình'},{name:'Tinh Thể Tím',cost:26,cd:7,col:'#c0a1dc',desc:'Bùng nổ diện rộng, sát thương và choáng'},{name:'Nguyệt Thạch Xanh',cost:24,cd:9,col:'#8dcad5',desc:'Hồi máu và đóng băng mục tiêu gần nhất'}];
function skillSpec(index=0){
 if(active>=6&&globalThis.Q27Fight)return globalThis.Q27Fight.spec(index);
 const kit=globalThis.Q82Combat;
 if(kit?.locked(active,index))return {name:kit.base(active,index),locked:true,cost:0,cd:0,desc:'Mở tại Xưởng Sắt → Nâng chiêu'};
 const sample=kit?.sample(active,index);
 if(sample)return sample;
 if(!globalThis.Q80Training?.active){
  const id=globalThis.Q18Book?.id(active,index);
  if(id&&id!=='original'){
   if(active===0&&globalThis.Q18Duy)return Q18Duy.spec(index,nativeSkill(index));
   if(active>0&&globalThis.Q18Crew)return Q18Crew.spec(active,index,id,nativeSkill(index));
  }
 }
 if(kit?.cycle(active,index)){
  const s=nativeSkill(0);
  return {...s,cycle:true,desc:s.desc+' Tự đổi sau khi dùng.'};
 }
 return nativeSkill(index);
}
// 9.9.9d: Duy dạng quái trả chiêu bằng máu (risks64), không tốn EN nữa.
const duyBlood=()=>over>0&&!!globalThis.Q64Risks&&!globalThis.Q59Tap?.active;
function nativeSkill(index){if(active===0)return index===0?{name:'Đột kích Huyết Sắt',cost:duyBlood()?0:25,cd:6,desc:'Lao tới kẻ địch xa nhất trong tầm 420; dạng Quái tầm 520'}:{name:'Giáng Trảo',cost:duyBlood()?0:22,cd:5,desc:'Nhảy xuống kẻ địch mạnh nhất, miễn sát thương, rồi Cuồng Huyết 2 giây'};
 if(active===1)return index===0?{name:'Triệu hồi '+(R.byId[scans()[Q.selected%Math.max(1,scans().length)]]?.name||'dị thể'),cost:32,cd:12,desc:'Gọi dị thể trong 10 giây. Mỗi địch nó hạ hồi '+summonHeal+' HP cho Dũng.'}:{name:'Đổi dị thể',cost:0,cd:0,desc:'Chọn hồ sơ đã quét'};
 if(active>=3)return globalThis.Q72Duo.skillSpec(active,index);
 return index===0?CRYSTALS[Q.crystal]:{name:'Đổi tinh thể',cost:0,cd:0,desc:'Trắng / Tím / Xanh'};
}
function damage(e,n,own=true){if(!e||e.dead)return false;return e===boss?hitBoss(n,own):hitEnemy(e,n,own)}
// Capture only accepted casts. Click, key and public API share this single entry.
function q4Use(index){
 if(active>=6&&globalThis.Q27Fight)return (index===0||index===1)&&globalThis.Q27Fight.act(index?'i':'u');
 if(mode!=='play'||!player||!party[active]||![0,1].includes(index))return false;
 const s=skillSpec(index),fx=globalThis.Q59FX;
 if(s.locked){toast('Chiêu 2 đang khóa · Xưởng Sắt → Nâng chiêu');return false}
 const perform=()=>trySkill(index,s);
 const ok=fx?fx.skill(index,perform,s):perform();
 if(!ok)return false;
 // A successful U or I counts even when a sample or a secondary skill uses
 // different artwork. Rejected inputs and locked slots never reach this line.
 globalThis.Q75?.action('skill',active);
 if(s.cycle){
  if(active===2)Q.crystal=(Q.crystal+1)%CRYSTALS.length;
  else Q.selected=(Q.selected+1)%Math.max(1,scans().length);
 }
 refreshDock();
 globalThis.Q82Combat?.record(index,s);
 return true;
}
const marine=base=>globalThis.Q59FX?.cosmetic?.(0)?.[0]||base;
function trySkill(index,s){const p=party[active];
 if(!s.style18&&!s.sample&&!s.cycle&&index===1&&(active===1||active===2)){if(active===2){Q.crystal=(Q.crystal+1)%CRYSTALS.length;toast('TINH THỂ · '+CRYSTALS[Q.crystal].name)}else{const ids=scans();if(!ids.length){toast('CHƯA CÓ HỒ SƠ DỊ THỂ · QUÉT TRƯỚC');return false}Q.selected=(Q.selected+1)%ids.length;toast('CHỌN TRIỆU HỒI · '+R.byId[ids[Q.selected]].name)}refreshDock();return true}
 if(Q.cool[index]>0||p.energy<s.cost){toast(Q.cool[index]>0?'KỸ NĂNG ĐANG HỒI':'KHÔNG ĐỦ EN');return false}
 const spend=()=>{p.energy-=s.cost;Q.cool[index]=s.cd;player.attack=.32};
 if(s.sample)return globalThis.Q82Combat.cast(s,p,spend);
 if(s.style18)return active===0?globalThis.Q18Duy.cast(index,s,spend):globalThis.Q18Crew.cast(active,index,s,spend);
 if(active>=3){
  if(!globalThis.Q72Duo.cast(index,spend))return false;
  refreshDock();return true;
 }
 if(active===0&&index===0){if(Q.rush)return false;const target=targets(player,over>0?520:420).filter(e=>!globalThis.Q80Combat||Q80Combat.reachable(e,true)).pop();if(!target){toast('KHÔNG CÓ MỤC TIÊU TRONG TẦM LAO');return false}spend();Q.rush={target,left:.95};if(typeof u4Cancel==='function')u4Cancel();if(typeof U4!=='undefined')U4.step=null;player.inv=.65;ring(player.x,player.y,marine('#e3aa80'),50,.35);q4Sfx('rush');toast(s.name);return true}
 if(active===0&&globalThis.Q999)return globalThis.Q999.duyLeap(p,s,spend);
 if(active===0){const list=targets(player,over>0?132:102).filter(e=>!globalThis.Q80Combat||Q80Combat.reachable(e,true));if(!list.length){toast('THIẾT TRẢO · KHÔNG CÓ ĐỊCH');return false}spend();for(let e of list){if(damage(e,p.atk*(over>0?2.2:1.6))===false)continue;e.stun=Math.max(e.stun||0,e===boss?.5:1)}ring(player.x,player.y,marine('#d9806c'),130,.5);q4Sfx('heavy')}
 else if(active===1){const ids=scans(),id=ids[Q.selected%Math.max(1,ids.length)];if(!id){toast('QUÉT DỊ THỂ TRƯỚC KHI TRIỆU HỒI');return false}if(Q.ally){toast('ĐANG CÓ DỊ THỂ HỖ TRỢ');return false}spend();Q.ally={...freeNear(player.x-26,player.y+32),id,left:10,atk:0,face:player.face};ring(Q.ally.x,Q.ally.y,'#87d2b4',75,.6);q4Sfx('summon')}
 else{spend();const tint=globalThis.Q59FX?.cosmetic?.(2,Q.crystal)?.[0]||s.col;if(Q.crystal===0){shield=Math.max(shield,5);for(const e of targets(player,180)){e.stun=e.frozen=e===boss?1.5:2.6;Q30He.tag(e)}ring(player.x,player.y,tint,175,.75)}
 else if(Q.crystal===1){for(const e of targets(player,160)){damage(e,p.atk*(over>0?1.9:1.45));e.stun=Math.max(e.stun||0,.65)}ring(player.x,player.y,tint,160,.6);burst(player.x,player.y,tint,26)}
 else{p.hp=Math.min(p.maxhp,p.hp+22);const e=targets(player,240)[0];if(e){damage(e,p.atk*.8);e.stun=e.frozen=e===boss?1.2:3;Q30He.tag(e)}ring(player.x,player.y,tint,105,.65)}q4Sfx('crystal')}
 toast(s.name.toUpperCase());refreshDock();return true;
}
function updateRush(dt){const r=Q.rush;if(!r)return;const p=player,e=r.target;r.left-=dt;if(!e||e.dead||r.left<=0){Q.rush=null;return}const d=dist(p,e),reach=e===boss?80:41;
 if(d<=reach+.001){const impact=()=>damage(e,party[active].atk*(over>0?2.6:1.7));if((globalThis.QBranch992?QBranch992.rush(r,impact):impact())===false){Q.rush=null;return}globalThis.Q59FX?.rushHit(e);e.stun=Math.max(e.stun||0,e===boss?.6:1.25);p.attack=.35;ring(e.x,e.y,marine('#df9770'),75,.44);q4Sfx('heavy');Q.rush=null;return}
 if(!visible(p,e)){Q.rush=null;return}const dx=(e.x-p.x)/d,dy=(e.y-p.y)/d,step=Math.min(d-reach,720*dt),before={x:p.x,y:p.y};p.dx=dx;p.dy=dy;p.face=IX*dx+IY*dy<0?-1:1;p.inv=Math.max(p.inv,.18);p.attack=.14;moveO(p,dx*step,dy*step,16);if(dist(p,before)<.01)Q.rush=null;else burst(before.x,before.y,marine('#d79070'),3)
}
function updateAlly(dt){
 const a=Q.ally;if(!a)return;
 a.left-=dt;a.atk=Math.max(0,a.atk-dt);
 if(a.left<=0){Q.ally=null;return}
 const t=targets(a,230)[0],dest=t||player,d=dist(a,dest);
 if(d>(t?42:68)){
  const dx=(dest.x-a.x)/d,dy=(dest.y-a.y)/d;
  a.face=IX*dx+IY*dy<0?-1:1;moveO(a,dx*138*dt,dy*138*dt,13);
 }else if(t&&a.atk<=0){
  a.atk=1.1;
  const q=R.byId[a.id];
  globalThis.Q59FX?.allyHit(a,t);
  damage(t,Math.round(12+q.atk/200),false);
  ring(t.x,t.y,variants[a.id].tone,45,.3);q4Sfx('summonHit');
  // Only this summon’s killing blow qualifies. A camera shot, a support
  // hit or a dead target from a prior frame must not trigger a second heal.
  const c=party[1];
  if(t.dead&&active===1&&c?.hp>0&&c.hp<c.maxhp){
   const gain=Math.min(summonHeal,c.maxhp-c.hp);
   c.hp+=gain;hudAt=0;
   ring(player.x,player.y,'#80ffcc',34,.28);
   globalThis.Q4J?.num(player.x,player.y,82,'+'+Math.ceil(gain)+' HP','#80ffcc');
  }
 }
}
function q4Sfx(type){if(mute||!ac||globalThis.Q59FX?.casting())return;const seq={rush:[[120,.2,'sawtooth',.035],[340,.12,'triangle',.03]],heavy:[[80,.18,'triangle',.07],[160,.07,'square',.025]],scan:[[620,.12,'sine',.045],[920,.19,'triangle',.035]],crystal:[[480,.22,'sine',.045],[760,.27,'sine',.03],[1200,.2,'triangle',.015]],summon:[[100,.35,'triangle',.055],[260,.25,'sawtooth',.025]],summonHit:[[100,.1,'square',.018]],blade:[[165,.1,'sawtooth',.025],[400,.06,'triangle',.025]],camera:[[720,.06,'square',.02],[1250,.06,'triangle',.02]],arrow:[[720,.09,'triangle',.03],[1000,.07,'sine',.018]],hurt:[[65,.2,'triangle',.05]],duel:[[425,.11,'triangle',.035],[710,.17,'sine',.035]]}[type]||[];
 for(const args of seq)sound(...args);
 try{if(['heavy','blade','camera','hurt'].includes(type)&&ac.createBuffer){const n=Math.floor(ac.sampleRate*.075),buf=ac.createBuffer(1,n,ac.sampleRate),data=buf.getChannelData(0);for(let i=0;i<n;i++)data[i]=(Math.random()*2-1)*(1-i/n)**2;const src=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();src.buffer=buf;f.type='lowpass';f.frequency.value=type==='camera'?1200:540;g.gain.value=.045;src.connect(f).connect(g).connect(ac.destination);src.start()}}catch{}
}
const oldAttack=attack;attack=function(){const can=mode==='play'&&atkCD<=0&&party[active]?.energy>=5;oldAttack();if(can&&atkCD>0)q4Sfx(['blade','camera','arrow'][active])};
const oldHurt=hurt;hurt=function(n){const p=party[active],hp=p?.hp;oldHurt(n);if(p&&p.hp<hp)q4Sfx('hurt')};
const oldMob=mob25;mob25=function(e,t){const v=variants[e.qKind];if(v&&!e.qAI){const size=globalThis.Q59Size,z=e.c80?.wing?e.z:e.type==='fly'?32+Math.sin(t*5+e.phase)*8:0,q=pr(e.x,e.y,z);light(q[0],q[1]-22,30,v.tone+'38');oldMob(e,t);if(dist(e,player)<220||e.marked>0)label(e.x,e.y,size?z+size.z(size.height(e)):e.type==='fly'?98:69,v.name,v.tone,10)}else oldMob(e,t)};
const oldDraw=draw;draw=function(t){oldDraw(t);if(mode!=='play'||!player)return;
 if(Q.ally){const a=Q.ally,v=variants[a.id],q=pr(a.x,a.y,0),size=globalThis.Q59Size,h=size?.summon(a.id)??(a.id==='mom'?70:50);shadow3(a.x,a.y,h*.36);ctx.save();ctx.filter='drop-shadow(0 0 5px #a4e2b4)';if(globalThis.Q67Art?.frame(a.id))Q67Art.paint(a.id,q[0],q[1],h,a.face,.85);else sprite(v.art,q[0],q[1],h,a.face,.85);ctx.restore();label(a.x,a.y,size?.z(h,9)??65,'◈ '+v.name+' '+Math.ceil(a.left)+'s','#a8e4b9',10)}
 if(globalThis.Q61?.canTalk())for(const n of Q.people){if(n.done||!inView(n.x,n.y,100))continue;q4Resident(n,t)}
};
function q4Resident(n,t){
 const npc=ldNPC(n.id),q=pr(n.x,n.y);
 shadow3(n.x,n.y,15);
 globalThis.V10Residents.draw(ctx,Math.round(q[0]),Math.round(q[1]),64,n.id,t+n.x*.017,false,player.x<n.x?-1:1);
 label(n.x,n.y,90,npc.name,'#e8c697',10);
 if(dist(n,player)<72)label(n.x,n.y,103,'E · NÓI CHUYỆN','#b9d8a1',9)
}
// Distinct creature specials augment, rather than replace, the existing movement AI.
// Each emits a readable warning ring and can be dodged; it never records a scan by itself.
function q4EnemyTick(dt){
 for(const e of enemies){if(e.dead||!e.qKind||e.qAI||e.c80?.hold)continue;const id=e.qKind,v=variants[id];if(e.stun>0||e.frozen>0){e.qWarn=null;continue}
  const d=dist(e,player);
  if(e.qWarn){e.qWarn.left-=dt;if(e.qWarn.left>0)continue;const at=e.qWarn;e.qWarn=null;
   if(!Q76Danger.open(e,player))continue;
   if(['cot','loc','bao','song'].includes(id)){
    const a=Math.atan2(at.y-e.y,at.x-e.x),offsets=id==='loc'?[-.15,.15]:[0];
    for(let off of offsets)projectiles.push({x:e.x,y:e.y,z:26,vx:Math.cos(a+off)*170,vy:Math.sin(a+off)*170,life:1.4,enemy:true,dmg:id==='cot'?8:7,color:v.tone});
   }else if(d<105){
    if(id==='hoa'){hurt(7);e.hp=Math.min(e.max,e.hp+7)}
    else if(id==='meo'||id==='bo'){const dx=(player.x-e.x)/(d||1),dy=(player.y-e.y)/(d||1);moveO(e,dx*Math.min(42,Math.max(0,d-28)),dy*Math.min(42,Math.max(0,d-28)),14);if(dist(e,player)<45&&Q76Danger.open(e,player))hurt(8)}
    else if(id==='gac'){hurt(10);ring(e.x,e.y,v.tone,105,.3)}
   }
   continue;
  }
  if(areaTime<e.qSpecialAt||d>235||!visible(e,player))continue;
  const ranged=['cot','loc','bao','song'].includes(id);if(!ranged&&d>120)continue;
  e.qSpecialAt=areaTime+(ranged?6.5:7.7);e.qWarn={left:.65,x:player.x,y:player.y,ranged};
 }
}
const oldUpdate=update;
update=function(dt){if(mode==='play'){Q.cool=Q.cool.map(v=>Math.max(0,v-dt));updateRush(dt);updateAlly(dt);globalThis.Q72Duo?.tick(dt)}oldUpdate(dt);if(mode==='play'){q4EnemyTick(dt);refreshDock();if(areaTime-Q.lastTrackAt>2){Q.lastTrackAt=areaTime;q4ChooseMusic(false)}}};
// Preserve original beats, switch to original extra loops depending on context.
const tracks={menu:'assets/q444/menu-fossil.mp3',city:'assets/hem-444-midnight.mp3',sewer:'assets/cong-b3-low-frequency.mp3',combat:'assets/q444/combat-iron.mp3',boss:'assets/q444/boss-pressure.mp3',duel:'assets/q444/duel-tape.mp3'};
function q4Track(){if(mode==='duel5'||mode==='duelEnd5')return 'duel';if(mode==='play'){if(boss?.awake&&!boss.dead&&dist(boss,player)<420)return 'boss';if(typeof U4!=='undefined'&&U4.combat)return 'combat';return stage===1||stage===3?'sewer':'city'}return 'menu'}
function q4ChooseMusic(force=false){if(globalThis.Q4Music)return;if(mute||(!ldAudioUnlocked&&!force))return;const name=q4Track(),m=$('music');if(!m)return;
 if(Q.track===name&&!force)return;try{if(m.getAttribute('src')!==tracks[name]){m.src=tracks[name];Q.track=name}m.loop=true;m.volume=name==='combat'||name==='boss'?.29:.36;const p=m.play();if(p?.then)p.then(()=>{ldAudioUnlocked=true;ldMusicLabel()}).catch(()=>{});else Q.track=name}catch{}
}
ldStartMusic=function(){q4ChooseMusic(true)};
const oldToggleMute=toggleMute;toggleMute=function(){oldToggleMute();if(!mute)q4ChooseMusic(true)};
// Pull the trigger on contact, including a second finger on a moving stick.
// Preserve keyboard and switch-device activation (click.detail === 0).
function bindSkill(button,index){
 let contact=false;
 button.addEventListener('pointerdown',e=>{
  if(e.button!==0||mode!=='play'||button.disabled)return;
  e.preventDefault();e.stopPropagation();contact=true;
  inputSkill(index,e.pointerId);
 });
 button.addEventListener('pointercancel',()=>{contact=false});
 button.addEventListener('click',e=>{
  e.stopPropagation();
  const duplicate=contact&&e.detail!==0;contact=false;
  if(!duplicate)inputSkill(index);
 });
}
function inputSkill(i,pointerId){
 if(mode!=='play')return;
 const b=$('q4skill'+i);
 if(b?.classList){
  b.classList.add('pressed');
  setTimeout(()=>b.classList.remove('pressed'),115);
 }
 if(!globalThis.Q13Feel?.latch(i,pointerId)){
  const accepted=q4Use(i);
  globalThis.Q140Lenh?.verdict(i,accepted);
 }
}
function buildDock(){const root=document.getElementById('u4')||document.getElementById('viewport');if(!root||typeof root.appendChild!=='function')return;const el=document.createElement('div');el.id='q4skills';el.className='hidden';el.innerHTML='<button id="q4skill0" type="button" aria-label="Kỹ năng đặc biệt U hoặc R"><b>U</b><span></span><small></small></button><button id="q4skill1" type="button" aria-label="Kỹ năng phụ I hoặc V"><b>I</b><span></span><small></small></button><button id="q4dossierBtn" type="button" aria-label="Mở hồ sơ dị thể"><b>B</b><span>Hồ sơ</span><small>QUÁI ĐÃ QUÉT</small></button>';root.appendChild(el);Q.dock=el;for(let i=0;i<2;i++)bindSkill(document.getElementById('q4skill'+i),i);document.getElementById('q4dossierBtn').addEventListener('click',e=>{e.stopPropagation();if(mode==='play')showArchive(true)});refreshDock()}
function refreshDock(){if(!Q.dock||!party[active])return;Q.dock.classList.toggle('hidden',mode!=='play');if(globalThis.Q59Verbs?.refresh())return;for(let i=0;i<2;i++){let b=$('q4skill'+i),s=skillSpec(i);b.querySelector('span').textContent=s.name;b.querySelector('small').textContent=Q.cool[i]>0?Q.cool[i].toFixed(1)+'s':s.cost?s.cost+' EN · '+s.cd+'s':'CHỌN';b.title=s.desc;b.disabled=!!s.locked||Q.cool[i]>.01||party[active].energy<s.cost}}
const oldUi=ui;ui=function(v){oldUi(v);if(Q.dock)Q.dock.classList.toggle('hidden',!v);refreshDock()};
document.addEventListener('keydown',e=>{if(mode!=='play'||e.repeat)return;const k=(e.key||'').toLowerCase();if(k==='u'||k==='i'||k==='r'||k==='v'){e.preventDefault();inputSkill(k==='u'||k==='r'?0:1)}if(k==='b'){e.preventDefault();showArchive(true)}});
const oldHow=how;how=function(fromGame=false){oldHow(fromGame);const d=$('dialog');if(d&&typeof d.insertAdjacentHTML==='function')d.insertAdjacentHTML('beforeend','<div class="q4intro"><b>U / R</b> kỹ năng đặc biệt · <b>I / V</b> mở chiêu 2 ở Nhiệm vụ → Chiêu · <b>B</b> hồ sơ. Bấm 1 hoặc 2 gọi đồng đội. Trong 2 giây, đánh trúng địch có dấu đôi để hồi tối đa 10 EN một lần.</div>')};
// New score duel — deck selection uses only collected cards; loaners are practice-only.
ldCards=function(){const owned=LD.cards.filter(id=>R.byId[id]);let html='<div class="q4intro">Đấu điểm · 5 lượt · 1 điểm cho mỗi lượt thắng. Chọn TẤN CÔNG (ATK) hoặc PHÒNG THỦ (DEF). Năng lượng đầu 5, hồi 3/lượt, tối đa 9. Cộng hưởng cùng hệ +350, cùng nguồn gốc +300 và quen địa bàn +200 (xét hai thẻ trước). Khắc hệ +450. Máu → Sắt → Điện → Máu; Ảnh → Bóng → Tinh thể → Ảnh; Ô nhiễm → Thủy → Hư Không → Ô nhiễm.</div><div class="q4cardGrid">'+owned.map(id=>cardHTML(R.byId[id])).join('')+'</div>';ldModal('KHO THẺ BÀI','HỒ SƠ VẬT CHỨNG',html,[['ĐẤU ĐIỂM',deckScreen],['HỒ SƠ DỊ THỂ',()=>showArchive(false)],['VỀ TRỤ SỞ',ldHQ]],'cards5')};
function deckScreen(){const owned=LD.cards.filter(id=>R.byId[id]);if(!Q.deck)Q.deck=owned.slice(0,8);Q.deck=Q.deck.filter(id=>owned.includes(id));let count=Q.deck.length;
 let html='<div class="q4intro">Chọn tối đa 8 thẻ đã sở hữu. Nếu ít hơn 6, bàn tập cho mượn đủ 6 thẻ (không thêm vào kho). Chọn địa bàn trước khi đấu.</div><div class="q4deckList">'+owned.map((id,i)=>'<button class="q4pick '+(Q.deck.includes(id)?'chosen':'')+'" id="q4pick'+i+'">'+ESC(R.byId[id].name)+' <span>'+R.byId[id].cost+' EN · '+(Q.deck.includes(id)?'✓':'＋')+'</span></button>').join('')+'</div><p>Đã chọn '+count+'/8</p><label for="q4terrain">Địa bàn</label><select id="q4terrain">'+R.terrains.map(t=>'<option>'+ESC(t)+'</option>').join('')+'</select>';
 ldModal('CHỌN ĐỘI HÌNH','ĐẤU TẬP KÍNH GỈ',html,[['BẮT ĐẦU',()=>startDuel($('q4terrain').value||'Đô thị')],['QUAY LẠI',ldCards]],'deck5');owned.forEach((id,i)=>$('q4pick'+i).onclick=()=>{if(Q.deck.includes(id))Q.deck=Q.deck.filter(x=>x!==id);else if(Q.deck.length<8)Q.deck.push(id);deckScreen()})}
function startDuel(terrain='Đô thị'){Q.match=R.makeMatch(LD.cards,Q.deck||LD.cards,terrain);q4DuelScreen();q4ChooseMusic(true)}
ldBeginDuel=deckScreen;
function q4DuelScreen(){const m=Q.match;if(!m)return ldCards();const standing='<div class="q4score"><div><small>ĐỘI 444</small><strong>'+m.p.points+'</strong><span>EN '+m.p.energy+'/9</span></div><div><small>LƯỢT</small><strong>'+Math.min(m.turn,m.max)+'/5</strong><span>'+ESC(m.terrain)+'</span></div><div><small>KÍNH GỈ</small><strong>'+m.e.points+'</strong><span>EN '+m.e.energy+'/9</span></div></div>';
 const log=m.log.length?'<div class="q4log">'+m.log.map(z=>'<p><b>L'+z.turn+' · '+ESC(R.byId[z.a]?.name||'Bỏ lượt')+' '+z.pa.value+' / '+ESC(R.byId[z.b]?.name||'Bỏ lượt')+' '+z.pb.value+'</b> → '+(z.winner==='p'?'THẮNG':z.winner==='e'?'THUA':'HÒA')+'<small>'+ESC(z.pa.notes.join(' · ')||'Không có hiệu ứng')+' | Địch: '+ESC(z.pb.notes.join(' · ')||'—')+'</small></p>').join('')+'</div>':'';
 if(m.finished){const won=m.p.points>m.e.points,tie=m.p.points===m.e.points;if(!m.rewarded){m.rewarded=true;LD.duels++;if(won)LD.coins+=100;ldSave()}ldModal(won?'THẮNG ĐẤU ĐIỂM':tie?'HÒA':'THUA ĐẤU ĐIỂM','KẾT QUẢ',standing+log+'<p>'+(won?'+100 xu.':'Không mất thẻ hay xu.')+'</p>',[['ĐẤU LẠI',deckScreen],['VỀ KHO',()=>{Q.match=null;ldCards();q4ChooseMusic(true)}]],'duelEnd5');return}
 const plan=R.aiPlan(m),bc=R.byId[plan.id];let html=standing+'<div class="q4telegraph"><b>TÍN HIỆU ĐỊCH</b> '+(bc?ESC(bc.elements.join('/'))+' · '+ESC(bc.origin)+' · COST '+bc.cost:'Địch dự kiến bỏ lượt')+' <small>Thế đánh được giữ kín cho tới khi lật thẻ.</small></div>'+log+'<div class="q4cardGrid">'+m.p.hand.map((id,i)=>'<div class="q4duelCard">'+cardHTML(R.byId[id],m.loans.includes(id))+'<div class="q4duelActions"><button id="q4a'+i+'" '+(!R.legal(m.p,id,'attack')?'disabled':'')+'>ATK</button><button id="q4g'+i+'" '+(!R.legal(m.p,id,'guard')?'disabled':'')+'>DEF</button>'+(id==='hoa'?'<button id="q4h'+i+'" '+(!R.legal(m.p,id,'attack',true)?'disabled':'')+'>HIẾN TẾ +1 EN</button>':'')+'</div></div>').join('')+'</div>';
 ldModal('ĐẤU ĐIỂM','MỖI LƯỢT MỘT THẺ',html,[['BỎ LƯỢT · GIỮ EN',()=>duelMove(null,'pass')],['DỪNG ĐẤU',()=>{Q.match=null;ldCards();q4ChooseMusic(true)}]],'duel5');
 m.p.hand.forEach((id,i)=>{$('q4a'+i).onclick=()=>duelMove(id,'attack');$('q4g'+i).onclick=()=>duelMove(id,'guard');if(id==='hoa')$('q4h'+i).onclick=()=>duelMove(id,'attack',true)})
}
function duelMove(id,stance,extra=false){if(!R.resolve(Q.match,id,stance,extra))return false;q4Sfx('duel');q4DuelScreen();return true}
buildDock();decorate();
globalThis.Q444Next={state:Q,nearPerson,record,scans,skillSpec,useSkill:q4Use,startDuel,duelMove,variants,chooseMusic:q4ChooseMusic};
})();
