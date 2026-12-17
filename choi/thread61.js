// Tần số 04:44 • one optional street encounter per contract.
// No dialogue mode or time scaling. The engine keeps its ordinary update loop.
(()=>{
 'use strict';
 const G=globalThis, story=G.Q4S, book=G.BEATS61, hud=G.Signal61;
 if(!story||!book||!hud)return;
 let run=null, shown='';
 const valid=()=>run&&run.contract===ldContract&&ldAccepted&&!G.Q59Tap?.active&&!ldRewarded;
 const live=()=>valid()&&mode==='play'&&!U4.expanded&&!document.hidden;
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
  const s=story.state,last=s.trail.at(-1),id=chapter(c);
  // Each encounter type has a route through the same central clues.
  // Avoid the previous witness type and the last variant used in this chapter.
  const recent=s.trail.slice().reverse().find(a=>a[0]===id);
  const pool=[0,1,2].filter(i=>i!==last?.[1]&&i!==recent?.[1]);
  const v=pool[Math.floor(Math.random()*pool.length)],beat=witness(id,v);
  run={contract:c,id,v,beat,age:0,startX:player.x,startY:player.y,room:Q4.idx,
    prev:trace(last),phase:'waiting',point:null,reply:'',left:0,reveal:0,picked:null};
 }
 const deploy=ldDeploy;
 ldDeploy=function(){
  const started=ldAccepted,result=deploy.apply(this,arguments);
  if(!started&&ldAccepted)start(ldContract);
  return result;
 };
 function hide(){if(shown){hud.hide();shown=''}}
 function paint(){
  if(!live()||run.phase==='done'||run.phase==='waiting'){hide();return}
  const r=run;
  if(shown===r.phase)return;
  shown=r.phase;
  if(shown==='ask')hud.show(r.beat,i=>{if(r===run)pick(i)});
  else if(shown==='fold')hud.fold(r.beat,unfold);
  else hud.echo(shown==='echo'?r.prev.echo:r.reply);
 }
 function unfold(){
  if(!live()||run.phase!=='fold')return;
  run.phase='ask';run.left=11;paint();
 }
 function fieldPoint(){
  let best,score=-Infinity;
  for(let j=0;j<16;j++){
   const a=j*Math.PI/8,dx=110*Math.cos(a),dy=92*Math.sin(a);
   const p={x:player.x+dx*IX-dy*IY,y:player.y+dx*IY+dy*IX};
   if(!clearAt(p.x,p.y,10)||!visible(player,p))continue;
   const [x,y]=pr(p.x,p.y);
   const s=Math.abs(dx)-Math.abs(dy-15)*.4-(x<35||x>VW-35||y<110||y>VH-38?180:0)
    -(enemies.some(e=>!e.dead&&dist(p,e)<50)?125:0);
   if(s>score){score=s;best=p}
  }
  return best||freeNear(player.x+62,player.y+32);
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
  if(!live()||run.phase!=='ask'||(i!==0&&i!==1))return false;
  const r=run,a=r.beat.actions[i];
  r.picked=i;r.phase='answer';r.reply=a.reply;r.left=2.8;
  if(r.id<8&&(r.id!==7||r.contract.a5!=='fin'))story.resolveField(r.id,i);
  if(r.id===7&&r.contract.a5!=='fin')r.reply=ending();
  story.remember(r.id,r.v,i);reward(a.effect);
  ring(player.x,player.y,['#7ef2d7','#ffb254','#f6a8db'][r.v],60,.44);
  if(r.id===8&&r.v===1&&i===1)G.Q59Sound?.play('bell',active,r.point||{});
  else sound(520,.09,'sine',.025);
  paint();return true;
 }
 function ending(){return story.isGood()?'04:45 · Cả xóm đồng thanh “Có!”':'04:44 · Trên bản đồ, cả quận trắng xóa.'}
 // Give the player the first blow. At a quiet moment place the witness by
 // the route actually travelled, rather than pinning it to a specific map.
 function tick(dt){
  if(!live()){hide();return}
  const r=run;r.age+=dt;r.reveal=Math.max(0,r.reveal-dt);
  if(r.room!==Q4.idx){r.room=Q4.idx;r.point=null}
  if(r.phase==='answer'&&(r.left-=dt)<=0)r.phase='done';
  if(r.phase==='echo'&&(r.left-=dt)<=0)r.phase='waiting';
  if(r.phase==='waiting'){
   if(r.prev&&!r.ack&&r.age>=1.4){
    r.ack=true;r.phase='echo';r.left=2.4;reward(r.prev.effect,true);
   }else if((r.age>=4.3&&(kills||found||Math.hypot(player.x-r.startX,player.y-r.startY)>120)
     && !enemies.some(e=>!e.dead&&dist(e,player)<108))||r.age>=8||Q4.clear&&r.age>=2.5){
    r.phase='ask';r.left=12;ldStopVoice();
   }
  }
  if(r.phase==='ask'&&(r.left-=dt)<=0&&!hud.focused)r.phase='fold';
  if(r.phase==='ask'&&!r.point)r.point=fieldPoint();
  paint();
 }
 const update0=update;
 update=function(dt){update0.apply(this,arguments);if(run)tick(dt)};
 const render=draw;
 draw=function(t){
  render.apply(this,arguments);
  if(!run)return;
  if(!live()){hide();return}
  paint();
  if(run.point&&(run.phase==='ask'||run.phase==='answer')){
   const [x,y]=pr(run.point.x,run.point.y);
   if(x>10&&x<VW-10&&y>55&&y<VH&&dist(player,run.point)>40){
    ctx.save();hud.mark(run.beat.kind,x,y,t,run.id%3);ctx.restore()
   }
  }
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
  if(!live()||!['ask','fold'].includes(shown)||e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return;
  const k=e.key.toLowerCase();
  if((k==='z'||k==='c')&&shown==='fold'){unfold();e.preventDefault();e.stopImmediatePropagation?.();return}
  if((k==='z'||k==='c')&&pick(k==='z'?0:1)){e.preventDefault();e.stopImmediatePropagation?.()}
 },true);
 G.Q61={get state(){return run},pick,get showing(){return !!shown}};
})();
