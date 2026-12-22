// QUẬN 444 · Phố Khối 5.9. One extra contract in the original district engine.
// No new canvas, player loop, camera, inventory, or campaign replacement.
(function(){
'use strict';
const G=globalThis, maps=G.Q4DEM_MAPS, sg=G.Q4SG, city=G.Q4KHOI;
if(!maps||!sg||!city)return;
const KEY='qt444-nhieusong-v1', gold='#ffd074',cyan='#81f4dc',red='#ff5966',white='#fff3d8';
const colors=['#ffc36c','#66e6f5','#ffcf86'];
// Self-contained game contract. The crew never explains the origin of the signal.
const objects=['LOA MẤT DÂY','CUỘN CÁP B3','MÁY THU BÊN BẾN'];
const evidence=[
 'Đầu dây loa đứt từ lâu. Vậy mà ngay sau câu của anh còn có tiếng ai gõ muỗng.',
 'Ba nhịp muỗng, hai nhịp ống nước. Khoan rút dây. Có người đang đánh nhịp theo anh đó.',
 'Máy thu còn chạy. Mỗi lần anh đếm tới hai, kim nhảy như có cả đám người hít vào.'
];
const memories=[
 'Cạch. Cạch. Cạch. “Nó cứ đếm một, hai hoài. Để cô gõ cho nó vô bài.”',
 'Hai tiếng cốc khô trên ống sắt. “Cô Tư ở trên gõ nhanh quá. Cho chú bắt nhịp lại coi.”',
 'Tiếng chuông xe lắc theo đúng nhịp. “Chừng nào nó hát vậy bây? Tới hồi nó hát nhớ kêu bà dậy nghen.”'
];
const outcomes=[
 ['Đúng giờ','Duy ngắt điện. Tín chuyển đủ tiền. Sáng đó, trong phòng thu, Duy đếm một, hai. Anh chờ một lát rồi hỏi qua tấm kính. “Có ai gõ giùm em nhịp ba được không?”'],
 ['Chỗ trống','Dũng bấm quay. Duy rap một hơi cho tới lúc hết mưa. Xem lại, giữa mỗi câu đều có một khoảng im vừa đủ dài. Linh hỏi anh chừa cho ai. Duy nghe lại từ đầu.'],
 ['Lần đầu lên sóng','Linh nối ba đoạn âm thanh. Dũng đặt máy xuống để vỗ tay. Duy vừa rap được hai câu thì quên lời. Từ quán cô Tư, có người hát tiếp. Lần này Duy ra hiệu cho Dũng cứ để máy chạy.']
];
const exchanges=[
 ['Duy','Tao ước được lên sóng có một lần. Giờ người ta trả tiền cho tao tắt.'],
 ['Dũng','Tui tua lại rồi. Sau mỗi câu của ông, dưới này có người gõ trả lời.'],
 ['Linh','Chỗ này bắt được tín hiệu rõ nhất. Để em nghe riêng từng tiếng trước khi mình tắt máy.']
];
const tips=['Hổ vồ rồi chạy ngược. Lách khỏi đường đỏ.','Né vòng đỏ hoặc nhảy khi Tay Trời giáng xuống.','Né chùm sóng âm. Nhặt lại xu vàng để hồi năng lượng.'];
const lines={
 'co-tu':'Cô rút phích rồi mà cái loa vẫn nói. Con nghe thử đoạn cô thu lúc dọn hàng nè.',
 'chu-bay':'Dưới này âm chạy dọc đường ống ra tận bến. Con áp tai vô nghe thử.',
 'ba-ve-chai':'Bà đạp xe theo tiếng hát ra đây. Ngộ cái, hễ bà dừng xe là nó cũng ngừng.',
 'muc':'Để ý chân con hổ. Bóng chạy về chỗ cũ trước nó một nhịp.',
 'reu':'Trên trần cống, tụi mình vẫn đang kêu cứu. Đừng có ngước lên lâu.',
 'ket':'Máy đòi trả nợ bằng giọng nói. Tắt nó trước khi nó học được giọng của mày.',
 'anh-dai':'Qua khỏi đầu hẻm nhớ nhìn sau lưng. Có thứ bắt chước bước chân người.',
 'bac':'Đánh dấu bằng máy quét trước khi lao vào. Trên ảnh nó đứng yên một nhịp.',
 'be-ti':'Có người để quên một cái ghế. Hồi nãy em thấy nó tự đi kiếm chủ.',
 'hoa':'Cái bếp than cuối đường vẫn cháy dù chủ quán đã nghỉ từ năm ngoái.',
 'ong-sau':'Tụi nó chạy trong mưa mà không để dấu chân. Nhìn kỹ bóng thôi.',
 'khong-so':'Đừng đọc số trên vé thành tiếng. Bãi xe này giữ cả người.'
};
function readBook(){
 let scans=0;
 try{scans=JSON.parse(Q98Save.local.getItem('qt444-dem-v1'))?.scans&7}catch{}
 try{
  const save=JSON.parse(Q98Save.local.getItem(KEY));
  if(save && typeof save==='object')return {scans:scans|(save.scans&7),ends:save.ends&7};
 }catch{}
 return {scans,ends:0};
}
const book=readBook();
function remember(){try{Q98Save.local.setItem(KEY,JSON.stringify(book))}catch{}}
const state={bits:0,seen:new Set(),coins:[],echo:[],ending:-1,streak:[],timer:0};
function here(){return Q4.spec?.dem===true}
// Story tapes keep slots 0–2 even when the contract has extra combat stops.
function chapter(){return Q4.spec?.chapter}
function map(){return maps[chapter()]}
const relays=[
 {theme:'demEcho',name:'PHÒNG VỌNG B3',base:'bom',z:1,zone:1,kinds:['cabinet','pump'],
  wave:['bat','nhieu','spit','trieu-cuong','pounce']},
 {theme:'demCable',name:'BÃI CÁP BẾN 7',base:'cont',z:0,zone:3,kinds:['container','warehouse'],
  wave:['kim','vo','bat','pounce','tru-dien','mai']}
];
for(const r of relays){
 Q4_THEMES[r.theme]={...Q4_THEMES[r.base],name:r.name};
 city.DENS[r.theme]=city.DENS[r.base]??0;
}
function contract(){
 const ri=clamp(ldRank(),0,LD_RANKS.length-1),rank=LD_RANKS[ri],base=ldMake(rank);
 const k=9+relays.slice(0,q4StageCount({rank,dem:true})-maps.length).reduce((sum,r)=>sum+r.wave.length,0);
 return {...base,id:'DEM-'+Date.now(),dem:true,rank,ri,zone:0,npc:'tin',title:'Nhiễu sóng',cat:'Truy vết',
  desc:'Duy, giọng ông đang lặp trên loa cả hẻm. Lần theo đường dây tới bến kênh, ngắt sóng trước khi chợ mở.',
  condition:'Đêm mưa · 04:44',c:3,s:3,k,optS:0,optK:0,boss:false,evt:'none',mod:'thuong',recommend:1,
  coins:Math.round(base.coins*1.25),xp:base.xp+80};
}
for(const [i,m] of maps.entries()){
 const theme='sg_'+m.id;
 Q4_THEMES[theme]={name:m.name,z:i===1?1:0,zone:i===1?1:0,tiles:m.palette};
 city.DENS[theme]=[3,0,2][i];
}
const art=(m,monster=false)=>monster?'assets/tape/monsters/'+m.monster+'.webp':'assets/hem/district-'+maps.indexOf(m)+'.webp';
const board=ldBoard;
ldBoard=function(){
 const answer=board.apply(this,arguments);
 const tray=$('dialog').querySelector('.ldActions');
 if(mode==='board'&&tray&&!tray.querySelector?.('#demOrder')){
  const button=document.createElement('button');button.type='button';button.id='demOrder';button.className='secondary';
  button.textContent='▣  NHIỄU SÓNG';button.onclick=()=>ldBrief(contract());tray.prepend(button);
 }
 return answer;
};
const brief=ldBrief;
ldBrief=function(c){
 const r=brief.apply(this,arguments);
 if(c?.dem){
  const box=$('dialog').querySelector('.briefHero');
  if(box){
   const label=box.querySelector('small');if(label)label.textContent='Hẻm Kim Giây → B3 → Bến Kênh';
   $('dialog').scrollTop=0;
  }
  const summary=$('dialog').querySelector('.file60 summary');
  if(box)(summary||box).insertAdjacentHTML('afterend','<div class="demRoute">'+maps.map(m=>'<div style="background-image:url('+art(m)+')"><b>'+m.name+'</b><a href="'+m.url+'" target="_blank" rel="noopener noreferrer">♪ '+m.song+' · YouTube</a></div>').join('')+'</div>');
 }
 return r;
};
const oldOptional=ldOptional;
ldOptional=function(c,progress){
 if(!c?.dem)return oldOptional.apply(this,arguments);
 if(!progress)return 'Thu 3 băng cư dân để mở kết thứ ba';
 return 'Băng cư dân '+bits(state.bits)+'/3'+(here()&&!(state.bits&(1<<chapter()))?' · '+(buildings.find(b=>b.record===chapter())?.sgActor?.name||map().name):'');
};
const oldPlan=q4MakePlan;
q4MakePlan=function(c){
 if(!c?.dem)return oldPlan.apply(this,arguments);
 const n=q4StageCount(c),out=[];
 for(const [i,m] of maps.entries()){
  out.push({dem:true,chapter:i,i:out.length,n,sg:m.id,theme:'sg_'+m.id,z:i===1?1:0,zone:i===1?1:0,down:i===0,
   boss:false,kinds:[],kiosk:null,needC:i+1,needS:i+1,addC:1,addS:1,kill:3});
  if(i>=n-maps.length)continue;
  const r=relays[i];
  out.push({relay:i+1,i:out.length,n,theme:r.theme,z:r.z,zone:r.zone,down:false,boss:false,
   kinds:[...r.kinds],kiosk:null,needC:i+1,needS:i+1,addC:0,addS:0,kill:r.wave.length});
 }
 return out;
};
const layout=q4Layout;
q4Layout=function(spec){
 if(!spec?.dem)return layout.apply(this,arguments);
 const m=maps[spec.chapter];
 // Pass the actual map through 5.4's reachability + shop placement and 5.5's volume pass.
 sg.MAPS[m.id]=m;
 try{return layout.apply(this,arguments)}finally{delete sg.MAPS[m.id]}
};
const onRoom=(spec,index)=>{
 route=[];nextRoute=0;cells=null;
 state.coins=[];state.echo=[];state.streak=[];state.timer=0;state.seen.clear();
 if(index===0){state.bits=0;state.ending=-1}
 const i=spec.chapter;
 G.Q59Reel?.enter(spec,i);
 if(spec.relay){
  // Reuse the engine's reachable spawn points and telegraphed wave timings.
  const squad=relays[spec.relay-1].wave;
  Q4.spawns.forEach((slot,j)=>{slot.type=squad[j]});
  Q4.waves=[squad.slice(Q4.spawns.length)];
  return;
 }
 if(!spec.dem)return;
 const m=maps[i];sg.img(art(m,true));
 // Two Saigon encounters, then the local guardian, with the native wave delay.
 Q4.waves=[['dem'+i]];
 Object.assign(specimens[0],{name:objects[i],type:['Máu','Sắt','Dữ liệu'][i],desc:evidence[i],dem:i});
 const people=buildings.filter(b=>b.kind==='sgnpc');
 if(people.length)people[0].record=i;
 // Scenic structures are genuine meshes in the world draw queue, not solid traps.
 for(let j=0;j<3;j++){
  const [x,y]=[[[328,395],[617,210],[872,490]],[[325,303],[608,183],[859,466]],[[217,247],[598,257],[854,460]]][i][j];
  buildings.push({kind:'demLight',x,y,w:3,d:3,h:108,solid:false,seed:j});
 }
};
Q4.onEnter.push(onRoom);
const chooseEvent=ldChooseEvent;
ldChooseEvent=function(){const r=chooseEvent.apply(this,arguments);if(ldContract?.dem)ldEvent={type:'none',done:true};return r};
const originalEnemy=q4Enemy;
q4Enemy=function(type,x,y,k){
 if(!here()||type!=='dem'+chapter())return originalEnemy.apply(this,arguments);
 const i=chapter();
 let e=originalEnemy('pounce',x,y,k),hp=Math.round([165,208,255][i]*(.95+.12*ldContract.ri));
 // Let regular hit, stun, bleed, scan, experience and reward logic see one normal enemy.
 delete e.sg;delete e.sgName;delete e.qKind;delete e.qAI;
 Object.assign(e,{hp,max:hp,dem:i,ai:true,type:'dem',cool:1.25,st:'track',turn:0,trail:[]});
 G.Q59Sound?.play('boss',active,{stage:i});
 toast(tips[i]);return e;
};
function nearResident(){
 if(!ldAccepted||!Q4.spec?.sg||!player||!G.Q61?.canTalk())return null;
 const near=buildings.filter(b=>b.kind==='sgnpc'&&!state.seen.has(b)&&dist(player,b)<78&&visible(player,b));
 const selected=G.Q444LivingWorld?.selected;
 if(selected)return near.includes(selected)?selected:null;
 return near.find(b=>b.record!=null)||u4Nearest(near);
}
const oldInteract=ldTryInteract;
ldTryInteract=function(force=false){
 // Give marked targets priority over incidental dialogue, never consume the scan on an NPC.
 if(!force&&mode==='play'&&here()&&targets(player,160).some(e=>e.dem!=null))return false;
 const b=nearResident();
 if(mode!=='play'||!b||ldNearby()||(!force&&specimens.some(o=>!o.got&&dist(player,o)<(ldHas('lens')||ldHas('photo')?130:82)&&visible(player,o))))return oldInteract.apply(this,arguments);
 let n=b.sgActor,record=b.record!=null;
 const accept=id=>{
  state.seen.add(b);if(record)state.bits|=1<<b.record;
  if(id==='heal'){const hero=party[active];hero.hp=Math.min(hero.maxhp,hero.hp+30);shield=Math.max(shield,1)}
  else{ldBuff('photo',55);ldBuff('energy',55)}
  const resume=()=>{play();toast((record?'ĐÃ GIỮ BĂNG · ':'')+(id==='heal'?'HỒI MÁU + KHIÊN':'TĂNG TẦM QUÉT + HỒI NĂNG LƯỢNG'))};
  if(!record){resume();return}
  const [who,line]=exchanges[b.record];
  ldModal('Nghe lại đoạn băng','BĂNG CƯ DÂN 0'+(b.record+1),
   '<section class="witness61"><div><small>Linh · '+evidence[b.record]+'</small><p>'+who+' · '+line+'</p></div></section>',
   [['TIẾP TỤC',resume]],'demTalk');
 };
 if(record&&!G.Q59Reel){
  // A resident's three spoon taps, pipe knocks or bike bell live under the dialogue.
  const soundId=b.record;
  const notes=[[920,920,1160],[235,198],[1460,1820]][soundId];
  notes.forEach((hz,n)=>setTimeout(()=>{
   if(mode==='demTalk'&&here()&&chapter()===soundId)sound(hz,soundId===2?.27:.085,'triangle',.05);
  },n*(soundId===0?180:245)));
 }
 ldModal(n.name,record?'BĂNG CƯ DÂN 0'+(b.record+1):'CHUYỆN BÊN ĐƯỜNG',
 record&&G.Q59Reel ? G.Q59Reel.resident(b.record,n,lines[n.id],memories[b.record]) :
 '<div class="ldClient"><img class="demFace" src="'+n.asset+'" alt=""><p>'+(lines[n.id]||'Đi cẩn thận nghen.')+'</p></div>'+
 (record?'<p class="demTape">▣　'+memories[b.record]+'</p>':''),
 [['NHẬN CƠM · HỒI 30 HP + KHIÊN',()=>accept('heal')],['NHẬN PIN MÁY QUÉT',()=>accept('scan')],['ĐỂ SAU',()=>play()]],'demTalk');
 if(record)G.Q59Reel?.listen(true);
 return true;
};
const oldScan=scan;
scan=function(){
 const running=mode==='play'&&here()&&scanCD<=0;
 const e=running&&targets(player,160).find(e=>e.dem!=null);
 const result=oldScan.apply(this,arguments);
 if(running&&mode==='play'&&scanCD>0){
  if(e&&!(book.scans&(1<<e.dem))){book.scans|=1<<e.dem;remember();toast('HỒ SƠ MỚI · '+map().boss+' · '+tips[e.dem])}
 }
 return result;
};
const oldFinish=finish;
function returnToStreet(){
 const pos=freeNear(EXIT.x-88,EXIT.y);player.x=pos.x;player.y=pos.y;play();
}
finish=function(win){
 if(!win||!here()||!q4Final()||!ldReady()||state.ending!==-1||!ldAccepted)return oldFinish.apply(this,arguments);
 const choices=[['NGẮT SÓNG',()=>settle(0)],['THU MỘT ĐOẠN TRƯỚC KHI TẮT',()=>settle(1)]];
 if(state.bits===7)choices.unshift(['GHÉP NHỊP CỦA CẢ HẺM',()=>settle(2)]);
 choices.push(['QUAY LẠI PHỐ',returnToStreet]);
 const deck=G.Q59Reel?.deck(state.bits)||'<p>Đã thu '+bits(state.bits)+'/3 băng cư dân.</p>';
 ldModal('Sau nhịp hai','BẾN KÊNH · RẠNG SÁNG',deck+
  '<p>“Một, hai…” Linh đặt tay lên công tắc. Dũng quay ống kính về phía Duy. “Lần đầu nhạc ông lên đài đó. Ông muốn giữ đoạn nào?”</p>',choices,'demEnd');
 G.Q59Reel?.listen();
};
const bits=n=>Number(!!(n&1))+Number(!!(n&2))+Number(!!(n&4));
function settle(i){
 if(state.ending!==-1)return;
 state.ending=i;book.ends|=1<<i;remember();
 ldModal(outcomes[i][0],'NHIỄU SÓNG · '+bits(book.ends)+'/3 KẾT',
  (i===2&&G.Q59Reel?G.Q59Reel.deck(state.bits,true):'<img class="demDawn" src="assets/hem/district-2.webp" alt="Chuyến đò sớm dưới cầu lúc bình minh">')+'<p>'+outcomes[i][1]+'</p>',
  [['TRẢ HỢP ĐỒNG',()=>{if(ldRewarded)return;const earned=state.bits===7?ldContract.bonus:0;ldContract.xp+=earned;try{oldFinish(true)}finally{ldContract.xp-=earned}}]],'demReceipt');
 if(i===2)G.Q59Reel?.listen(true);
}

// Elite AI stays in district25's movement, collision, status and hit pipeline.
function walk(e,tx,ty,speed,dt){
 const x=tx-e.x,y=ty-e.y,v=Math.min(1,speed*dt/(Math.hypot(x,y)||1));
 moveO(e,x*v,y*v,14);
}
function track(e,p,dt){
 const d=dist(e,p),los=visible(e,p);
 if(!los){
  // Follow a bend in the same clear grid used by the level generator.
  if(!e.corner||e.routeAt<areaTime||dist(e,e.corner)<17){
   e.routeAt=areaTime+.65;e.corner=null;
   let best=1e6;
   for(const [x,y] of Q4.cells||[]){
    const v={x,y},a=dist(v,e);if(a<40||a>265||!visible(e,v))continue;
    let k=dist(v,p)+.22*a+(visible(v,p)?0:160);
    if(k<best){best=k;e.corner=v}
   }
  }
  const v=e.corner||p;walk(e,v.x,v.y,93,dt);return;
 }
 if(d>150)walk(e,p.x,p.y,e.dem===0?118:82,dt);
 else if(d<78&&e.dem!==0)moveO(e,(e.x-p.x)*dt,(e.y-p.y)*dt,14);
 if(d>(e.dem===0?246:332)||e.cool>0)return;
 e.st='aim';e.turn++;e.t=e.duration=(e.hp<e.max*.44?.76:1.07);
 e.start={x:e.x,y:e.y};e.lock={x:p.x,y:p.y};e.angle=Math.atan2(p.y-e.y,p.x-e.x);
 if(e.dem===0){
  for(let j=5;j<=62;j+=5){
   let x=p.x+Math.cos(e.angle)*j,y=p.y+Math.sin(e.angle)*j;
   if(!clearAt(x,y,15))break;
   e.lock={x,y};
  }
 }
 sound(330+e.dem*141,.15,'triangle',.065);
}
function fire(e,angle,v,x=e.x,y=e.y){
 projectiles.push({x,y,z:18,vx:Math.cos(angle)*v,vy:Math.sin(angle)*v,life:2.2,dmg:9*ldDifficulty(),enemy:true,
  color:e.dem===1?'#60e7ff':'#ff935c',debt:e.dem===2});
}
function rest(e){e.st='track';e.cool=e.hp<e.max*.44?1.3:1.85;e.z=0}
function contact(e,p,damage){
 if(p.z>32||e.tag)return;
 e.tag=true;
 if(p.dash>0){perfect(e);return}
 hurt(damage*ldDifficulty());
}
function perfect(e){
 if(e.perfect===e.turn)return;
 e.perfect=e.turn;e.marked=3;gainCharge(15);ring(player.x,player.y,cyan,58,.35);sound(910,.18,'triangle',.04);
 toast('NÉ CHUẨN · +15 QUÁ TẢI · LỘ ĐIỂM YẾU');
}
const oldAI=q4AI;
q4AI=function(e,p,dt){
 if(e.dem==null)return oldAI.apply(this,arguments);
 if(e.frozen>0||e.stun>0)return true;
 e.cool-=dt;e.t-=dt;
 if(e.st==='track'){
  e.dir=IX*(p.x-e.x)+IY*(p.y-e.y)>0?-1:1;track(e,p,dt);
 }else if(e.st==='aim'&&e.t<=0){
  e.tag=false;
  if(!e.dem){e.st='leap';e.t=.42;e.path=[{x:e.x,y:e.y}]}
  else if(e.dem===1){
   ring(e.lock.x,e.lock.y,red,105,.36);burst(e.lock.x,e.lock.y,cyan,24);sound(68,.34,'sawtooth',.055);
   if(dist(p,e.lock)<102)contact(e,p,19);
   if(e.turn%2===0||e.hp<e.max*.5)for(let k=0;k<9;k++)fire(e,k*Math.PI*2/9,134,e.lock.x,e.lock.y);
   rest(e);
  }else{
   for(let k=-2;k<=2;k++)fire(e,e.angle+k*.185,e.hp<e.max*.5?232:192);
   sound(97,.27,'square',.035);ring(e.x,e.y,gold,74,.44);rest(e);
  }
 }else if(e.st==='leap'||e.st==='rewind'){
  const rev=e.st==='rewind',t=clamp(1-e.t/.42,0,1);
  if(rev){
   const v=e.path[Math.floor((e.path.length-1)*(1-t))];e.x=v.x;e.y=v.y;
  }else{
   walk(e,e.lock.x,e.lock.y,Math.max(160,dist(e.start,e.lock)/.42),dt);
   e.path.push({x:e.x,y:e.y});
  }
  e.z=24*Math.sin(t*Math.PI);e.trail.push({x:e.x,y:e.y,z:e.z});if(e.trail.length>6)e.trail.shift();
  if(dist(e,p)<43)contact(e,p,14);
  if(t>=1){
   if(rev){e.trail=[];rest(e)}else{e.st='hold';e.t=.49;e.z=0}
  }
 }else if(e.st==='hold'&&e.t<=0){
  e.st='rewind';e.dir*=-1;e.t=.42;e.tag=false;sound(625,.16,'triangle',.06);
 }
 return true;
};
const oldHurt=hurt;
hurt=function(n){
 if(!here()||chapter()!==2||mode!=='play')return oldHurt.apply(this,arguments);
 const q=projectiles.find(b=>b.debt&&b.life>0&&dist(b,player)<23);
 const hero=party[active],hp=hero.hp;
 const r=oldHurt.apply(this,arguments);
 if(q&&player.z<35){
  if(player.dash>0){
   const e=enemies.find(b=>b.dem===2&&!b.dead);if(e)perfect(e);
  }else if(hp>hero.hp){
   const amount=Math.min(hero.energy,22);hero.energy-=amount;
   const pos=freeNear(player.x+45,player.y+40);
   if(amount>0){state.coins.push({...pos,amount,life:8});toast('MẤT '+Math.round(amount)+' NL · NHẶT XU VÀNG ĐỂ LẤY LẠI')}
  }
 }
 return r;
};
const oldUpdate=update;
update=function(dt){
 const roomBefore=Q4.spec,wasClear=Q4.clear;
 const r=oldUpdate.apply(this,arguments);
 if(mode!=='play'||!ldAccepted)return r;
 const before=state.timer;state.timer+=dt;guide(dt);
 if(here()){
  G.Q59Reel?.tick(before,state.timer);
  if(!wasClear&&roomBefore===Q4.spec&&Q4.clear)G.Q59Sound?.play('clear',active,{stage:chapter()});
 }
 state.coins=state.coins.filter(v=>{
  v.life-=dt;
  if(dist(player,v)<29){const hero=party[active];hero.energy=Math.min(100,hero.energy+v.amount);sound(990,.13,'triangle');burst(v.x,v.y,gold,8);return false}
  return v.life>0;
 });
 if(!G.Q59FX){
  for(const a of state.echo)a.life-=dt;
  state.echo=state.echo.filter(a=>a.life>0);
  if(player.dash>0)state.streak.push({x:player.x,y:player.y,z:player.z,life:.21,face:player.face});
  state.streak=state.streak.filter(v=>(v.life-=dt)>0).slice(-8);
 }
 const b=nearResident();
 if(b&&!closestSample&&!ldNearby()){
  $('prompt').classList.remove('hidden');
  $('prompt').textContent='E · '+b.sgActor.name+(b.record!=null?' · Nghe băng cư dân':' · Trò chuyện');
 }
 return r;
};
// Extra impact strokes in the same XYZ space as every normal contract.
const hit=hitEnemy;
hitEnemy=function(e,n,own=true){
 const was=e&&!e.dead,hp=e?.hp;
 const r=hit.apply(this,arguments);
 if(!G.Q59FX&&was&&own&&ldAccepted&&e.hp<hp){
  state.echo.push({x:e.x,y:e.y,z:(e.z||0)+27,life:.23,angle:Math.atan2(e.y-player.y,e.x-player.x),color:[gold,cyan,'#d69bff'][active]??chars[active].color,kill:e.dead});
  if(state.echo.length>14)state.echo.shift();
 }
 return r;
};
function circle(x,y,z,r,fill,line){
 const pts=[];
 for(let k=0;k<42;k++){
  const a=k*Math.PI/21;pts.push([x+Math.cos(a)*r,y+Math.sin(a)*r,z]);
 }
 poly(pts,fill,line);
}
function strip(a,b,r,col){
 let angle=Math.atan2(b.y-a.y,b.x-a.x),x=Math.sin(angle)*r,y=-Math.cos(angle)*r;
 poly([[a.x+x,a.y+y,1],[b.x+x,b.y+y,1],[b.x-x,b.y-y,1],[a.x-x,a.y-y,1]],col,red);
}
function warning(e){
 const v=e.lock,a=e.start;
 if(e.st!=='aim'&&e.st!=='hold')return;
 let f=clamp(1-e.t/(e.st==='aim'?e.duration:.49),0,1);
 if(!e.dem){
  strip(a,v,39,'#ff2e4c50');q4Line([a.x,a.y,3],[v.x,v.y,3],white,2);
 }else if(e.dem===1){
  circle(v.x,v.y,2,102,'#fe34524f',red);circle(v.x,v.y,3,f*102,'#f94f5438',white);
  for(let k=0;k<4;k++){let t=Math.PI*k/2+f*2;q4Line([v.x+Math.cos(t)*112,v.y+Math.sin(t)*112,2],[v.x+Math.cos(t)*88,v.y+Math.sin(t)*88,2],white,2)}
 }else for(let k=-2;k<=2;k++){
  let t=e.angle+k*.185;
  q4Line([a.x,a.y,5],[a.x+Math.cos(t)*356,a.y+Math.sin(t)*356,5],k?red:gold,1+f);
 }
}
const mob=mob25;
mob25=function(e,t){
 if(e.dem==null)return mob.apply(this,arguments);
 const m=maps[e.dem],im=sg.img(art(m,true)),size=globalThis.Q59Size,h=size?.height(e)??[96,116,101][e.dem]*IZOOM;
 if(!im)return mob.call(this,{...e,type:'pounce',st:'move'},t);
 const w=h*im.naturalWidth/im.naturalHeight;
 const paint=(v,alpha)=>{
  const a=pr(v.x,v.y,v.z||0);
  ctx.save();ctx.translate(a[0],a[1]);ctx.scale(e.dir,1);ctx.globalAlpha=alpha;
  ctx.rotate(e.st==='aim'?Math.sin(t*35)*.035:Math.sin(t*3)*.02);
  ctx.drawImage(im,-w/2,-h+Math.sin(t*4)*2,w,h);ctx.restore();
 };
 shadow3(e.x,e.y,h*.32);
 const a=pr(e.x,e.y,e.z+h*.48),feet=pr(e.x,e.y,e.z);
 light(a[0],a[1],72,e.hit>0?'#fff1df99':colors[e.dem]+'42');
 if(e.st==='leap'||e.st==='rewind')e.trail.forEach((v,j)=>paint(v,j*.047));
 paint(e,(e.hit>.12?.65:1)*(size?.alpha(e,feet,h)??1));
 if(G.Q97Boss?.actor===e)return;
 const aim=e.st==='aim'||e.st==='hold',z=(size?.z(h,19)??h/IZOOM+20)+e.z;
 label(e.x,e.y,z,aim?(e.st==='hold'?'TUA NGƯỢC':['VỒ','GIÁNG XUỐNG','HÚT NĂNG LƯỢNG'][e.dem]):m.boss,aim?red:e.marked>0?cyan:white,13);
 if(size)return size.bar(e,feet,h);
 let q=pr(e.x,e.y,z-9);
 ctx.fillStyle='#160f19';ctx.fillRect(q[0]-39,q[1],78,6);ctx.fillStyle=e.marked>0?cyan:red;ctx.fillRect(q[0]-38,q[1]+1,76*clamp(e.hp/e.max,0,1),4);
};

// Wet pavement, lamps, rooftop signs and reflections use projected X,Y,Z coordinates.
const block=drawBuilding;
drawBuilding=function(b,t){
 const x=b.x,y=b.y;
 if(b.kind==='demLight'){
  if(!inView(x,y,190))return;
  ctx.save();if(dist(player,b)<54&&depth(player.x,player.y)<depth(x,y))ctx.globalAlpha=.36;
  const i=chapter(),col=colors[i];
  box3(x,y,0,5,5,107,'#554853','#262739','#b1b0aa');
  box3(x-5,y-4,0,15,13,10,'#564e59','#272738','#867e7a');
  box3(x,y,104,45,4,4,'#454351','#222532','#9a9494');
  q4Line([x+2,y+2,80],[x+26,y+2,105],'#191b2b',3);
  if(i===0){
   q4Line([x+34,y+2,104],[x+34,y+2,92],'#171226',2);
   q4Prism(x+34,y+2,9,70,22,'#bb382f','#ffc974',8);
   q4Prism(x+34,y+2,6,66,4,'#ffb151','#c94f36',8);
   label(x+34,y+10,76,'444',white,9);
   if(b.seed===0)q4Wire([x,y,106],[617,210,106],'#1d1724',29);
  }else{
   box3(x+30,y,99,18,5,5,col,'#656067',white);
   q4Sign(x+6,y+3,45,41,19,i===1?'B3':'BẾN',col,'#171727',12);
  }
  G.Q4Street?.cone(b,t);
  const v=pr(x+35,y+4,i===0?80:99);
  light(v[0],v[1],44,col+'88');ctx.restore();return;
 }
 if(G.Q61?.canTalk()&&here()&&b.record!=null&&!state.seen.has(b))G.Q59Reel?.signal(b,t);
 const ans=block.apply(this,arguments);
 if(G.Q61?.canTalk()&&b.kind==='sgnpc'&&!state.seen.has(b)){
  let r=dist(player,b);
  if(r<210||b.record!=null)label(x+6,y+4,(b.h||66)+33,(r<78?'E · ':'')+(b.record!=null?'▣ BĂNG '+(b.record+1)+'/3':'…'),b.record!=null?gold:cyan,12);
 }
 if(here()&&b.kind==='sg'&&b.sgId==='nha-pho'&&inView(x,y,300)&&!q4Fade(b)){
  let col=colors[chapter()];
  q4Sign(x+b.w*.13,y+b.d+3,110,b.w*.74,19,chapter()===0?'TIỆM ĐỒNG HỒ':'BẾN KÊNH',col,'#1c1a2f',10);
 }
 return ans;
};
const groundPass=drawGround;
drawGround=function(t){
 groundPass(t);if(!ldAccepted||!player)return;
 ctx.save();
 G.Q4Street?.lights(t);
 const R=Q4.R,zone=here()?chapter():-1,col=zone>=0?colors[zone]:stage?'#75cbb8':'#ffb070';
 for(const b of buildings){
  if(!b.shop&&b.kind!=='demLight'&&b.kind!=='lamp'&&b.kind!=='house')continue;
  const x=b.x+b.w*.5,y=b.y+b.d+9;
  if(!inView(x,y,140))continue;
  const p=pr(x,y,1),tone=b.shop?gold:col;
  light(p[0],p[1],66,tone+'38');
  for(let k=0;k<12&&y+k*4<R.y1;k++){
   let u=hash(k,b.seed||x);
   ground(x+Math.sin(t*1.7+k*.7)*4-10*u,y+k*4,25*u+2,1.4,tone+(k%4?'3a':'69'));
  }
 }
 if(zone>=0){
  if(zone===1){
   // Flood channel and a raised service grate, with two footbridges left clear.
   for(let j=0;j<3;j++){
    const x=R.x0+j*382;
    ground(x,360,309,76,'#0c2435d9','#39637a');
    for(let k=0;k<18;k++)ground(x+(t*31+k*42)%273,366+hash(k,j)*62,12+k,1.7,k%3?'#48d9f55b':'#cb44626a');
    for(let y of [357,436])ground(x,y,310,4,'#465263','#171e32');
    for(let k=0;k<8;k++)ground(x+131+k*6,358,4,81,'#75696b','#283545');
   }
  }else{
   for(let k=0;k<30;k++)ground(66+k*35,458,17,2,zone?'#ffbf735f':'#ffdf9354');
   for(let j=0;j<13;j++)ground(541+j*11,365,6,75,'#d0be9a55');
  }
  // Floor dial in the alley, reflected DNA strands at the last address.
  if(zone===0){
   circle(607,295,0,83,'#3025394d','#d0955c90');
   for(let k=0;k<12;k++){
    const a=k*Math.PI/6;
    q4Line([607+69*Math.cos(a),295+69*Math.sin(a),1],[607+82*Math.cos(a),295+82*Math.sin(a),1],gold+'99',2);
   }
   q4Line([607,295,1],[607+67*Math.cos(t),295-67*Math.sin(t),1],gold+'99',1.7);
  }
  if(zone===2)for(let j=0;j<42;j++){
   let x=94+j*24,y=29*Math.sin(j*.48+t*.72);
   ground(x,494+y,7,3,gold+'9f');ground(x,494-y,7,3,cyan+'a9');
   if(j%2===0)q4Line([x,494-y,0],[x,494+y,0],'#ffa9444c');
  }
 }
 if(!G.Q4J?.state?.reduce&&zone!==2)for(let j=0;j<36;j++){
  const x=R.x0+hash(j,42)*(R.x1-R.x0),y=R.y0+hash(j,243)*(R.y1-R.y0);
  const life=(t*.7+j*.311)%1;
  if(life>.33||!inView(x,y,18))continue;
  let q=pr(x,y,1);ctx.strokeStyle='#c4e4ff47';ctx.lineWidth=.9;ctx.beginPath();ctx.ellipse(q[0],q[1],4+life*24,1+life*11,0,0,7);ctx.stroke();
 }
 for(const [k,v] of route.entries()){
  const q=pr(v.x,v.y,1);
  ctx.globalAlpha=.33+.35*(1+Math.sin(t*5-k))*.5;
  light(q[0],q[1],10,'#ffde8099');
  ground(v.x-2,v.y-2,4,4,gold);
 }
 ctx.globalAlpha=1;
 for(const e of enemies)if(!e.dead&&e.dem!=null)warning(e);
 for(const v of state.coins){
  q4Prism(v.x,v.y,7,9+Math.sin(t*5)*3,5,'#d99138','#ffdb69',10);
  const q=pr(v.x,v.y,12);light(q[0],q[1],18,'#ffcb5fb0');
 }
 ctx.restore();
};
const drawActor=drawPerson;
drawPerson=function(i,o,t,isPlayer=false){
 if(!G.Q59FX&&isPlayer&&ldAccepted&&state.streak.length){
  ctx.save();
  for(const v of state.streak){
   const q=pr(v.x,v.y,v.z);sprite(over>0?chars[i].evo:chars[i].normal,q[0],q[1],65,v.face,v.life*1.1);
  }
  ctx.restore();
 }
 drawActor.apply(this,arguments);
};
const drawFrame=draw;
draw=function(t){
 drawFrame.apply(this,arguments);
 if(mode!=='play'||!ldAccepted)return;
 ctx.save();
 if(!G.Q59FX)for(const f of state.echo){
  let q=pr(f.x,f.y,f.z),r=(1-f.life/.23)*(f.kill?86:46);
  ctx.save();ctx.globalAlpha=clamp(f.life*6,0,1);ctx.translate(q[0],q[1]);ctx.rotate(f.angle-.6);
  for(let k=0;k<7;k++){
   ctx.rotate(2.399);ctx.fillStyle=k%2?white:f.color;
   ctx.beginPath();ctx.moveTo(3+r*.45,0);ctx.lineTo(7+r*.68,-2.2);ctx.lineTo(15+r*(k%2?1.12:.86),0);ctx.lineTo(7+r*.68,1.3);ctx.fill();
  }
  ctx.restore();
 }
 for(const b of projectiles){
  if(G.Q59FX&&!b.enemy)continue;
  const z=b.z||12,q=pr(b.x,b.y,z),v=pr(b.x-b.vx*.06,b.y-b.vy*.06,z);
  const color=b.enemy?red:b.color||cyan;
  ctx.beginPath();ctx.moveTo(...q);ctx.lineTo(...v);ctx.strokeStyle=color;ctx.lineWidth=2.5;ctx.stroke();
  light(q[0],q[1],13,color+'88');
 }
 ctx.restore();
};

// Exploration renders the selected leader. Short-lived assists use the engine's
// summon queue. Only recalculate the guide lights when the route is due.
let route=[],nextRoute=0,cells=null;
function point(x,y){return {x,y}}
function guide(dt){
 nextRoute-=dt;
 if(nextRoute>0)return;
 nextRoute=.45;
 const target=typeof u4NavTarget==='function'&&u4NavTarget()?.t;
 const danger=player.attack>0||summons.length||(boss&&boss.awake&&!boss.dead)||enemies.some(e=>!e.dead&&dist(e,player)<214);
 route=!danger&&target&&dist(player,target)>132&&!visible(player,target)?detour(player,target):[];
}
function detour(p,target){
 if(!Q4.cells?.length)return [];
 if(!cells){
  cells=new Map();
  for(const [x,y] of Q4.cells)cells.set(x+y*4096,point(x,y));
 }
 function closest(v){
  let best=Infinity,index=null;
  for(const [key,q] of cells){const d=(v.x-q.x)**2+(v.y-q.y)**2;if(d<best){index=key;best=d}}
  return index;
 }
 const start=closest(p),end=closest(target),queue=[start],parent=new Map([[start,null]]);
 for(let j=0;j<queue.length;j++){
  const k=queue[j];if(k===end)break;
  for(const offset of [20,-20,81920,-81920]){
   const n=k+offset;
   if(!cells.has(n)||parent.has(n))continue;
   const a=cells.get(k),b=cells.get(n);
   if(clearAt((a.x+b.x)/2,(a.y+b.y)/2,16)){parent.set(n,k);queue.push(n)}
  }
 }
 if(!parent.has(end))return [];
 const out=[];for(let k=end;k!==start;k=parent.get(k))out.unshift(cells.get(k));
 return out.slice(1,9);
}
const baseBook=showArchive;
showArchive=function(){
 const r=baseBook.apply(this,arguments);
 const h=$('dialog').querySelector('.q4intro');
 if(h&&(book.scans||here())){
  const names=maps.map((m,i)=>book.scans&(1<<i)?'<article><img src="'+art(m,true)+'" alt=""><div><b>'+m.boss+'</b><small>'+m.name+'</small><p>'+tips[i]+'</p></div></article>':'').join('');
  h.insertAdjacentHTML('afterend','<section class="demFile"><h3>NHIỄU SÓNG · '+bits(book.scans)+'/3 DỊ THỂ</h3>'+names+
   (here()?'<small>Đã giữ '+bits(state.bits)+'/3 băng cư dân</small>'+memories.map((line,i)=>state.bits&(1<<i)?'<p>'+line+'</p>':'').join(''):'')+'</section>');
 }
 return r;
};

G.Q4DEM={contract,maps,state,book,detour,nearResident};
})();
