// CHƠI NGAY now opens three real offers. Keep quick navigation after deployment.
(()=>{
 'use strict';
 const by=id=>document.getElementById(id), G=globalThis;
 const main=by('start'),nav=by('nav57'),quest=by('u4quest');
 if(!main||!nav||!quest||typeof main.after!=='function'||!main.onclick)return;
 const story=document.createElement('button');
 story.id='story60';story.type='button';
 story.title='Chọn người dẫn đội ở Xuân Về, Chợ Mới, Cống ngầm hoặc Thủ Thiêm';
 story.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="9" cy="7" r="4"/><path d="M2 21v-3q0-5 7-5t7 5v3M16 4q6 3 0 7m2 3q5 1 4 7"/></svg>CHỌN ĐỘI';
 story.onclick=main.onclick;
 main.after(story);
 by('district60').onclick=()=>{if(mode==='menu'){audioStart();G.Q444StreetHub.enter()}};

 main.type='button';
 main.title='Chọn một trong ba hợp đồng. Có thể yêu cầu kèo khó hơn.';
 main.innerHTML='<i class="quickPlay60" aria-hidden="true"></i>CHƠI NGAY<small>3 kèo · Có lưu</small>';
 const go=document.createElement('button');
 go.type='button';go.id='guideGo60';go.hidden=true;
 go.title='Đi tới mục tiêu đang ghim';
 quest.appendChild(go);
 const ticker=document.createElement('div');
 ticker.id='beat792';ticker.hidden=true;
 ticker.innerHTML='<b></b><span></span><i></i>';
 quest.appendChild(ticker);
 const [grade,task,meter]=ticker.children;
 let previous='';
 function paintStyle(show){
  const j=G.Q4J?.state,a=j?.style;
  const visible=show&&a&&a.contract===ldContract&&!U4.expanded&&!Q4.clear&&
   !Q4.spec?.boss&&!G.Q64Meteor?.active&&!G.Q79News?.showing('route');
  if(!visible){if(!ticker.hidden)ticker.hidden=true;previous='';return}
  const rank=j.score||archive.length||found?G.Q4J.grade(Q4.plan.length):'–';
  const time=a.key==='chain'&&a.n&&!a.won?Math.max(0,Math.ceil(j.comboT*10)):0;
  const state=rank+a.key+a.n+':'+a.mask+':'+time+':'+a.won;
  if(state===previous)return;
  previous=state;ticker.hidden=false;
  grade.textContent='Nhịp '+rank;
  task.textContent=a.won?'✓ +'+a.points+' điểm nhịp':
   (a.key==='skill'&&a.mask?'Dùng chiêu '+(a.mask===1?'2':'1'):a.title)+' · '+a.n+'/'+a.need;
  ticker.classList.toggle('won',a.won);
  meter.style.transform='scaleX('+(time?time/28:a.n/a.need)+')';
 }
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
 // On the first guided hunt the existing score strip teaches one action at a
 // time. It still yields to transmissions, specimen reveals and special events.
 const guided=()=>ldContract?.rank==='F'&&G.Q72Life?.guidedHunt?.()&&!q4StoryRoute(ldContract)&&
   !G.Q64Meteor?.active&&!G.Q79News?.showing('route')&&(!G.Q80Director?.busy()||Q4.clear&&ldReady());
 function morning(target,low,nearby){
  const touch=U4.touch,move=touch?'Tự đi':'Bấm N';
  let text='',cue=null;
  if(U4.ctxKind==='sample'&&scanCD<=0){
   text=touch?'Chạm QUÉT để lấy mẫu':'Bấm E để lấy mẫu';cue='u4act';
  }else if(Q4.clear&&ldReady()){
   if(!U4.path){
    text=(touch?'Chạm Ra cổng':'Bấm N')+(q4Final()?' để nhận thưởng':' để chọn lối đi');cue=go.id;
   }
  }else if(low){
   text=touch?'Chạm túi ✚ để hồi máu':'Bấm H để hồi máu';cue='u4bag';
  }else if(nearby){
   text=touch?'Giữ ĐÁNH · Chạm » để né':'Giữ J đánh · K né vệt đỏ';cue='u4attack';
  }else if(target?.t&&!U4.path){
   text=move+(crystals.includes(target.t)?' để nhặt tinh thể':specimens.includes(target.t)?' tới chỗ quét mẫu':' để tới mục tiêu');
   cue=go.id;
  }
  focusCue(touch||cue===go.id?cue:null);
  if(!text){paintStyle(false);return}
  if(previous===text)return;
  previous=text;ticker.hidden=false;ticker.classList.remove('won');
  grade.textContent='Sáng';task.textContent=text;meter.style.transform='scaleX(0)';
 }
 function paint(){
  const show=!!run();
  if(go.hidden===show){go.hidden=!show;quest.classList.toggle('guided60',show)}
  if(!show||U4.expanded){paintStyle(false);focusCue(null);return}
  const moving=!!U4.path;
  const label=moving?'Dừng':Q4.clear?'Ra cổng':'Tự đi';
  if(go.textContent!==label){
   go.textContent=label;
   go.title=moving?'Dừng tự đi':'Tự đi tới mục tiêu đang ghim';
   go.setAttribute('aria-label',go.title);
  }
  const target=moving?null:u4NavTarget();
  const disabled=!moving&&!target?.t;
  if(go.disabled!==disabled)go.disabled=disabled;
  // A single, steady cue. No flashing, input automation or overlays over combat.
  const low=party[active].hp<party[active].maxhp*.35&&ldGear==='medkit'&&!ldKitUsed;
  // For the two guests, suggest the follow-up only while its target is in
  // reach. A distant unmarked enemy won't set off a false lamp/dive cue.
  const foes=active>=3?targets(player,500).filter(e=>!e.lwSpawn&&(e!==boss||e.awake)):null;
  const nearby=foes?foes.length>0:enemies.some(e=>!e.dead&&!e.lwSpawn&&dist(player,e)<(active===0?93:250));
  if(guided()){
   morning(target,low,nearby);return;
  }
  paintStyle(show);
  const can=i=>nearby&&combatHits>=1&&party[active].hp>(G.Q64Risks?.price(i)||0)&&
   G.Q444Next?.state?.cool[i]<=0&&!by('q4skill'+i)?.disabled;
  let skill=can(0)?'q4skill0':null;
  if(active===3&&can(1)&&foes.some(e=>e.marked>0&&dist(player,e)<400))skill='q4skill1';
  if(active===4&&(!skill||!foes.some(e=>e.curse72>0||dist(player,e)<=170)))
   skill=can(1)?'q4skill1':null;
  const goal=G.Q4J?.state.style;
  const mark=goal?.key==='mark'&&!goal.won&&scanCD<=0&&enemies.some(e=>!e.dead&&!e.hide&&!e.marked&&dist(player,e)<160&&visible(player,e));
  if(goal?.key==='skill'&&goal.mask===1&&can(1))skill='q4skill1';
  focusCue(low&&U4.touch?'u4bag':(U4.ctxKind==='sample'||(mark&&U4.ctxKind!=='talk'&&U4.ctxKind!=='gate'))&&U4.touch?'u4act':
   charge>=100&&combatHits>=4&&over<=0&&(active!==0||party[0].hp>(G.Q64Risks?.tuning.transform||0))?(U4.touch?'u4over':'transform'):
   skill||(nearby&&U4.touch?'u4attack':!moving&&!go.disabled&&!nearby?'guideGo60':null));
 }
 function launch(resume=false){
  if(mode!=='menu'||ldAccepted||G.Q444StreetHub?.active||G.Q59Tap?.active)return;
  ldStopVoice();clearKeys();u4Cancel();u4Expand(false);
  if(!Number.isInteger(chosen)||!chars[chosen]||(G.Q75&&!G.Q75.unlocked(chosen)))chosen=G.Q75?.main??0;
  if(!LD.equipment.includes(ldGearChoice))ldGearChoice='medkit';
  main.blur();by('titleScreen').classList.add('hidden');
  ldBoard(resume!==true);
 }
 main.onclick=launch;
 const deploy=ldDeploy;
 ldDeploy=function(){
  const wasActive=ldAccepted;
  const result=deploy.apply(this,arguments);
  if(!wasActive&&run()){
   Q4.fade=0;
   ldStopVoice();
   toast(U4.touch?'Kéo để đi · Giữ ĐÁNH':'WASD di chuyển · Giữ J đánh');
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
  if(!v){paintStyle(false);go.hidden=true;quest.classList.remove('guided60');focusCue(null)}
  else if(run())paint();
  return result;
 };
 G.Q60Quick={launch,get active(){return !!run()},get guided(){return !!run()&&guided()}};
})();
