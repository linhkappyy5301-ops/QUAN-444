// Long Mạch · private RC4 candidate, actual native hunt + permanent pet.
// Approved transparent assets only. No standalone duplicate combat engine.
(()=>{
 'use strict';
 const G=globalThis,C=G.Q444LongMachCore;if(!C)return;
 const ART='long-mach444/',COL='#71e5dc',U=76.7,geo=C.arena(U),key='long-mach-444';
 const imgs={};for(const n of ['long-mach0','long-mach1','long-mach-con0','long-mach-con1','long-mach-con2','map-loc0','map-loc1','map-loc2']){
  const im=new Image();im.decoding='async';im.src=ART+n+'.png';imgs[n]=im;
 }
 const assetsOK=()=>['long-mach0','long-mach1','long-mach-con1'].every(n=>imgs[n]?.complete&&imgs[n].naturalWidth>0);
 const rank=G.QRank992,eligible=i=>C.eligible({rank:LD_RANKS[ldRank()],joined:G.Q75?.unlocked(i)===true,branches:rank?.progress(i)?.count});
 const canOffer=()=>assetsOK()&&ldRank()===6&&chars.some((_,i)=>eligible(i));
 const active=()=>ldContract?.longMach444===C.ID&&Q4.spec?.longMach444===C.ID&&ldAccepted&&!ldRewarded&&boss?.longMach444===C.ID;
 const port=C.createSettlementPort(),runs=new WeakMap();
 Q4_THEMES[key]={...Q4_THEMES.kenh,name:'SÂN LONG MẠCH'};
 // Explicit S filter always exposes one special hunt when eligible; regular S
 // offers and the mixed-rank rarity curve remain unchanged.
 const roll0=ldRoll;
 ldRoll=function(filter){
  const cards=roll0.apply(this,arguments)||ldOffers;
  if(filter==='S'&&canOffer()&&Array.isArray(cards)){
   const c=cards.find(v=>v.rank==='S'&&!v.special&&!v.do99&&!v.a5&&v.song==null&&!v.dem);
   if(c)Object.assign(c,{longMach444:C.ID,special:true,rank:'S',ri:6,zone:1,npc:'tin',cat:'Săn boss',
    title:'Truy săn Long Mạch',desc:'Hạ Long Mạch · nhận Long Mạch Con lần đầu.',condition:'Sân Long Mạch · Cần 5 nhánh',
    c:0,s:0,k:0,boss:true,boss997:null,evt:'none',mod:'thuong',mission80:null,optS:0,optK:0,bonus:0});
  }
  return cards;
 };
 // Final gate applies only to this encounter, including captain changes after
 // inspecting its dossier. Ordinary ranked hunts use unchanged rank rules.
 G.QRank992=Object.freeze({...rank,show(c,i){
  if(c?.longMach444===C.ID&&!eligible(i)){toast('LONG MẠCH · Đội trưởng cần đủ 5 nhánh và đội hạng S');return false}
  return rank.show(c,i)
 }});
 const count0=q4StageCount,plan0=q4MakePlan,layout0=q4Layout,events0=ldChooseEvent;
 q4StageCount=function(c){return c?.longMach444===C.ID?1:count0.apply(this,arguments)};
 q4MakePlan=function(c){
  if(c?.longMach444!==C.ID)return plan0.apply(this,arguments);
  return [{i:0,n:1,longMach444:C.ID,special:true,z:1,zone:1,theme:key,boss:true,song:null,kinds:[],kiosk:null,down:false,needC:0,needS:0,addC:0,addS:0,kill:0,pattern:'chase'}];
 };
 q4Layout=function(s){
  if(s?.longMach444!==C.ID)return layout0.apply(this,arguments);
  const R=Q4.R={x0:60,y0:60,x1:60+geo.width,y1:60+geo.depth};
  const mid=(R.y0+R.y1)/2;Object.assign(START,{x:R.x0+120,y:mid});Object.assign(EXIT,{x:R.x1-100,y:mid});
  buildings=[];Q4.cells=q4Flood();return true;
 };
 ldChooseEvent=function(){if(ldContract?.longMach444!==C.ID)return events0.apply(this,arguments);ldEvent={type:'none',done:true};ldRival=ldRace=null};
 // Native actor, original HP and damage handlers. Non-stock action avoids
 // the ordinary Mồm Cống combat loop. No randomly spawned escorts here.
 Q4.onEnter.unshift(s=>{
  if(s?.longMach444!==C.ID||!boss)return;
  const mid=(Q4.R.y0+Q4.R.y1)/2;
  Object.assign(boss,{longMach444:C.ID,name:'Long Mạch',qKind:C.ID,kind:C.ID,
    x:Q4.R.x0+geo.width*.57,y:mid,awake:true,action:'long-mach',timer:0,phase:1,
    max:530,hp:530,dir:-1,width444:geo.bodyLength,height444:330,
    intro99:{serial:444,name:'LONG MẠCH',tag:'Né vùng sáng · Đánh lõi lúc nó thu mình',ink:COL,glow:COL,h:295}});
  Q4.waves=[];Q4.spawns=[];enemies=[];
  const ok=port.bind(ldContract,boss,s,{verifiedArena:true,approvedArt:assetsOK(),hero:chosen,rank:'S',joined:true,branches:rank.progress(chosen).count});
  if(ok)runs.set(ldContract,{timer:C.scheduler(),cast:null,t:0,dir:-1,move:'',last:0,shot:0});
 });
 Q4.onEnter.push(s=>{
  if(s?.longMach444!==C.ID)return;Q4.waves=[];Q4.spawns=[];enemies=[];
  const R=Q4.R;heals=[{x:START.x+130,y:R.y0+geo.depth*.25,got:false},{x:START.x+130,y:R.y0+geo.depth*.75,got:false}];
 });
 const load0=loadLevel;loadLevel=function(){const r=load0.apply(this,arguments);if(active())boss.qKind=C.ID;return r};
 const objectives0=ldObjective,target0=u4ObjTarget;
 ldObjective=function(c=ldContract,progress=false){
  if(c?.longMach444!==C.ID)return objectives0.apply(this,arguments);
  return [{label:'Hạ Long Mạch',need:1,have:progress&&c===ldContract&&boss?.longMach444===C.ID&&boss.dead?1:0}];
 };
 u4ObjTarget=function(label){if(active()&&label==='Hạ Long Mạch')return boss.dead?null:boss;return target0.apply(this,arguments)};
 const update0=update;
 update=function(dt){
  const before=areaTime,b=boss,r=update0.apply(this,arguments);
  if(mode!=='play'||!active()||b!==boss||!(areaTime>before))return r;
  const a=runs.get(ldContract);if(!a)return r;
  if(b.dead){a.timer.cancel();for(const f of G.Q4B.fx)if(f.caster===b||f.source===b){f.done=true;f.life=0;f.dmg=0}return r}
  const actual=Math.min(.12,areaTime-before);a.t+=actual;b.phase=b.hp/b.max<=.48?2:1;
  const p=player,dx=p.x-b.x,dy=p.y-b.y,d=Math.hypot(dx,dy)||1;
  if(Math.abs(IX*dx+IY*dy)>5)a.dir=IX*dx+IY*dy>0?1:-1;
  if(b.stun>.18||b.frozen>0){a.timer.cancel();a.cast=null;return r}
  const st=a.timer.state();
  if(st.phase==='ready'&&d>100){
   // Coil into attack range by native bounds/collision. Avoid body clipping
   // at arena edges: broad lane movement and conservative body footprint.
   const unit=actual*(b.phase===2?105:83)/d;
   const nx=clamp(b.x+dx*unit,Q4.R.x0+geo.bodyLength*.47,Q4.R.x1-geo.bodyLength*.47);
   const ny=clamp(b.y+dy*unit,Q4.R.y0+130,Q4.R.y1-130);
   moveO(b,nx-b.x,ny-b.y,35);
  }
  const e=a.timer.step(actual,{hp:b.hp,max:b.max,boss:b,target:p,rect:Q4.R,unit:U});
  if(e?.type==='telegraph'){
   const q=e.cue; a.move=({breath:'Hơi thở',sweep:'Quật thân',ground:'Vỡ mạch'})[q.kind];
   const shape=q.shape==='circle'?{shape:'circle',r:q.r}:q.shape==='line'?{shape:'line',a:q.a,L:q.L,w:q.w}:{shape:'fan',a:q.a,r:q.r,span:q.span};
   a.cast=G.Q4B.strike({caster:b,source:b,x:q.x,y:q.y,...shape,t:q.windup,dmg:Math.max(1,Math.round(q.damage*.25)),col:COL,big:true});
  }
  if(e?.type==='recovered'){a.cast=null;a.move='';}
  return r;
 };
 function drawBossAsset(c,b,x,y,scale,t){
  const a=runs.get(ldContract);if(!a)return false;
  const phase=a.timer.state().phase,pose=phase==='telegraph'&&a.move!=='Hơi thở'?0:1;
  const im=imgs['long-mach'+pose],anchor=pose?[840,797]:[956,685];
  if(!im?.complete||!im.naturalWidth)return false;
  const s=geo.bodyLength/1394*scale; // metre length tied to approved stretched alpha bounds
  c.save();c.translate(x,y);c.scale(a.dir,1);c.globalAlpha*=b.flash>.07?.72:1;
  if(!G.Q4J?.state?.reduce)c.translate(0,Math.sin(t*2.4)*2);
  c.drawImage(im,-anchor[0]*s,-anchor[1]*s,im.naturalWidth*s,im.naturalHeight*s);c.restore();
  return true;
 }
 const draw0=drawBoss25;
 drawBoss25=function(b,t){
  if(!b?.longMach444||!active())return draw0.apply(this,arguments);
  const q=pr(b.x,b.y),a=runs.get(ldContract);
  shadow3(b.x,b.y,105);
  // The combat hit point is the luminous core at the centre of the monster,
  // not its decorative extended tail. Communicate the actual target.
  drawBossAsset(ctx,b,q[0],q[1],IZOOM,t);
  const recover=a?.timer.state().phase==='recover';
  ctx.save();ctx.strokeStyle=recover?'#baffb2':'#77d5d4aa';ctx.lineWidth=2;
  ctx.beginPath();ctx.ellipse(q[0],q[1],43*IZOOM,20*IZOOM,0,0,Math.PI*2);ctx.stroke();ctx.restore();
  label(b.x,b.y,42,recover?'LÕI LỘ · PHẢN CÔNG':'LÕI LONG MẠCH',COL,11);
 };
 const hud0=updateHUD;
 updateHUD=function(){const r=hud0.apply(this,arguments);if(active()&&!boss.dead){
  const a=runs.get(ldContract),name=$('bossbar')?.querySelector('div');if(name)name.textContent='LONG MẠCH';
  const el=$('bossphase');if(el)el.textContent=(boss.phase===2?'PHA 2 · ':'')+(a?.timer.state().phase==='recover'?'LÕI LỘ · PHẢN CÔNG':a?.move||'Né vùng sáng');
 }return r};
 const hit0=hitBoss;
 hitBoss=function(){const b=active()&&boss&&!boss.dead?boss:null,r=hit0.apply(this,arguments);if(b?.dead){
  const a=runs.get(ldContract);a?.timer.cancel();for(const f of G.Q4B.fx)if(f.caster===b||f.source===b){f.done=true;f.life=0;f.dmg=0}
  toast('LONG MẠCH ĐÃ GỤC · ĐẾN CỔNG NHẬN THÚ');
 }return r};
 // Permanent grant runs only from existing living.js success branch. No
 // ad-hoc win endpoint; only a genuine native boss death and exit settle.
 function stageWin(data,ctx){return port.stage(data,ctx)}
 const done0=ldComplete;
 ldComplete=function(win){
  const c=ldContract,had=G.QReview444?.snapshot().longMach444?.grant,was=ldRewarded;
  const r=done0.apply(this,arguments);
  if(c?.longMach444===C.ID&&win&&!was&&ldRewarded&&!had&&G.QReview444?.snapshot().longMach444?.grant){
   const target=document.querySelector('#dialog .receipt143')||document.getElementById('dialog');
   if(target){const line=document.createElement('p');line.className='ldRewardBanner';line.dataset.longmachNew='1';line.textContent='Nhận Long Mạch Con · Có thể cưỡi trong phố';target.prepend(line)}
  }
  return r;
 };
 const owned=()=>G.QReview444?.snapshot().pets.includes(C.PET)===true;
 const canMount=(h,g,busy)=>owned()&&assetsOK()&&h?.id===0&&(G.Q444Skins?.current||'original')==='original'&&g&&[0,1,3,4].includes(g.zone)&&!g.ride&&!busy&&Math.abs(h.x)<850&&Math.abs(h.z)<150;
 function drawMount(c,p,height,dir,moving,t){
  const im=imgs['long-mach-con1']; if(!im?.complete||!im.naturalWidth)return false;
  // Approved composite lêDUY idle; retain human identity in motion, use
  // subtle bob rather than substituting the Quái variant automatically.
  const s=height/(1.72*260);c.save();c.translate(p.x,p.y);c.scale(dir,1);
  c.fillStyle='#0d0c09a8';c.beginPath();c.ellipse(0,0,height*1.06,height*.11,0,0,Math.PI*2);c.fill();
  c.translate(0,moving&&!G.Q4J?.state?.reduce?-Math.abs(Math.sin(t*6))*3:0);
  c.drawImage(im,-600*s,-775*s,im.naturalWidth*s,im.naturalHeight*s);c.restore();return true;
 }
 G.Q444LongMachDraft=Object.freeze({ready:assetsOK,eligible,stageWin,owned,canMount,drawMount,geometry:geo,active});
})();
