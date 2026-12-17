// Instant entry to one real F contract. All combat, rewards, tape choices and saves
// stay in the original campaign pipeline. Only the opening menus are bypassed.
(()=>{
 'use strict';
 const by=id=>document.getElementById(id), G=globalThis;
 const main=by('start'),nav=by('nav57'),quest=by('u4quest');
 if(!main||!nav||!quest||typeof main.after!=='function'||!main.onclick)return;
 const story=document.createElement('button');
 story.id='story60';story.type='button';
 story.title='Chọn nhân vật chính và nhận hợp đồng';
 story.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="9" cy="7" r="4"/><path d="M2 21v-3q0-5 7-5t7 5v3M16 4q6 3 0 7m2 3q5 1 4 7"/></svg>CHỌN ĐỘI';
 story.onclick=main.onclick;
 main.after(story);
 by('district60').onclick=()=>{if(mode==='menu'){audioStart();G.Q444StreetHub.enter()}};

 main.type='button';
 main.title='Nhận ngay hợp đồng hạng F. Kết quả được lưu vào hồ sơ.';
 main.innerHTML='<i class="quickPlay60" aria-hidden="true"></i>CHƠI NGAY<small>F · 3 ải · Có lưu</small>';
 const go=document.createElement('button');
 go.type='button';go.id='guideGo60';go.hidden=true;
 go.title='Đi tới mục tiêu đang ghim';
 quest.appendChild(go);
 const run=()=>mode==='play'&&ldAccepted&&ldContract?.quick60&&!G.Q59Tap?.active;
 go.onclick=()=>{
  if(!run()||U4.expanded)return;
  if(U4.path){u4Cancel();paint();return}
  const n=u4NavTarget();if(!n?.t)return;
  // Follow the same route and collision rules as a tap on the world.
  const target=n.t,contract=ldContract;
  const arrive=specimens.includes(target)?()=>{
   if(run()&&ldContract===contract&&!target.got&&dist(player,target)<82)scan();
  }:null;
  if(u4Go(target,arrive))paint();
 };
 let highlighted=null;
 function focusCue(id){
  const next=id&&by(id);
  if(highlighted===next)return;
  highlighted?.classList.remove('cue60');
  highlighted=next;
  highlighted?.classList.add('cue60');
 }
 function paint(){
  const show=!!run();
  if(go.hidden===show){go.hidden=!show;quest.classList.toggle('guided60',show)}
  if(!show||U4.expanded){focusCue(null);return}
  const moving=!!U4.path;
  const label=moving?'Dừng':'Tự đi';
  if(go.textContent!==label){
   go.textContent=label;
   go.title=moving?'Dừng tự đi':'Tự đi tới mục tiêu đang ghim';
   go.setAttribute('aria-label',go.title);
  }
  const disabled=!moving&&!u4NavTarget()?.t;
  if(go.disabled!==disabled)go.disabled=disabled;
  // A single, steady cue. No flashing, input automation or overlays over combat.
  const low=party[active].hp<party[active].maxhp*.35&&ldGear==='medkit'&&!ldKitUsed;
  const nearby=enemies.some(e=>!e.dead&&!e.lwSpawn&&dist(player,e)<(active===0?93:250));
  const skill=nearby&&party[active].hp>(G.Q64Risks?.price(0)||0)&&combatHits>=1&&G.Q444Next?.state?.cool[0]<=0&&!by('q4skill0')?.disabled;
  focusCue(low&&U4.touch?'u4bag':U4.ctxKind==='sample'&&U4.touch?'u4act':
   charge>=100&&combatHits>=4&&over<=0&&(active!==0||party[0].hp>(G.Q64Risks?.tuning.transform||0))?(U4.touch?'u4over':'transform'):
   skill?'q4skill0':nearby&&U4.touch?'u4attack':!moving&&!go.disabled&&!nearby?'guideGo60':null);
 }
 function pick(){
  // Let the story module author the tutorial. A quick roll must not replace the
  // player's existing board or silently select a finale or special story order.
  if(!LD.completed&&!G.Q4S?.flag('tut')){
   const previous=ldOffers;
   try{
    const intro=ldRoll('F').find(c=>c.a5==='tut');
    if(intro)return intro;
   }finally{ldOffers=previous}
  }
  return ldMake('F');
 }
 function launch(){
  if(mode!=='menu'||ldAccepted||G.Q444StreetHub?.active||G.Q59Tap?.active)return;
  const c=pick();
  if(!c||c.rank!=='F'||c.boss||c.dem||c.a5==='fin')return story.click();
  ldStopVoice();clearKeys();u4Cancel();u4Expand(false);
  if(!Number.isInteger(chosen)||!chars[chosen])chosen=0;
  if(!LD.equipment.includes(ldGearChoice))ldGearChoice='medkit';
  ldContract={...c,quick60:true};
  ldDeploy();
  if(!run())return;
  Q4.fade=0;
  // Keep the title underneath the hidden overlay from retaining focus or showing
  // through the first pause panel when the hero selector was never visited.
  main.blur();by('titleScreen').classList.add('hidden');
  paint();
 }
 main.onclick=launch;
 const deploy=ldDeploy;
 ldDeploy=function(){
  const wasActive=ldAccepted;
  const result=deploy.apply(this,arguments);
  if(!wasActive&&run()){
   ldStopVoice();
   toast(U4.touch?'Kéo bên trái để đi · Giữ ĐÁNH khi đến gần':'WASD để đi · Giữ J để đánh · U / I ra chiêu');
   G.Q4J?.hint('attack');
   G.Q4J?.hint('skill');
  }
  return result;
 };
 const render=u4RenderQuest;
 u4RenderQuest=function(){
  const result=render.apply(this,arguments);
  if(ldContract?.quick60||!go.hidden)paint();
  return result;
 };
 const show=ui;
 ui=function(v){
  const result=show.apply(this,arguments);
  if(!v){go.hidden=true;quest.classList.remove('guided60');focusCue(null)}
  else if(run())paint();
  return result;
 };
 G.Q60Quick={launch,get active(){return !!run()}};
})();
