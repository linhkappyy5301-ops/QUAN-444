// Quận 444 · See the recovery of each command without looking away from its key.
// The original u4 buttons still own taps, key bindings, holds, buffers and cancels.
(()=>{
 'use strict';
 const G=globalThis,by=id=>document.getElementById(id),hud=by('u4');
 if(!hud?.ownerDocument||G.Q98Grip)return;
 const attack=by('u4attack'),dash=by('u4dash'),jump=by('u4jump');
 const buttons=[attack,dash,jump];
 for(const [i,b] of buttons.entries()){
  b.title=['Giữ J để đánh','K · Lướt','Space · Nhảy hai lần'][i];
  const key=document.createElement('kbd');
  key.className='key98';key.setAttribute('aria-hidden','true');
  key.textContent=['J','K','Space'][i];b.append(key);
 }
 function gauge(el,name){
  const n=document.createElement('i');
  n.className=name;n.setAttribute('aria-hidden','true');el.append(n);
  return n;
 }
 const meter=gauge(dash,'dial98');
 gauge(jump,'leaps98');
 const strike=gauge(attack,'strike98');
 gauge(dash,'alert98').textContent='!';
 const skills=[by('q4skill0'),by('q4skill1')];
 const bind={j:attack,k:dash,' ':jump,u:skills[0],r:skills[0],i:skills[1],v:skills[1]};
 const held=new Set();
 const key=e=>{
  const k=e.key?.toLowerCase(),b=bind[k];
  if(!b?.classList||e.repeat)return;
  if(e.type==='keydown'){
   if(mode!=='play'||e.altKey||e.metaKey||e.ctrlKey||e.target?.closest?.('input,textarea,select,[contenteditable],dialog')||G.Q444StreetHub?.active)return;
   held.add(k);
  }else held.delete(k);
  b.classList.toggle('keyed98',Array.from(held).some(n=>bind[n]===b));
 };
 document.addEventListener('keydown',key,true);
 document.addEventListener('keyup',key,true);
 u4ReleaseInputs.push(()=>{
  for(const k of held)bind[k].classList.remove('keyed98');
  held.clear();
 });
 // Read only the shapes the renderer actually drew, including the gap in a
 // shockwave and the wall-clipped end of a tracer. No extra enemy queries.
 let threat=null,until=0;
 function alert(shape){
  if(!player||mode!=='play')return;
  const ready=shape.k>=.48&&!player.inv&&!player.dash;
  if(shape.k>=.48){threat=player;until=gameTime+.105}
  G.Q1393Danger?.inside(shape,ready);
 }
 G.Q98Grip=Object.freeze({
  disc(x,y,r,inner,k){
   if(!player)return;
   const d=(player.x-x)**2+(player.y-y)**2;
   if(d>=inner*inner&&d<=r*r)alert({shape:'disc',x,y,r,inner,k});
  },
  ray(x,y,vx,vy,limit,k){
   if(!player)return;
   const dx=player.x-x,dy=player.y-y,l=vx*vx+vy*vy;
   const dot=dx*vx+dy*vy;
   if(dot>0&&dot<=limit*l&&(vx*dy-vy*dx)**2<18*18*l){
    alert({shape:'ray',x,y,x2:x+vx*limit,y2:y+vy*limit,halfWidth:18,k});
   }
  },
  polygon(f,k,pts){alert({shape:f.shape,x:f.x,y:f.y,k,pts})}
 });
 const anims=new WeakMap(),reduce=matchMedia('(prefers-reduced-motion: reduce)');
 function pulse(el,frames,duration){
  if(!el?.animate||reduce.matches||document.body.classList.contains('ui57-still'))return;
  anims.get(el)?.cancel();
  anims.set(el,el.animate(frames,{duration,easing:'ease-out'}));
 }
 let hp,owner,lastAttack=0,lastDash='',lastJumps=-1;
 const states=[],paint=updateHUD;
 updateHUD=function(){
  const result=paint.apply(this,arguments);
  if(mode!=='play'||!player||!party[active])return result;
  const c=party[active],first=owner!==player||hp!==c,ratio=c.hp/c.maxhp;
  hp=c;owner=player;
  const bar=by(U4.touch?'u4hp':'hp');
  if(bar){
   const box=bar.parentElement,loss=bar.loss98;
   if(!first&&loss>ratio){
    if(box.classList.contains('hit98')){
     const trail=box.getAnimations?.({subtree:true}).find(a=>a.animationName==='trail98');
     if(trail){trail.currentTime=0;trail.play()}
    }
    box.style.setProperty('--loss98',loss*100+'%');
    box.style.setProperty('--hp98',ratio*100+'%');
    box.classList.add('hit98');
   }else if(first||loss<ratio)box.classList.remove('hit98');
   bar.loss98=ratio;
   box.classList.toggle('critical98',ratio<=.25);
  }
  const cooling=dashCD>0,drained=c.energy<18;
  const state=cooling?'wait':drained?'low':'ready';
  if(first||state!==lastDash){
   dash.dataset.recovery=state;
   dash.setAttribute('aria-description',cooling?'Đang hồi':drained?'Cần 18 năng lượng':'Sẵn sàng');
   if(!first&&state==='ready')pulse(dash.querySelector('span'),[{filter:'brightness(2)'},{filter:'brightness(1)'}],280);
   lastDash=state;
  }
  if(cooling||meter.textContent){
   const fraction=clamp(1-dashCD/(ldHas('haste')?.576:.8),0,1);
   dash.style.setProperty('--fill98',Math.round(fraction*100)+'%');
   meter.textContent=cooling?'0,'+Math.ceil(dashCD*10):'';
  }
  dash.classList.toggle('alarm98',threat===player&&gameTime<=until&&!player.inv&&!player.dash);
  if(lastJumps!==player.jumps){
   lastJumps=player.jumps;jump.dataset.used=lastJumps;
   jump.setAttribute('aria-description',['Còn hai lần nhảy','Còn một lần nhảy','Chờ tiếp đất'][lastJumps]);
  }
  if(!first&&atkCD>lastAttack+.04)pulse(strike,[{opacity:.9},{opacity:0}],145);
  lastAttack=atkCD;
  for(let i=0;i<skills.length;i++){
   const b=skills[i],verb=b?.dataset.verb;
   if(!first&&verb==='ready'&&['low','cool'].includes(states[i]))
    pulse(b.querySelector('.v59-icon'),[{filter:'brightness(2.2)'},{filter:'brightness(1)'}],320);
   states[i]=verb;
  }
  return result;
 };
})();
