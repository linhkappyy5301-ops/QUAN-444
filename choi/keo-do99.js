// CHUYẾN ĐÒ 0 GIỜ · One calendar hunt, two guardians. Everything outside
// these rooms (party, equipment, input, damage, settlement) is native.
(()=>{
 'use strict';
 const G=globalThis;
 const rooms=[
  {id:'fish',name:'Cá Nuốt Chuông',title:'Chuông dưới cống',base:'ong',w:900,d:850,
   h:118,life:.82,ink:'#ffd575',glow:'#ff6e39',hint:'Né vệt nước. Đánh khi nó mắc cạn.'},
  {id:'king',name:'Long Đò',title:'Người giữ đò',base:'kenh',w:900,d:850,
   h:154,life:1.22,ink:'#8ffff0',glow:'#1bbbc7',hint:'Ra khỏi tầm mái chèo. Lướt qua sóng.'}
 ];
 for(const r of rooms){
  r.theme='do99_'+r.id;
  Q4_THEMES[r.theme]={...Q4_THEMES[r.base],name:r.title.toLocaleUpperCase('vi')};
 }
 function encounter(){
  return ldAccepted&&!ldRewarded&&ldContract?.do99&&Q4.spec?.do99||null;
 }
 // This ticket is a pause, not a second launch. The first response follows
 // the scales now. The second leaves the original room and gate playable.
 let evidence=null;
 function dismiss(){
  const panel=evidence;evidence=null;
  if(!panel)return;
  panel.onclose=null;
  if(panel.open)panel.close();
  panel.remove();
 }
 function continueClue(follow=true){
  if(!evidence||mode!=='clue99'||encounter()!=='fish'||!boss?.dead)return false;
  dismiss();clearKeys();u4Cancel();last=0;mode='play';
  if(follow&&q4StageClear())q4Advance();
  else toast('Đi qua cổng bên phải để tới gốc đa');
  return true;
 }
 function reveal(){
  if(evidence||mode!=='play'||encounter()!=='fish')return;
  const fresh=G.QDo99?.firstClue?G.QDo99.firstClue():G.Q72Life.clue99?.();
  const box=evidence=document.createElement('dialog');
  box.id='do99Evidence';
  box.setAttribute('aria-labelledby','ticketTitle99');
  box.setAttribute('aria-describedby','ticketText99');
  box.innerHTML='<style>'+
   '#do99Evidence{box-sizing:border-box;width:min(94vw,510px);max-height:94dvh;padding:0;margin:auto;color:#f8efce;background:linear-gradient(125deg,#113337,#0b181e 80%);border:1px solid #b0955b;border-radius:9px;box-shadow:0 16px 60px #02080b9c;font-family:inherit;text-align:left;overflow:auto}'+
   '#do99Evidence::backdrop{background:#020912a8;backdrop-filter:blur(3px)}'+
   '#do99Evidence article{margin:clamp(12px,3vw,23px);padding:clamp(12px,3.4vw,22px);color:#372214;background:repeating-linear-gradient(40deg,#513a1207 0 1px,transparent 1px 5px),#ecd59f;border:1px solid #f4dbac;outline:1px solid #926631;outline-offset:-5px}'+
   '#do99Evidence header{display:flex;justify-content:space-between;gap:10px;align-items:center;border-bottom:1px dashed #805631;padding-bottom:9px;font-weight:800;font-size:13px;letter-spacing:.08em}'+
   '#do99Evidence header strong{color:#075450;text-align:right;letter-spacing:0}'+
   '#do99Evidence h2{font:700 clamp(25px,6vw,33px)/1.1 var(--face,sans-serif);color:inherit;margin:14px 0 9px;text-shadow:none}'+
   '#do99Evidence p{font-size:clamp(16px,3.5vw,19px);line-height:1.38;color:inherit;margin:0}'+
   '#do99Evidence footer{display:flex;flex-wrap:wrap;gap:8px;margin:clamp(12px,3vw,23px)}'+
   '#do99Evidence button{flex:1 0 auto;width:auto;min-height:45px;margin:0;border:1px solid #81d9ca;border-radius:5px;background:#9ae5cc;color:#13241f;font:800 16px/1.2 var(--face,sans-serif);padding:10px 14px;cursor:pointer;touch-action:manipulation}'+
   '#do99Evidence #do99Stay{background:transparent;color:#ede1bf;border-color:#947f51}'+
   '#do99Evidence button:focus-visible{outline:2px solid #fff9d6;outline-offset:3px}'+
   '</style><article><header><span>BẾN ĐÒ · B3</span><strong>'+
   (fresh?'＋1 MANH MỐI':'MANH MỐI ĐÃ LƯU')+'</strong></header>'+
   '<h2 id="ticketTitle99">Tấm vé của chú Bảy</h2>'+
   '<p id="ticketText99">Trong miệng cá có một tấm vé ghi số đò của chú Bảy. Mặt sau in vảy rồng. Dấu vảy dẫn về gốc đa.</p></article>';
  const actions=document.createElement('footer');
  function button(id,label,follow){
   const el=document.createElement('button');el.type='button';el.id=id;el.textContent=label;
   el.onclick=()=>continueClue(follow);actions.appendChild(el);return el;
  }
  const go=button('do99Continue','Theo dấu vảy tới gốc đa',true);
  button('do99Stay','Ở lại B3',false);
  box.appendChild(actions);document.body.appendChild(box);
  // The native keyboard navigator handles Enter/Tab and closes the dialog
  // on Escape. Treat dismissal exactly like staying to collect a heal.
  box.onclose=()=>{if(evidence===box)continueClue(false)};
  mode='clue99';clearKeys();u4Cancel();ldStopVoice();
  if(box.showModal)box.showModal();else box.setAttribute('open','');
  go.focus({preventScroll:true});
  sound(740,.42,'triangle',.055);
 }
 function dossier(lead){
  const ri=G.QRank992?.ferryRank(lead)??ldRank(),H=G.Q4H.H;
  return {id:'do99-'+Date.now(),do99:true,special:true,v:'fs',rank:LD_RANKS[ri],ri,
   title:'Chuyến đò 0 giờ',cat:'Săn boss',npc:'tin',zone:1,condition:'Triều lên lúc nửa đêm',
   desc:'Lần theo tiếng chuông dưới B3. Tìm Long Đò dưới gốc đa rồi về bến gặp chú Bảy.',
   c:0,s:0,k:0,boss:true,recommend:G.Q75.main,evt:'none',mod:'thuong',risk68:0,loss68:0,injury68:0,
   // Retain the original hunt payout without unlocking a song or a disc clear.
   xp:Math.round(H.xp[ri]*1.6),coins:Math.round(H.coins[ri]*1.5),bonus:0,optS:0,optK:0};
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
  const c=dossier(lead);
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
    song:null,kinds:[],kiosk:null,down:false,needC:0,needS:0,addC:0,addS:0,
    kill:0,pattern:'chase'};
  });
 };
 q4Layout=function(s){
  if(!s?.do99)return layout.apply(this,arguments);
  // Bounds are real collision and pathfinding geometry. The same playfield
  // drives the projected floor, target assistance and mouse/touch navigation.
  const {w,d}=rooms[s.i],R=Q4.R={x0:560-w/2,x1:560+w/2,y0:510-d/2,y1:510+d/2};
  Object.assign(START,{x:R.x0+58,y:510});
  Object.assign(EXIT,{x:R.x1-48,y:510});
  buildings=[];
  Q4.cells=q4Flood();
  return true;
 };
 ldChooseEvent=function(){
  if(!ldContract?.do99)return events.apply(this,arguments);
  ldEvent={type:'none',done:true};ldRival=ldRace=null;
 };
 // Place the guardian before native stage lighting attaches.
 Q4.onEnter.unshift(s=>{
  if(evidence)dismiss();
  if(!s?.do99||!boss)return;
  const r=rooms[s.i];
  Q4.waves=[];Q4.spawns=[];
  Object.assign(boss,{x:Q4.R.x1-202,y:510,awake:true,qKind:r.id,kind:r.id});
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
  heals=[{x:START.x+132,y:510-pad,got:false},{x:EXIT.x-134,y:510+pad,got:false}];
 });
 // q444-next's post-load decoration assumes the first boss is Mồm Cống.
 // Keep both guardians distinct in the scanner and trophy tracker.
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
  const a=Math.atan2(p.y-b.y,p.x-b.x),ux=Math.cos(a),uy=Math.sin(a);
  const k=f.step++%6,side=(Math.floor(f.step/6)%2?1:-1)*(high?-1:1);
  f.dir=IX*(p.x-b.x)+IY*(p.y-b.y)<0?-1:1;
  function strike(spec){
   return G.Q4B.strike({caster:b,x:b.x,y:b.y,col:r.glow,t:high?.72:.94,dmg:14,...spec});
  }
  // Every mark snapshots a world position. Changing course after the warning
  // always beats the prediction, including at the edge of the arena.
  function bell(x,y,radius,delay){
   const R=Q4.R;
   strike({shape:'circle',x:clamp(x,R.x0+19,R.x1-19),y:clamp(y,R.y0+19,R.y1-19),
    r:radius,t:high?.69:.83,delay,col:r.ink,dmg:13});
  }
  if(fish&&(k===0||k===3)){
   const L=Math.min(780,d+105);
   f.move='Lao tới';
   f.cast=strike({shape:'line',a,L,w:62,dmg:18,big:true,go(){
    f.dash={ux,uy,remain:L};f.swing=.35;
   }});
   // A return surge runs along the same path. Either bank is safe.
   if(high&&k===3)strike({shape:'line',a,L,w:83,t:.77,delay:.78,dmg:15,col:r.ink});
   f.wait=f.cast.t0+1.2;
  }else if(fish&&(k===1||k===4)){
   f.move='Chuông dội';
   f.cast=strike({shape:'circle',x:p.x,y:p.y,r:69,dmg:15,go(){f.swing=.32}});
   if(k===4){
    const speed=Math.hypot(p.vx,p.vy),vx=speed>8?p.vx/speed:-uy,vy=speed>8?p.vy/speed:ux;
    bell(p.x+vx*109,p.y+vy*109,58,.51);
    if(high)bell(p.x+vx*205,p.y+vy*205,58,.9);
   }else if(high)bell(p.x,p.y,92,.78);
   f.wait=f.cast.t0+1.22;
  }else if(fish&&k===2&&d<241){
   f.move='Quật đuôi';
   f.cast=strike({shape:'fan',a,span:2.28,r:220,t:.87,big:true,dmg:17,go(){f.swing=.42}});
   if(high)strike({shape:'fan',a:a+Math.PI,span:1.82,r:164,delay:.65,t:.76,dmg:13,col:r.ink});
   f.wait=f.cast.t0+1.02;
  }else if(fish){
   // A split wake closes from both sides. Leave an unmarked centre lane.
   f.move='Tách dòng';
   f.cast=strike({shape:'circle',x:p.x,y:p.y,r:49,t:.82,dmg:14,go(){f.swing=.35}});
   for(const sign of [-1,1]){
    const off=sign*103,L=d+240;
    strike({shape:'line',x:b.x-uy*off,y:b.y+ux*off,a,L,w:54,t:.83,delay:.36,col:r.ink,dmg:16});
   }
   f.wait=f.cast.t0+1.16;
  }else if((k===0||k===4)&&d<=258){
   f.move=k===0?'Chém ngang':'Quét mái chèo';
   if(k===0)f.cast=strike({shape:'fan',a,span:high?2.48:1.94,r:228,dmg:19,big:true,go(){f.swing=.42}});
   else f.cast=strike({shape:'fan',a:a-.45*side,span:1.28,r:242,dmg:17,big:true,
    va:side*(high?2.92:2.38),dur:.68,t:.97,go(){f.swing=.44}});
   f.wait=f.cast.t0+(k===0?.95:1.36);
  }else if(k===1){
   // The second crest flows back. The centre stays safe throughout.
   f.move='Sóng ngược';
   f.cast=strike({shape:'ring',rr:65,w:17,vr:212,dur:1.32,dmg:14,col:r.ink,go(){f.swing=.45}});
   if(high)strike({shape:'ring',rr:325,w:15,vr:-206,t:.75,delay:1.53,dur:1.22,dmg:13});
   f.wait=f.cast.t0+(high?3.08:1.82);
  }else if(k===3||k===5){
   // Roots knot around the last footprint, leaving diagonal escapes.
   f.move='Rễ đa';
   f.cast=strike({shape:'circle',x:p.x,y:p.y,r:78,t:.96,big:true,dmg:16,go(){f.swing=.34}});
   for(let i=0;i<4;i++){
    const turn=a+i*Math.PI*.5,rad=i%2?133:159;
    bell(p.x+rad*Math.cos(turn),p.y+rad*Math.sin(turn),high?62:48,i%2?.6:.28);
   }
   if(high&&k===5)bell(p.x,p.y,85,1.06);
   f.wait=f.cast.t0+1.35;
  }else{
   f.move='Rẽ nước';
   f.cast=strike({shape:'line',a,L:Math.max(352,d+60),w:73,dmg:17,go(){f.swing=.37}});
   for(const turn of [-.51,.51])strike({shape:'line',a:a+turn,L:high?527:354,w:39,t:1.19,col:r.ink,dmg:14});
   f.wait=f.cast.t0+1.17;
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
  const range=fish?488:245;
  if(f.wait<=0&&(d<=range||f.step%3===2||f.wait<-.75))attack99(b,f,player,d);
  else if(d>0&&(f.wait<.66||d>range)){
   // Circle into the next windup, never move a visible warning with the boss.
   const step=dt*(fish?158:136)*(b.phase===2?1.18:1)/d;
   const turn=(f.step%2?1:-1)*(d>range?.16:.63);
   const rush=d>(fish?104:91)?1:d<53?-.57:0;
   moveO(b,(dx*rush-dy*turn)*step,(dy*rush+dx*turn)*step,28);
  }
 }
 const step=update;
 update=function(){
  if(mode==='clue99')return;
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
  if(b)$('bossphase').textContent=b.frozen>0?'KẾT TINH':b.ferry.cast?b.ferry.move:b.phase===2?'PHA 2':'PHA 1';
  return result;
 };
 const hit=hitBoss;
 hitBoss=function(){
  const b=encounter()&&boss&&!boss.dead?boss:null,result=hit.apply(this,arguments);
  if(b?.dead){
   if(b.ferry)b.ferry.fell=areaTime;
   for(const effect of G.Q4B.fx)if(effect.caster===b){effect.dmg=0;effect.done=true;effect.life=0}
   if(Q4.spec.do99==='fish')reveal();
   else toast('Long Đò nhường lối · Ra cổng rồi về bến gặp chú Bảy');
  }
  return result;
 };
 const settle=ldComplete;
 ldComplete=function(win){
  if(!ldContract?.do99)return settle.apply(this,arguments);
  if(!ldAccepted||ldRewarded||win&&(!q4Final()||!ldReady()))return;
  if(evidence)dismiss();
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
 G.QRun99=Object.freeze({start,encounter,continueClue,get clueOpen(){return !!evidence}});
})();
