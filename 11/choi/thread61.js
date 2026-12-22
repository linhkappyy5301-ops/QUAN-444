// Optional supplies after combat.
(()=>{
 'use strict';
 const G=globalThis, book=G.BEATS61, hud=G.Signal61;
 if(!book||!hud)return;
 let run=null, previous=null, previousPair=-1;
 // A wave gap, a hidden boss, a falling meteor and a projectile already in
 // flight are still combat. Never rely on proximity or the first kill.
 function fighting(){
  return !!(Q4.spawns.length||Q4.waves.length||enemies.some(e=>!e.dead)||
   (boss&&!boss.dead)||(Q4.spec?.boss&&!boss));
 }
 function safeRoom(){
  return !!(ldContract&&ldAccepted&&!ldRewarded&&player&&Q4.spec&&!G.Q59Tap?.active&&
    !G.Q444StreetHub?.active&&!fighting()&&!G.Q67Threat?.active&&
    !G.Q64Meteor?.active&&!projectiles.some(q=>q.enemy&&q.life>0)&&
    !G.Q4B?.fx?.some(f=>!f.done&&(f.dmg>0||f.go)));
 }
 const canTalk=()=>mode==='play'&&safeRoom();
 const valid=()=>run&&run.contract===ldContract&&ldAccepted&&!G.Q59Tap?.active&&!ldRewarded;
 const live=()=>valid()&&canTalk()&&!U4.expanded&&!document.hidden;
 function start(c){
  hide();run=null;
  if(!c||c.dem||G.Q59Tap?.active||!ldAccepted)return;
  const v=(previousPair+1+Math.floor(Math.random()*(book.length-1)))%book.length;
  previousPair=v;
  run={contract:c,v,beat:book[v],prev:previous,phase:'waiting',reveal:0,picked:null};
 }
 const deploy=ldDeploy;
 ldDeploy=function(){
  const started=ldAccepted,result=deploy.apply(this,arguments);
  if(!started&&ldAccepted)start(ldContract);
  return result;
 };
 function hide(){hud.hide()}
 Q4.onEnter.push(()=>{
  hide();ldStopVoice();
  if(run&&run.phase==='fold')run.phase='waiting';
 });
 function open(){
  if(!live()||run.phase!=='fold')return false;
  const r=run;r.phase='ask';
  G.Q444LivingWorld?.cancelAttack();ldStopVoice();
  hud.show(r.beat,i=>{if(r===run)pick(i)},()=>{
   if(r!==run||r.phase!=='ask')return;
   r.phase='fold';play();
  },r.prev?.echo);
  return true;
 }
 function reward(effect,echo=false){
  const p=party[active];
  if(effect==='guard')shield=Math.max(shield,echo?4:12);
  if(effect==='heal'){
   if(p.hp<p.maxhp)p.hp=Math.min(p.maxhp,p.hp+(echo?7:22));
   else shield=Math.max(shield,echo?3:7);
  }
  if(effect==='charge'){gainCharge(echo?6:20);p.energy=Math.min(100,p.energy+(echo?10:28))}
  if(effect==='scan'){ldBuff('lens',echo?9:35);run.reveal=echo?3:8}
 }
 function pick(i){
  if(!valid()||!safeRoom()||mode!=='encounter5'||run.phase!=='ask'||(i!==0&&i!==1))return false;
  const r=run,a=r.beat.actions[i];
  r.picked=i;r.phase='done';previous=a;reward(a.effect);
  ring(player.x,player.y,['#7ef2d7','#ffb254','#f6a8db','#81d395'][r.v],60,.44);
  sound(520,.09,'sine',.025);
  play();
  return true;
 }
 function offer(){
  if(!live()||run.phase==='done'){hide();return}
  if(run.phase==='waiting'){
   if(run.prev&&!run.ack){run.ack=true;reward(run.prev.effect,true)}
   run.phase='fold';
  }
  if(run.phase==='fold'&&!hud.open)hud.fold(run.beat,open);
 }
 const update0=update;
 update=function(dt){
  const result=update0.apply(this,arguments);
  if(valid()&&mode==='play')run.reveal=Math.max(0,run.reveal-dt);
  offer();return result;
 };
 const render=draw;
 draw=function(t){
  render.apply(this,arguments);
  if(!live()){hide();return}
  if(!hud.open)offer();
  if(run.reveal>0){
   ctx.save();ctx.strokeStyle='#a2ffe0';ctx.lineWidth=1.5;
   for(const p of specimens)if(!p.got){
    const [x,y]=pr(p.x,p.y);ctx.beginPath();ctx.ellipse(x,y,21,8,0,0,7);ctx.stroke()
   }
   ctx.restore();
  }
 };
 const finish0=ldComplete;
 ldComplete=function(){
  const result=finish0.apply(this,arguments);hide();
  return result;
 };
 const ui0=ui;
 ui=function(v){if(!v)hide();return ui0.apply(this,arguments)};
 document.addEventListener('keydown',e=>{
  if(!live()||e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return;
  if(['z','c'].includes(e.key.toLowerCase())&&open()){
   e.preventDefault();e.stopImmediatePropagation();
  }
 },true);
 G.Q61={get state(){return run},pick,open,canTalk,fighting,get showing(){return hud.open}};
})();
