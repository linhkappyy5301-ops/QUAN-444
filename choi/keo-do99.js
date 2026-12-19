// CHUYẾN ĐÒ 0 GIỜ · One calendar hunt, three gates. Everything outside
// these rooms (party, equipment, input, damage, song AI, settlement) is native.
(()=>{
 'use strict';
 const G=globalThis;
 const rooms=[
  {id:'fish',name:'Cá Nuốt Chuông',title:'Chuông dưới cống',base:'ong',w:870,d:238,
   h:118,life:.82,ink:'#ffd575',glow:'#ff6e39',hint:'Né vệt nước. Đánh khi nó mắc cạn.'},
  {id:'king',name:'Long Đò',title:'Người giữ đò',base:'kenh',w:900,d:360,
   h:154,life:1.22,ink:'#8ffff0',glow:'#1bbbc7',hint:'Ra khỏi tầm mái chèo. Lướt qua sóng.'},
  {id:'reaper',name:'Thần Chết Không Miệng',title:'Phòng chờ cuối',base:'bai_thanchet_2',w:930,d:400}
 ];
 for(const r of rooms){
  r.theme=r.id==='reaper'?r.base:'do99_'+r.id;
  if(r.theme!==r.base)Q4_THEMES[r.theme]={...Q4_THEMES[r.base],name:r.title.toLocaleUpperCase('vi')};
 }
 function encounter(){
  return ldAccepted&&!ldRewarded&&ldContract?.do99&&Q4.spec?.do99||null;
 }
 function dossier(){
  const ri=ldRank(),H=G.Q4H.H;
  return {id:'do99-'+Date.now(),do99:true,special:true,v:'fs',rank:LD_RANKS[ri],ri,
   title:'Chuyến đò 0 giờ',cat:'Săn boss',npc:'phuc',zone:1,condition:'Triều lên lúc nửa đêm',
   desc:'Lần theo tiếng chuông dưới B3. Qua cửa cống, tìm Long Đò dưới gốc cây rồi đối mặt Thần Chết.',
   c:0,s:0,k:0,boss:true,recommend:G.Q75.main,evt:'none',mod:'thuong',risk68:0,loss68:0,injury68:0,
   // Match the song-contract economy. Capture the disc gate before XP can level us up.
   xp:Math.round(H.xp[ri]*1.6),coins:Math.round(H.coins[ri]*1.5),bonus:0,optS:0,optK:0,
   disc99:G.Q4B.isOpen(8)};
 }
 function start(){
  if(ldAccepted||G.Q444StreetHub?.active||G.Q59Tap?.active||!['menu','board'].includes(mode))return false;
  const state=G.Q72Life.read();
  if(state.run||state.slot>=14||state.dig85)return false;
  const lead=mode==='board'&&G.Q75.unlocked(chosen)?chosen:G.Q75.main;
  // Go through the island's normal clock reservation, even from a standalone
  // board. Resume the existing hand so returning from the street can't reroll it.
  if(mode==='board')menu();
  if(!G.Q72Life.contract(lead,undefined,true))return false;
  const c=dossier();
  ldBrief(c);
  G.Q75.launchReady(c);
  return ldContract===c&&(ldAccepted||mode==='entry69');
 }
 const count=q4StageCount,plan=q4MakePlan,layout=q4Layout,events=ldChooseEvent;
 q4StageCount=function(c){return c?.do99?rooms.length:count.apply(this,arguments)};
 q4MakePlan=function(c){
  if(!c?.do99)return plan.apply(this,arguments);
  return rooms.map((r,i)=>{
   const z=Q4_THEMES[r.theme].z;
   return {i,n:rooms.length,do99:r.id,special:true,z,zone:z,theme:r.theme,boss:true,
    song:r.id==='reaper'?8:null,kinds:[],kiosk:null,down:false,needC:0,needS:0,addC:0,addS:0,
    kill:0,pattern:'chase'};
  });
 };
 q4Layout=function(s){
  if(!s?.do99)return layout.apply(this,arguments);
  // Bounds are real collision and pathfinding geometry. The same playfield
  // drives the projected floor, target assistance and mouse/touch navigation.
  const {w,d}=rooms[s.i],R=Q4.R={x0:560-w/2,x1:560+w/2,y0:410-d/2,y1:410+d/2};
  Object.assign(START,{x:R.x0+58,y:410});
  Object.assign(EXIT,{x:R.x1-48,y:410});
  buildings=[];
  Q4.cells=q4Flood();
  return true;
 };
 ldChooseEvent=function(){
  if(!ldContract?.do99)return events.apply(this,arguments);
  ldEvent={type:'none',done:true};ldRival=ldRace=null;
 };
 // Place the guardian before native stage lighting and the song AI attach.
 Q4.onEnter.unshift(s=>{
  if(!s?.do99||!boss)return;
  const r=rooms[s.i];
  Q4.waves=[];Q4.spawns=[];
  ldContract.song=s.song;
  Object.assign(boss,{x:Q4.R.x1-202,y:410,awake:true,qKind:r.id,kind:r.id});
  if(r.id==='reaper')return;
  const max=Math.round(boss.max*r.life*q4Scale());
  Object.assign(boss,{name:r.name,hp:max,max,action:'ferry',timer:0,phase:1,
   intro99:{serial:13+s.i,name:r.name.toLocaleUpperCase('vi'),tag:r.hint,ink:r.ink,glow:r.glow,h:r.h},
   ferry:{r,step:r.id==='king'?2:0,wait:r.id==='king'?.48:.92,
    anim:0,dir:-1,cast:null,dash:null,swing:0}});
 });
 Q4.onEnter.push(s=>{
  if(!s?.do99)return;
  // No stock escorts or random heal drops inside the duels.
  Q4.waves=[];Q4.spawns=[];enemies=[];
  const pad=rooms[s.i].d*.33;
  heals=[{x:START.x+132,y:410-pad,got:false},{x:EXIT.x-134,y:410+pad,got:false}];
 });
 // q444-next's post-load decoration assumes the first boss is Mồm Cống.
 // Keep the three guardians distinct in the scanner and trophy tracker.
 const load=loadLevel;
 loadLevel=function(){
  const result=load.apply(this,arguments);
  if(encounter()&&boss)boss.qKind=Q4.spec.do99;
  return result;
 };
 const goals=ldObjective,target=u4ObjTarget;
 ldObjective=function(c=ldContract,progress=false){
  if(!c?.do99)return goals.apply(this,arguments);
  const current=progress&&c===ldContract&&Q4.spec?.do99?Q4.idx:-1;
  return rooms.map((r,i)=>({label:'Hạ '+r.name,need:1,have:i<current||i===current&&boss?.dead?1:0}));
 };
 u4ObjTarget=function(label){
  if(encounter()&&rooms.some(r=>label==='Hạ '+r.name))
   return label==='Hạ '+rooms[Q4.idx].name&&boss&&!boss.dead?boss:null;
  return target.apply(this,arguments);
 };
 // Q4B owns the telegraph geometry, damage checks, line-of-sight and cancellation
 // on stun. The cast record also drives the pose so movement and contact agree.
 function attack99(b,f,p,d){
  const {r}=f,fish=r.id==='fish',high=b.phase===2;
  const a=Math.atan2(p.y-b.y,p.x-b.x),k=f.step++%3;
  f.dir=IX*(p.x-b.x)+IY*(p.y-b.y)<0?-1:1;
  function strike(spec){
   return G.Q4B.strike({caster:b,x:b.x,y:b.y,col:r.glow,t:high?.78:.98,dmg:14,...spec});
  }
  if(fish&&k!==1){
   // A committed run down the pipe. A sidestep leaves the fish stranded.
   const L=Math.min(560,d+65),ux=Math.cos(a),uy=Math.sin(a);
   f.cast=strike({shape:'line',a,L,w:55,dmg:17,big:true,go(){
    f.dash={ux,uy,remain:L};f.swing=.3;
   }});
   f.wait=f.cast.t0+1.26;
  }else if(fish){
   // The second bell lands where the first one rang, never on a new target.
   f.cast=strike({shape:'circle',x:p.x,y:p.y,r:61,dmg:13,go(){f.swing=.32}});
   if(high)strike({shape:'circle',x:p.x,y:p.y,r:82,delay:.57,t:.87,dmg:12,col:r.ink});
   f.wait=f.cast.t0+1.15;
  }else if(k===0){
   f.cast=strike({shape:'fan',a,span:high?2.48:1.94,r:193,dmg:18,big:true,go(){f.swing=.42}});
   f.wait=f.cast.t0+.94;
  }else if(k===1){
   // Leave the still centre safe. A dash or a jump crosses the outward crest.
   f.cast=strike({shape:'ring',rr:65,w:16,vr:178,dur:1.55,dmg:13,col:r.ink,go(){f.swing=.45}});
   f.wait=f.cast.t0+1.77;
  }else{
   f.cast=strike({shape:'line',a,L:Math.max(352,d+50),w:65,dmg:16,go(){f.swing=.37}});
   if(high)for(const turn of [-.54,.54])strike({shape:'line',a:a+turn,L:325,w:38,t:1.19,col:r.ink,dmg:12});
   f.wait=f.cast.t0+1.18;
  }
  sound(fish?720:245,.2,'triangle',.045);
 }
 function tick(b,dt){
  const f=b.ferry,fish=f.r.id==='fish';
  if(!b.awake||b.dead)return;
  if(b.frozen>0||b.stun>0){
   if(b.frozen>0||b.stun>.18){f.cast=f.dash=null;f.wait=.72;f.swing=0}
   return;
  }
  f.anim+=dt;f.swing=Math.max(0,f.swing-dt);f.wait-=dt;
  if(b.hp<=b.max*.5&&b.phase===1){
   b.phase=2;ring(b.x,b.y,f.r.ink,110,.4);
   toast(fish?'Chuông dội hai lần · Né vòng thứ hai!':'Long Đò đổi tay · Coi chừng hai bên!');
  }
  if(f.cast?.done||f.cast?.hot)f.cast=null;
  if(f.dash){
   const m=f.dash,v=Math.min(m.remain,1180*dt),x=b.x,y=b.y;
   moveO(b,v*m.ux,v*m.uy,28);m.remain-=v;
   if(m.remain<=0||Math.hypot(b.x-x,b.y-y)<v*.25){f.dash=null;burst(b.x,b.y,f.r.ink,9)}
   return;
  }
  if(f.cast||f.swing>0)return;
  const dx=player.x-b.x,dy=player.y-b.y,d=Math.hypot(dx,dy);
  const facing=IX*dx+IY*dy;
  if(Math.abs(facing)>4)f.dir=facing<0?-1:1;
  if(f.wait<=0&&(d<=(fish?488:233)||f.step%3===2))attack99(b,f,player,d);
  else if(d>(fish?104:91)&&(f.wait<.55||d>238)){
   const step=dt*(fish?127:113)*(b.phase===2?1.18:1)/d;
   moveO(b,dx*step,dy*step,28);
  }
 }
 const step=update;
 update=function(){
  const b=boss,before=areaTime,result=step.apply(this,arguments);
  if(mode==='play'&&b?.ferry&&b===boss&&encounter()&&areaTime>before)tick(b,areaTime-before);
  return result;
 };
 const drawGuardian=drawBoss25;
 drawBoss25=function(b,t){
  if(!b?.ferry||!G.QStreet99?.monster)return drawGuardian.apply(this,arguments);
  const f=b.ferry,{r}=f,h=r.h,q=pr(b.x,b.y),cast=f.cast;
  // The intro freezes the simulation. Borrow only the shot's visual clock
  // until control returns, then let the regular slow-motion clock take over.
  if(G.Q97Boss?.actor===b){
   f.shotStart??=t;
   f.anim=Math.max(0,t-f.shotStart);
  }
  const pose=b.frozen>0||b.stun>.18?'stun':f.dash||f.swing>0?'attack':cast?'cast':b.flash>0?'hit':'idle';
  const progress=cast?1-clamp(cast.t/cast.t0,0,1):f.swing>0?1-f.swing/.45:pose==='hit'?1-clamp(b.flash/.18,0,1):0;
  shadow3(b.x,b.y,h*.34);
  ctx.save();
  try{
   if(b.flash>.07)ctx.globalAlpha*=.68;
   G.QStreet99.monster(ctx,r.id,q[0],q[1],h,f.dir,f.anim,pose,progress);
   if(b.frozen)light(q[0],q[1]-h*.46,h*.55,'#ceefff77');
  }finally{ctx.restore()}
 };
 // Corpses leave the combat queue immediately. Play the final pose under
 // the living actors without delaying the gate or keeping a target alive.
 const ground=drawGround;
 drawGround=function(){
  const result=ground.apply(this,arguments);
  const f=boss?.ferry;
  if(f?.fell!=null&&encounter()&&G.QStreet99?.monster){
   const age=areaTime-f.fell;
   if(age>=0&&age<.58){
    const q=pr(boss.x,boss.y);
    G.QStreet99.monster(ctx,f.r.id,q[0],q[1],f.r.h,f.dir,f.anim+age,'down',age/.58);
   }
  }
  return result;
 };
 const hud=updateHUD;
 let named=null;
 updateHUD=function(){
  const result=hud.apply(this,arguments);
  const b=encounter()&&boss?.ferry?boss:null;
  if(b!==named){
   const name=$('bossbar')?.querySelector('div');
   if(name&&boss?.song==null)name.innerHTML='<span class="eye">◈</span> '+(b?b.intro99.name:'MỒM CỐNG');
   named=b;
  }
  if(b)$('bossphase').textContent=b.frozen>0?'KẾT TINH':b.phase===2?'PHA 2':'PHA 1';
  return result;
 };
 const hit=hitBoss;
 hitBoss=function(){
  const b=encounter()&&boss&&!boss.dead?boss:null,result=hit.apply(this,arguments);
  if(b?.dead){
   if(b.ferry)b.ferry.fell=areaTime;
   for(const effect of G.Q4B.fx)if(effect.caster===b){effect.dmg=0;effect.done=true;effect.life=0}
   toast(['Chuông đã rơi · Qua cửa cống tìm Long Đò','Long Đò nhường lối · Tới phòng chờ cuối','Đã giữ được đò · Về cổng thoát'][Q4.idx]);
  }
  return result;
 };
 const settle=ldComplete;
 ldComplete=function(win){
  if(!ldContract?.do99)return settle.apply(this,arguments);
  if(!ldAccepted||ldRewarded||win&&(!q4Final()||!ldReady()))return;
  const completed=LD.completed,result=settle.apply(this,arguments);
  if(ldRewarded){
   const won=LD.completed>completed;
   // A fresh attempt is a new hunt. Never relaunch a spent calendar ticket.
   const retry=$('a5retry');
   if(!won&&retry){
    if(G.Q72Life.read().slot>=14)retry.remove();
    else{retry.textContent='THỬ LẠI · 1 BUỔI (R)';retry.onclick=()=>{menu();start()}}
   }
   G.QDo99?.onResult?.(won);
  }
  return result;
 };
 G.QRun99=Object.freeze({start,encounter});
})();
