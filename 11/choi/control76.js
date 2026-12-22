// Forgive a nearly on-time tap without adding charges or extending a move.
// Gameplay time follows hit stops. Nothing depends on a frame rate or timer.
(()=>{
 'use strict';
 const G=globalThis;
 const firstDash=dash,firstJump=jump,step=update;
 const grace=.110;
 let dodge=null,leap=null;
 function clear(){dodge=leap=null}
 function release(){
  clear();
  // The primary-attack windup has its own tap buffer. A held button must
  // not restart a swing when the player comes back from another screen.
  if(document.hidden||mode!=='play')G.Q444LivingWorld?.cancelAttack?.();
 }
 u4ReleaseInputs.push(release);
 Q4.onEnter.push(clear);
 G.Q76Control=Object.freeze({
  cancelPointer(id){
   if(dodge?.id===id)dodge=null;
   if(leap?.id===id)leap=null;
  }
 });
 const playing=()=>mode==='play'&&player&&!document.hidden&&!G.Q444StreetHub?.active;
 const tap=id=>({id,p:player,hero:active,until:gameTime+grace});
 const valid=(request,time)=>request.p===player&&request.hero===active&&time<=request.until+1e-6;
 // Project current steering exactly as district25 does. This also covers
 // a keyboard reversal issued on the same frame as K, before movement.
 function direction(){
  const x=U4.stick.x+(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0);
  const y=U4.stick.y+(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);
  const dx=IX*x-IY*y,dy=IY*x+IX*y,length=Math.hypot(dx,dy);
  return length>.08?{dx:dx/length,dy:dy/length,face:Math.abs(x)>.08?Math.sign(x):player.face}:null;
 }
 function evade(fallback){
  if(party[active].energy<18)return;
  const aim=direction()||fallback;
  if(aim&&!player.dash)Object.assign(player,aim);
  return firstDash();
 }
 dash=function(id){
  if(!playing())return;
  dodge=null;
  if(dashCD<=0)return evade();
  if(dashCD<=grace&&party[active].energy>=18){
   dodge=tap(id);
   // Keep a quick thumb flick if released before recovery. A newer
   // steering direction always wins when the dash actually starts.
   dodge.aim=direction();
  }
 };
 jump=function(id){
  if(!playing())return;
  leap=null;
  if(player.jumps<2)return firstJump();
  if(!player.ground&&player.vz<0)leap=tap(id);
 };
 update=function(dt){
  const start=gameTime;
  const result=step.apply(this,arguments);
  if(!dodge&&!leap)return result;
  if(!playing()||gameTime<start){clear();return result}
  // At most one physics step of quantisation. A grounded jump consumes the
  // freshly reset first charge, never an extra midair jump.
  if(dodge){
   if(!valid(dodge,start))dodge=null;
   else if(dashCD<=0){
    const aim=dodge.aim;dodge=null;evade(aim);
   }
  }
  if(leap){
   if(!valid(leap,start))leap=null;
   else if(player.ground&&player.jumps===0){leap=null;firstJump()}
  }
  return result;
 };
})();
