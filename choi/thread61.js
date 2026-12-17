// Tần số 04:44 • one optional street encounter per contract.
// Residents wait for the room to clear. Conversations use the standard paused UI.
(()=>{
 'use strict';
 const G=globalThis, story=G.Q4S, book=G.BEATS61, hud=G.Signal61;
 if(!story||!book||!hud)return;
 let run=null;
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
 const trace=record=>record&&book[record[0]]?.[record[1]]?.actions?.[record[2]];
 function chapter(c){
  const s=story.state;
  if(c.a5==='fin')return 7;
  const d=story.due();if(d>0)return d;
  if(!s.seen.length&&!story.nights())return 0;
  if(s.endings.length)return 10;
  return story.flag('dem')?9:8;
 }
 // The coin decision changes what turns up two chapters later, across ranks.
 function witness(id,v){
  const b=book[id][v];
  if(id!==5||!story.flag('hoi')&&!story.flag('giau'))return b;
  const lines=story.flag('hoi')?[
   'Bữa hỏi tiền công, Ban đóng dấu lên tên tụi con.',
   'Ban gửi ảnh trả lời vụ tiền công. Ai chụp ba đứa?',
   'Hỏi vụ tiền giấy hả? Sổ Ban kẹp trúng càng tui!'
  ]:[
   'Đồng xu giấu bữa đó vừa in dấu lên sổ của Ban.',
   'Gỡ đồng xu sau ảnh. Ba đứa trong hình, ai chụp?',
   'Xu bây giấu dính vô sổ. Càng tui kẹt rồi, gỡ coi!'
  ];
  return {...b,line:lines[v]};
 }
 function start(c){
  hide();run=null;
  if(!c||c.dem||G.Q59Tap?.active||!ldAccepted)return;
  const s=story.state,last=s.trail[s.trail.length-1],id=chapter(c);
  // Each encounter type has a route through the same central clues.
  // Avoid the previous witness type and the last variant used in this chapter.
  const recent=s.trail.slice().reverse().find(a=>a[0]===id);
  const pool=[0,1,2].filter(i=>i!==last?.[1]&&i!==recent?.[1]);
  const v=id===0&&!last?0:pool[Math.floor(Math.random()*pool.length)],beat=witness(id,v);
  run={contract:c,id,v,beat,prev:trace(last),phase:'waiting',reply:'',reveal:0,picked:null};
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
  r.picked=i;r.phase='answer';r.reply=a.reply;
  if(r.id<8&&(r.id!==7||r.contract.a5!=='fin'))story.resolveField(r.id,i);
  if(r.id===7&&r.contract.a5!=='fin')r.reply=ending();
  story.remember(r.id,r.v,i);reward(a.effect);
  ring(player.x,player.y,['#7ef2d7','#ffb254','#f6a8db'][r.v],60,.44);
  if(r.id===8&&r.v===1&&i===1)G.Q59Sound?.play('bell',active,{});
  else sound(520,.09,'sine',.025);
  hud.reply(r.beat,r.reply,()=>{
   if(r!==run||r.phase!=='answer')return;
   r.phase='done';play();
  });
  return true;
 }
 function ending(){return story.isGood()?'04:45 · Cả xóm đồng thanh “Có!”':'04:44 · Trên bản đồ, cả quận trắng xóa.'}
 // The invitation is optional. Leaving the room carries an unanswered
 // thread to the next cleared room. A reply is committed once, never by timer.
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
  const r=run,n=LD.completed||0;
  const result=finish0.apply(this,arguments);hide();
  if(r&&r.contract.a5==='fin'&&r.picked!==null&&LD.completed>n&&story.resolveField(7,r.picked)){
   const h=$('dialog')?.querySelector('h2');
   if(h)h.textContent=ending();
  }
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
