// Quận 444 · Tập chiêu. A non-contract sparring room in the live district engine.
// Training never calls ldDeploy, claim/retry or the permanent scan pipeline.
(() => {
 'use strict';
 const G=globalThis;
 if(!G.Q444Next||!G.Q4J||typeof Q4==='undefined')return;
 const q=Q444Next.state, j=Q4J.state, frontier=G.Q444Frontier?.state;
 const homes=[[552,452,'mai'],[363,528,'vo'],[637,397,'kim']];
 const chain={hits:0,damage:0,last:-9,best:0};
 let fullCosts=false;
 let saved=null, bar=null, meter=null, stats=null, faces=[];
 const samples=Object.freeze(['vo','mai','kim','nhieu']);
 const combos={thien:'Phi dao → Xuyên ảnh',khang:'Thả bướm → Lên đèn',ghost:'Mất Sóng → Nanh Bạc → Siết Bóng'};
 const durations=[[1.5,1.5],[3.6,0],[1.5,0],[1.5,1.5],[1.5,3.6],[2.5,1.5],[2.9,2.35],[4.375,3.75],[2.4,3.2],[2.8,3.2]];
 const tips=[
  'Đột kích lao tới địch xa nhất, Giáng Trảo nhảy xuống địch mạnh nhất.',
  'Mượn 4 mẫu quái. Đổi mẫu rồi gọi ra phụ một tay.',
  'Trắng tạo khiên · Tím nổ lan · Xanh đóng băng',
  'Phi dao đánh dấu, Xuyên ảnh đánh xa hơn. Ẩn mình rồi phóng dao cho đau!',
  'Thả bướm gieo bùa rồi Lên đèn cho nổ. Gọi xác ra phụ một tay.',
  'Ngưng bắn 1,5 giây để đòn sau đau gấp đôi. Đủ ba dấu thì Siết Bóng.',
  'Đặt ghế bằng U. Về ghế khi đèn thứ tư sáng để dùng lại Cắn bóng.',
  'Đặt bè bằng U rồi đánh theo bốn phách để mở mặt nạ và bay.',
  'Q đổi vai · L phối hợp Director’s Cut.',
  'Q thoát xác · L mưa sao băng / đảo trọng lực.'
 ];
 function cooldowns(i=active){
  const kit=G.Q82Combat;
  if(!kit)return durations[i];
  return durations[i].map((cd,k)=>G.Q18Book?.id(i,k)&&G.Q18Book.id(i,k)!=='original'?(k?2.5:1.65):kit.sample(i,k)?2:kit.cycle(i,k)?durations[i][0]:cd);
 }
 function prompt(){
  const first=G.Q444Next.skillSpec(0),second=G.Q444Next.skillSpec(1);
  if(first.style18||second.style18)return first.name+' · '+(second.locked?'Mở chiêu 2 ở Xưởng Sắt':second.name);
  const form=duyForm994(active);
  if(form)return (U4.touch?'Chạm '+form.name:'Q · '+form.upper)+' · Dùng '+first.name+(form.sixArms?' để hiện sáu tay':'');
  if(second.locked)return first.name+' · Mở chiêu 2 ở Xưởng Sắt → Nâng chiêu';
  if(first.sample||second.sample)return first.name+' · '+second.name;
  return combos[chars[active].key]||first.name+' · '+second.name;
 }
 function tip(){
  const a=G.Q444Next.skillSpec(0),b=G.Q444Next.skillSpec(1);
  if(!a.style18&&!b.style18&&!a.sample&&!b.sample&&!b.locked)return tips[active];
  return a.name+' · '+a.desc+'<br>'+b.name+' · '+b.desc;
 }
 G.Q59Tap={get active(){return !!saved},get fullCosts(){return !!saved&&fullCosts},samples,cooldowns,start,exit,swap,regroup,
  get chain(){return {...chain}}};

 // Scope these wrappers to the practice room. Normal gameplay delegates unchanged.
 const plan=q4MakePlan;
 q4MakePlan=function(){
  if(!saved)return plan.apply(this,arguments);
  return [{i:0,n:1,z:0,zone:0,theme:'sg_hem-khoi-444',sg:'hem-khoi-444',
   kinds:[],kiosk:null,needC:0,needS:0,addC:0,addS:0,kill:0,boss:false,practice:true}];
 };
 const complete=finish,claim=ldComplete,oldMenu=menu,oldPause=pause,oldBook=showArchive;
 finish=function(){if(!saved)return complete.apply(this,arguments)};
 ldComplete=function(){if(!saved)return claim.apply(this,arguments)};
 menu=function(){if(saved)closeRoom();return oldMenu.apply(this,arguments)};
 showArchive=function(fromGame){
  if(saved&&fromGame)return regroup();
  return oldBook.apply(this,arguments);
 };
 pause=function(){
  if(!saved)return oldPause.apply(this,arguments);
  if(mode!=='play')return;
  ldStopVoice();
  ldModal('TẬP CHIÊU','HẺM KHỐI 444','<p>'+tip()+'</p>'+
   '<p>Kỷ lục · '+chain.best+' đòn liên tiếp</p>'+
   '<details class="tapTips70"><summary>Cách tập</summary><p>'+
   (U4.touch?'Chạm chân dung để đổi người. Chạm Về vị trí để tập lại.':'R / V ra chiêu · Q '+(duyForm994(active)?.name.toLowerCase()||'tiến hóa')+' · C đổi người · B về vị trí')+
   '</p><p>Đầy máu, đầy năng lượng. Tập ở đây không tính vô hợp đồng.</p></details>',
   [['TẬP TIẾP',play],['RỜI SÂN',exit]],'pause');
 };
 const oldScan=scan;
 scan=function(){
  if(!saved)return oldScan.apply(this,arguments);
  if(mode!=='play'||scanCD>0)return;
  scanCD=.65;
  const marked=targets(player,160);
  for(const e of marked){e.marked=5;e.stun=Math.max(.8,e.stun||0)}
  ring(player.x,player.y,'#82ebd3',160,.48);if(!G.Q140Mix?.cue(marked.length?'scanMark':'scanAir',active))sound(625,.2,'triangle');
  toast(marked.length?'QUÉT THỬ · ĐÁNH DẤU TRONG 5 GIÂY':'QUÉT THỬ · CHƯA TRÚNG MỤC TIÊU');
 };
 const oldHit=hitEnemy;
 hitEnemy=function(e){
  if(!saved||!e||e.dead)return oldHit.apply(this,arguments);
  const before=e.hp;
  const result=oldHit.apply(this,arguments);
  // Clearing the current trio starts another pass, never a contract result.
  if(e.dead&&j.stamp){j.stamp=null;j.slow=0}
  const n=before-Math.max(0,e.hp);
  if(n>0){
   if(areaTime-chain.last>2.4){chain.hits=0;chain.damage=0}
   chain.hits++;chain.damage+=n;chain.last=areaTime;
   chain.best=Math.max(chain.best,chain.hits);
   showChain();
  }
  return result;
 };

 function showChain(){
  if(!stats)return;
  stats.textContent=chain.hits?chain.hits+' đòn · '+Math.round(chain.damage):'Tập né  ›';
  const sub=$('sub76');if(sub)sub.textContent=chain.hits?'TỔNG SÁT THƯƠNG':'4 NHỊP';
  stats.title=chain.hits?'Chuỗi đòn · tổng sát thương':'Thử chiêu tự do. Bấm chân dung để đổi người.';
 }
 function spawn(i){
  const [x,y,type]=homes[i];
  const e=q4Enemy(type,x,y,i);
  // Match the loaned summons to their exact visual and class in the dossier.
  delete e.sg;delete e.sgName;
  Object.assign(e,{max:170,hp:170,qNext:areaTime+2.5+i*1.2,dir:x<player.x?1:-1});
  return e;
 }
 function fill(){
  const c=party[active];c.hp=c.maxhp;
  if(fullCosts)return;
  c.energy=100;
  if(over<=0){combatHits=4;charge=100}
 }
 function clearEffects(){
  G.Q27Fight?.reset();
  G.Q76Beat?.reset();
  G.Q444LivingWorld?.cancelAttack();
  G.Q72Duo?.reset();
  q.ally=q.rush=null;q.cool=[0,0];projectiles=[];particles=[];slash=[];summons=[];
  if(frontier){frontier.snare=0;frontier.fields=[]}
  over=shield=flash=shake=dashCD=atkCD=scanCD=0;
  supportCD=chars.map(()=>0);buffs=[];heals=[];
  Q4J.resetRun();j.hintAt=Infinity;
  G.Q59FX?.reset?.();
  clearKeys();ldStopVoice();
  player.attack=player.dash=0;player.inv=.45;
  if(fullCosts){party[active].energy=100;charge=combatHits=0}
  fill();
 }
 function place(){
  Object.assign(player,{x:480,y:453,z:0,vx:0,vy:0,vz:0,ground:true,jumps:0,dx:1,dy:0,face:1});
  ixCam=500;iyCam=453;U4V.cx=null;
  enemies=homes.map((_,i)=>spawn(i));
  chain.hits=chain.damage=0;chain.last=-9;showChain();
  if(meter)meter.style.transform='scaleX(0)';
  U4.combat=true;U4.combatT=2;
 }
 function refresh(){
  faces.forEach((b,i)=>{
   const locked=G.Q75&&!G.Q75.unlocked(i);
   b.setAttribute('aria-pressed',String(i===active));
   b.classList.toggle('seal75',!!locked);
   b.disabled=!!locked;
   b.title=locked?G.Q75.condition(i):chars[i].name;
   b.setAttribute('aria-label',locked?chars[i].name+' · Chưa mở · '+b.title:'Đổi sang '+chars[i].name);
  });
  buildParty();updateHUD();G.Q59Verbs?.refresh();
 }
 function regroup(){
  if(!saved||mode!=='play')return;
  clearEffects();place();refresh();
  toast('VỀ VỊ TRÍ · CHIÊU ĐÃ SẴN SÀNG');
 }
 function swap(i){
  if(!saved||mode!=='play'||G.Q76Beat?.training||!Number.isInteger(i)||!party[i]||i===active||(G.Q75&&!G.Q75.unlocked(i)))return;
  active=chosen=i;
  clearEffects();refresh();
  ring(player.x,player.y,chars[i].color,54,.3);
  toast(prompt());
 }
 function start(){
  fullCosts=!!G.Q18Practice?.liveCost;
  if(saved||mode!=='select'||$('stage72')?.classList.contains('preview75')||(G.Q75&&!G.Q75.unlocked(chosen)))return;
  // The selector is outside play. Keep its mission metadata and settings intact.
  saved={ldContract,ldAccepted,ldRewarded,ldGear,ldKitUsed,ldLocations,ldTemp,ldEvent,ldRival,ldRace,
   ldTalkAt,ldAIAt,gameTime,crystal:q.crystal,selected:q.selected,hintAt:j.hintAt};
  ldContract=ldEvent=ldRival=ldRace=null;ldTemp={};
  ldAccepted=ldRewarded=false;ldGear='medkit';ldKitUsed=false;ldAIAt=Infinity;
  q.crystal=q.selected=0;chain.best=0;
  document.body.classList.add('tap59');
  try{
   reset(0);
   ldLocations=[];buildings=buildings.filter(b=>b.kind!=='sgnpc');
   crystals=[];specimens=[];Q4.spawns=[];Q4.waves=[];Q4.fade=0;
   if(G.Q999)G.Q999.grow();else party.forEach((c,i)=>{
    const n=LD.upgrades[i]||0;c.maxhp+=n*7;c.hp=c.maxhp;c.atk+=n*2;
   });
   clearEffects();place();play();refresh();
   toast(duyForm994(active)||G.Q444Next.skillSpec(1).locked||U4.touch?prompt():'U / I · DÙNG CHIÊU　 Q · TIẾN HÓA　 C · ĐỔI NGƯỜI');
  }catch(error){closeRoom();throw error}
 }
 function closeRoom(){
  fullCosts=false;
  if(!saved)return;
  clearEffects();ui(false);$('notice').style.opacity=0;
  document.body.classList.remove('tap59');
  ({ldContract,ldAccepted,ldRewarded,ldGear,ldKitUsed,ldLocations,ldTemp,ldEvent,ldRival,ldRace,
   ldTalkAt,ldAIAt,gameTime}=saved);
  q.crystal=saved.crystal;q.selected=saved.selected;j.hintAt=saved.hintAt;
  saved=null;
 }
 function exit(){
  if(!saved)return;
  closeRoom();selectHero();
 }
 const updatePlay=update;
 update=function(dt){
  if(!saved||mode!=='play')return updatePlay.apply(this,arguments);
  const result=updatePlay.apply(this,arguments);
  if(!saved||mode!=='play')return result;
  fill();
  const cds=cooldowns();
  const allySlot=G.Q82Combat?.cycle(active,1)?1:0;
  if(!fullCosts&&q.ally)q.ally.left=Math.min(q.ally.left,cds[allySlot]);
  if(!fullCosts)for(let k=0;k<2;k++)q.cool[k]=q.ally&&k===allySlot?q.ally.left:Math.min(q.cool[k],cds[k]);
  if(!fullCosts)for(let i=0;i<supportCD.length;i++)supportCD[i]=Math.min(supportCD[i],2);
  for(let i=0;i<homes.length;i++){
   const e=enemies[i];
   if(!e?.dead)continue;
   if(!e.reviveAt)e.reviveAt=areaTime+.9;
   if(areaTime>=e.reviveAt){
    const next=spawn(i);
    enemies[i]=next;ring(next.x,next.y,'#89d8bd',36,.28);
   }
  }
  heals.length=0;
  if(chain.hits){
   const f=Math.max(0,1-(areaTime-chain.last)/2.4);
   if(meter)meter.style.transform='scaleX('+f.toFixed(3)+')';
   if(!f){chain.hits=chain.damage=0;showChain()}
  }
  return result;
 };

 // The first story tape renders the original selector via a saved callback.
 // Observe its actual new button row, including when a player skips the tape.
 function mount(){
  const row=$('dialog').querySelector('.selectActions');
  if(!row||$('tap59start'))return;
  const b=document.createElement('button');
  b.id='tap59start';b.disabled=!!$('stage72')?.classList.contains('preview75');b.type='button';b.className='secondary';b.onclick=start;
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/><path d="M12 0v7m0 10v7M0 12h7m10 0h7"/><circle cx="12" cy="12" r="1"/></svg>TẬP CHIÊU';
  $('enterHero').before(b);
 }
 if(typeof MutationObserver==='function'){
  new MutationObserver(mount).observe($('dialog'),{childList:true});
  mount();
  bar=document.createElement('div');bar.id='tap59bar';
  bar.innerHTML='<button type="button" id="beat76" class="tap59chain" aria-label="Tập né bốn nhịp"><small id="sub76">4 NHỊP</small><b id="tap59stats"></b><i id="tap59meter"></i></button>'+
   chars.map((c,i)=>'<button type="button" aria-label="Đổi sang '+c.name+'" id="tap59hero'+i+'" title="'+c.name+'"><img alt="" src="'+portraitURL72(i)+'"></button>').join('')+
   '<button type="button" id="tap59exit">RỜI SÂN</button>';
  $('u4').appendChild(bar);
  faces=chars.map((c,i)=>{const b=$('tap59hero'+i);b.onclick=()=>swap(i);return b});
  $('tap59exit').onclick=exit;
  $('beat76').onclick=()=>G.Q76Beat?.start();
  meter=$('tap59meter');stats=$('tap59stats');
  const b=document.createElement('button');
  b.type='button';b.id='tap59reset';b.innerHTML='<b>B</b><span>Về vị trí</span><small>HỒI CHIÊU</small>';
  b.onclick=regroup;$('q4skills').appendChild(b);
 }
 document.addEventListener('keydown',e=>{
  if(!saved||mode!=='play'||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;
  if((e.key||'').toLowerCase()==='c'){e.preventDefault();for(let step=1;step<chars.length;step++){const i=(active+step)%chars.length;if(!G.Q75||G.Q75.unlocked(i)){swap(i);break}}}
 });
})();
