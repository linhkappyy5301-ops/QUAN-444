// Bài tập mở màn · dùng sân tập, nhân vật và va chạm của trận thật.
(()=>{
 'use strict';
 const G=globalThis,doc=document,room=G.Q59Tap,life=G.Q72Life,fx=G.Q59FX;
 if(!room||!life||!fx||!$('u4')||!$('start'))return;
 const steps=['move','attack','skill'],radius=36;
 let lesson=null;
 const point=(p,d)=>({x:p.x+IX*d,y:p.y+IY*d});
 function pending(){
  if(LD.training80)return steps.includes(LD.training80);
  // Existing saves can opt in through Cách chơi, including the old island tour.
  if(LD.completed||LD.history.length||LD.duels||LD.upgrades.some(Boolean))return false;
  try{if(localStorage.getItem('qt444-tour-v3'))return false}catch{}
  const s=life.read();
  return s.week===1&&s.slot===0;
 }
 function save(step){
  // A single profile write commits the lesson and its reward together.
  // Never replace 'done' with an earlier checkpoint, even on replay or skip.
  if(LD.training80==='done')return;
  if(step==='done')LD.crystals+=2;
  LD.training80=step;ldSave();
 }
 function instruction(){
  if(!lesson)return;
  const {step,box,paid}=lesson;
  const i=steps.indexOf(step),end=i<0;
  const lines=U4.touch
   ?['Kéo cần trái tới vòng sáng','Chạm <strong>ĐÁNH</strong> để tấn công','Chạm <strong>Đột kích</strong> để lao tới']
   :[lesson.steer?'Dùng <kbd>W A S D</kbd> tới vòng sáng':'Giữ <kbd>D</kbd> hoặc <kbd>→</kbd> tới vòng sáng','Bấm <kbd>J</kbd> để đánh trúng','Bấm <kbd>U</kbd> để Đột kích'];
  const label=end?(paid?'✦ +2 TINH THỂ':'ĐÃ TẬP XONG · ĐÃ NHẬN QUÀ'):(lesson.replay?'SÂN TẬP':'THỨ HAI · TẬP ĐÁNH')+'　'+(i+1)+' / 3';
  box.dataset.step=doc.body.dataset.training80=step;
  box.querySelector('small').textContent=label;
  box.querySelector('p').innerHTML=end?(lesson.replay?'Trụ sở → Xưởng Sắt · 2 tinh thể và 50 xu để tăng máu và sức đánh lần đầu.':
   'Còn đủ <strong>2 lượt</strong>. Sáng đi săn lấy băng, tối thu âm với Tín.'):lines[i];
  const button=box.querySelector('button');
  button.textContent=end?'Lên đảo':lesson.replay?'Bỏ qua':'Tự chơi';
  button.setAttribute('aria-label',end?'Lên đảo xem việc tiếp theo':lesson.replay?'Bỏ qua bài tập, lên đảo':'Bỏ hướng dẫn và tự chơi trên đảo');
 }
 function next(step){
  clearKeys();
  lesson.step=step;
  if(step==='reward'){
   lesson.paid=LD.training80!=='done';
   if(!lesson.replay)life.beginMonday();
   save('done');
   G.Q59Sound?.play('bell');
   enemies=[]; // The ordinary practice room would regenerate the defeated trio.
  }else{
   save(step);
   if(step!=='move'&&!lesson.enemy){
    const t=point(player,78),e=q4Enemy('vo',t.x,t.y,0);
    delete e.sg;delete e.sgName;
    const hp=Math.ceil(party[active].atk*2.25);
    Object.assign(e,{hp:step==='skill'?hp-party[active].atk:hp,max:hp,dir:-1,qNext:Infinity});
    enemies=[lesson.enemy=e];ring(t.x,t.y,'#ffbd73',40,.32);
   }
  }
  instruction();
 }
 function enter(replay=false){
  if(lesson||mode!=='menu'||room.active||G.Q444StreetHub?.active||doc.querySelector('dialog[open]'))return false;
  const box=doc.createElement('section');
  box.id='training80';
  box.innerHTML='<div role="status" aria-live="polite" aria-atomic="true"><small></small><p></p></div><button type="button" id="skipTraining80"></button>';
  box.querySelector('button').onclick=leave;
  $('u4').appendChild(box);
  lesson={box,replay,chosen,grid:U4.grid,step:'move',enemy:null,paid:false};
  chosen=0;mode='select';U4.grid=false;
  doc.body.dataset.training80='move';
  room.start();
  if(!room.active){cleanup();mode='menu';return false}
  // The optional NPC conversations and three sparring partners belong to free practice.
  buildings=buildings.filter(b=>b.kind!=='ghostGuest');
  enemies=[];
  lesson.mark=point(player,116);
  const step=!replay&&steps.includes(LD.training80)?LD.training80:'move';
  if(step!=='move')Object.assign(player,lesson.mark);
  next(step);
  return true;
 }
 function cleanup(){
  chosen=lesson.chosen;U4.grid=lesson.grid;
  lesson.box.remove();lesson=null;
  delete doc.body.dataset.training80;
  clearKeys();
 }
 function leave(){
  if(!lesson)return;
  if(lesson.step!=='reward')save('skipped');
  cleanup();
  // menu() closes the non-contract room and restores the previous team.
  menu();life.open(true);
  const goal=$('life72').querySelector('.step801')||$('life72').querySelector('.transmission72');
  if(goal){
   goal.classList.add('nextTraining80');
   goal.focus({preventScroll:true});
  }
 }
 function key(e){
  const k=e.key.toLowerCase(),step=lesson.step;
  if(step==='move'&&/^(w|a|s|d|arrow(up|down|left|right)|shift)$/.test(k)
   ||step==='attack'&&k==='j'||step==='skill'&&(k==='u'||k==='r')||k==='m')return false;
  e.preventDefault();e.stopImmediatePropagation();
  if(!e.repeat){
   const button=lesson.box.querySelector('button');
   if(k==='tab')button.focus({preventScroll:true});
   else if(k==='escape'||k==='x'||(k==='enter'||k===' ')&&(step==='reward'||button===doc.activeElement))leave();
  }
  return true;
 }
 const previous=$('start').onclick;
 $('start').onclick=function(){
  if(!pending()||!enter())return previous.apply(this,arguments);
 };
 G.Q80Training=Object.freeze({get active(){return !!lesson},get step(){return lesson?.step},pending,replay:()=>enter(true),key});
 G.addEventListener('resize',instruction);
 // No contracts, dialogue or practice controls may advance the sequence.
 // On arrival, release steering so a held thumb cannot run past the target.
 const tap=u4Tap,stop=pause;
 u4Tap=function(x,y){
  if(!lesson)return tap.apply(this,arguments);
  if(lesson.step!=='move')return;
  const p=u4S2W(x,y);
  if(!p)return;
  const target=dist(p,lesson.mark)<60?lesson.mark:p;
  if(u4Go(target))u4Ping(...u4W2S(target.x,target.y));
 };
 pause=function(){
  if(!lesson)return stop.apply(this,arguments);
  clearKeys(); // A blur should release inputs without opening the free-practice menu.
 };
 const perform=fx.skill;
 fx.skill=function(i){
  if(lesson&&(lesson.step!=='skill'||i!==0))return false;
  return perform.apply(this,arguments);
 };
 const simulate=update;
 update=function(dt){
  if(!lesson||mode!=='play')return simulate.apply(this,arguments);
  const {step,mark,enemy}=lesson;
  const before=enemy?.hp,rush=G.Q444Next.state.rush;
  const result=simulate.apply(this,arguments);
  if(!lesson||mode!=='play')return result;
  if(step==='move'&&!lesson.steer){
   const dx=mark.x-player.x,dy=mark.y-player.y;
   if(Math.abs(IX*dy-IY*dx)>radius||IX*dx+IY*dy<0){
    lesson.steer=true;instruction();
   }
  }
  if(step==='move'&&dist(player,mark)<=radius){
   player.vx=player.vy=0;
   ring(mark.x,mark.y,'#8fffe2',radius,.26);
   next('attack');
  }else if(enemy?.hp<before){
   // Only the requested ability is available. Wait for its physical impact,
   // not the input event, animation, cooldown start or a failed cast.
   if(step==='attack'&&!rush)next('skill');
   else if(step==='skill'&&rush?.target===enemy)next('reward');
  }
  return result;
 };
 const scene=draw;
 draw=function(t){
  const result=scene.apply(this,arguments);
  if(lesson?.step!=='move'||mode!=='play')return result;
  const target=lesson.mark,[x,y]=pr(target.x,target.y),[a,b]=pr(player.x,player.y);
  const wave=G.Q4J?.state.reduce?0:Math.sin(t*4);
  ctx.save();
  ctx.lineJoin='round';ctx.lineCap='round';
  function line(){
   ctx.lineWidth=8;ctx.strokeStyle='#052828';ctx.stroke();
   ctx.lineWidth=3.5;ctx.strokeStyle='#89ffde';ctx.stroke();
  }
  ctx.beginPath();ctx.ellipse(x,y,radius*IZOOM,radius*ID*IZOOM,0,0,Math.PI*2);
  ctx.fillStyle='#55ffe240';ctx.fill();line();
  // Keep the way back visible even after walking in the opposite direction.
  const off=x<35||x>VW-35||y<132||y>VH-60;
  const angle=Math.atan2(y-b,x-a);
  if(off){ctx.translate(a+70*Math.cos(angle),b+70*Math.sin(angle));ctx.rotate(angle-Math.PI/2)}
  else ctx.translate(x,y-34+wave*4);
  ctx.beginPath();ctx.moveTo(-13,-9);ctx.lineTo(0,2);ctx.lineTo(13,-9);line();
  ctx.restore();
  return result;
 };
})();
