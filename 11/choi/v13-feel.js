// QUẬN 444 — Bóng đòi nợ. The shadow moves on the same clock as its owner.
(()=>{
 'use strict';
 const G=globalThis, N=G.Q444Next, F=G.Q59FX, J=G.Q4J?.state;
 if(!G.V10Private||G.Q13Feel||!N||!F||!J)return;

 // Only the existing intent may fire. A cast remembered in the last part
 // of recovery has the same price, slot and restrictions as a fresh tap.
 const live=()=>mode==='play'&&player&&party[active]?.hp>0&&!document.hidden&&
  !G.Q444StreetHub?.active&&!G.Q59Tap?.active&&!G.Q80Training?.active&&!G.Q76Beat?.training;
 const playable=()=>mode==='play'&&player&&party[active]?.hp>0&&!document.hidden&&
  !G.Q444StreetHub?.active&&!G.Q80Training?.active&&!G.Q76Beat?.training&&
  !G.Q25Hero?.active&&!U4.expanded&&!document.querySelector('dialog[open]');
 const arena=()=>!!(G.QArena999?.active||ldContract?.arena999);
 const grace=.100001;
 let next=null,contactId=null;
 const key=i=>i<0?'j':i?'i':'u';
 function drop(){
  if(next)G.Q140Lenh?.release(key(next.index));
  next=null;
 }
 function clear(){drop();contactId=null}
 function mark(index,id,s){
  drop();
  next={index,id,actor:player,hero:active,room:Q4.R,member:party[active],contract:ldContract,
    beast:over>0,deadline:gameTime+grace,wall:performance.now(),spec:s};
  G.Q140Lenh?.signal(key(index),'queued');
  return true;
 }
 const canLatch=left=>!!(left>0&&left<=grace&&playable()&&(!G.Q59Tap?.active||!arena()));
 const affordable=(i,s)=>!s.locked&&s.cd>0&&party[active].energy>=s.cost&&
    party[active].hp>(G.Q64Risks?.price(i)||0);
 function latch(index,id){
  drop();
  // Epic owns its shared recovery lock, including native casts out of a dodge.
  if(G.QEpicFight?.native(index))return false;
  const cd=N.state.cool[index];
  // Only Dacol's base U and the rhythm pair forbid casting out of a dodge.
  // Do not delay any move whose original rules permit it now.
  const blocked=player?.dash>0&&!arena()&&(active===6||active===7||
     (active===5&&index===0&&!G.Q82Combat?.sample(active,index)&&
      !N.skillSpec(index)?.style18));
  if(!canLatch(Math.max(cd,blocked?player.dash:0)))return false;
  const s=N.skillSpec(index);
  if(!affordable(index,s))return false;
  return mark(index,id,{name:s.name,sample:s.sample,style:s.style18,cost:s.cost});
 }
 function lateJab(held){
  // Heroes with a timed chair or beat have their own J resolver. Replay a
  // deliberate tap through it exactly once, never synthesize a held accent.
  if(held)return !!next&&next.index<0;
  drop();
  if(arena()||!canLatch(Math.max(atkCD,player.dash))||party[active].energy<5)return false;
  return mark(-1,contactId);
 }
 u4ReleaseInputs.push(clear);
 Q4.onEnter.push(clear);
 G.addEventListener('blur',clear);
 document.addEventListener('visibilitychange',clear);
 G.addEventListener('keydown',e=>{
  if(next&&!e.repeat&&['escape',' ','1','2','j','k','l','q','b','t','e','x','c','h','f','u','i','r','v'].includes(e.key?.toLowerCase()))drop();
 },true);
 G.addEventListener('pointerdown',e=>{
  if(next&&e.target?.closest?.('button'))drop();
 },true);
 const attackButton=document.getElementById('u4attack');
 attackButton?.addEventListener('pointerdown',e=>{if(e.button===0)contactId=e.pointerId},true);
 G.addEventListener('pointercancel',e=>{
  if(next?.id===e.pointerId)drop();
  if(contactId===e.pointerId)contactId=null;
 },true);
 document.addEventListener('pointerup',e=>{if(contactId===e.pointerId)contactId=null},true);
 const swing=attack;
 attack=function(held=false){
  // Retain the normal contact windup and held-attack loop for the first six.
  if(!held&&player&&canLatch(player.dash)&&atkCD<=player.dash&&party[active].energy>=5&&!N.state.rush){
   mark(-1,contactId);return;
  }
  if(!held||next?.index===-1&&!player?.dash)drop();
  return swing.apply(this,arguments);
 };
 const advance=update;
 update=function(dt){
  const now=gameTime,result=advance.apply(this,arguments);
  if(!next)return result;
  const {actor,index,hero,room,beast,deadline,wall,spec,member,contract}=next;
  if(!playable()||actor!==player||hero!==active||member!==party[active]||contract!==ldContract||
     Q4.R!==room||beast!==(over>0)||gameTime<now||now>deadline||
     performance.now()-wall>155||N.state.rush||G.Q72Duo?.rushing){drop();return result}
  if(index<0){
   if(party[active].energy<5){drop();return result}
   if(!player.dash&&atkCD<=0){
    drop();
    if(!G.Q444LivingWorld?.state?.pending)attack();
   }
  }else{
   const s=N.skillSpec(index);
   if(!affordable(index,s)||spec.name!==s.name||spec.style!==s.style18||spec.sample!==s.sample||
       spec.cost!==s.cost||N.state.cool[index]>grace||player.dash>grace){drop();return result}
   if(!player.dash&&N.state.cool[index]<=0){
    drop();
    const accepted=N.useSkill(index);
    G.Q140Lenh?.verdict(index,accepted);
   }
  }
  return result;
 };

 // Seven rig poses cached as low-resolution woodcut cels. The original
 // transparent pixels and visor always come from the approved Quái 04 rig.
 const poses=[.17,.24,.32,.37,.40,.49,.62],frames=[];
 function cel(i){
  if(frames[i])return frames[i];
  const rig=G.V10Duy?.ref;
  if(!rig)return null;
  const cv=document.createElement('canvas');cv.width=192;cv.height=160;
  const g=cv.getContext('2d',{willReadFrequently:true});
  g.save();g.translate(82,148);
  const ready=rig.draw(g,{i:0,evo:true,move:'attack',step:2,height:128,
                         time:i/24,progress:poses[i],face:1});
  g.restore();if(!ready)return null;
  // A coarse three-value print. Use a fixed screen so stipple does not
  // swim, preserve the green glass and the orange scarf along their seams.
  // The directly opened file: preview can disallow canvas readback.
  let pixels;
  if(location.protocol!=='file:'){
   try{pixels=g.getImageData(0,0,192,160)}catch{/* privacy mode, retain the original ink */}
  }
  if(pixels){
   const p=pixels.data;
   const dots=[-12,5,16,-2],black=[10,10,16],cold=[32,31,43],brass=[131,85,51],
         cream=[255,213,144],rust=[187,58,20],fire=[246,135,52],glass=[122,180,36],glint=[235,255,121];
   for(let j=0;j<p.length;j+=4){
    const a=p[j+3];
    if(a<74){p[j+3]=0;continue}
    const r=p[j],g=p[j+1],b=p[j+2],y=(j/768)|0;
    const lum=(r+g*2+b)/4+dots[(j>>2&1)+(y&1)*2];
    const col=g>b*1.6&&g*1.1>r&&g>50 ? (lum>91?glint:glass) :
     r>g*1.51&&r>81 ? (lum>87?fire:rust) :
     lum<48?black:lum<86?cold:lum<128?brass:cream;
    p[j]=col[0];p[j+1]=col[1];p[j+2]=col[2];p[j+3]=255;
   }
   g.putImageData(pixels,0,0);
  }
  // Colour the exposed edge like irregularly registered, twice-printed ink.
  const rim=document.createElement('canvas');rim.width=cv.width;rim.height=cv.height;
  const c=rim.getContext('2d');
  c.drawImage(cv,0,0);
  c.globalCompositeOperation='source-in';
  c.fillStyle='#f7c377';c.fillRect(0,0,192,160);
  c.globalCompositeOperation='source-atop';c.fillStyle='#862b1b';c.fillRect(0,90,192,70);
  g.globalCompositeOperation='source-atop';
  const fade=g.createLinearGradient(0,39,0,130);
  fade.addColorStop(0,'#0f151000');fade.addColorStop(.55,'#110e0b8c');fade.addColorStop(1,'#0a0808');
  g.fillStyle=fade;g.fillRect(0,0,192,160);
  g.globalCompositeOperation='destination-over';
  g.drawImage(rim,1,-1);g.drawImage(rim,-1,-1);
  g.globalCompositeOperation='destination-out';
  for(let j=0;j<25;j++){
   const y=74+3*j;
   g.fillStyle=j<17?'#0006':'#000b';g.fillRect(0,y,192,1);
  }
  const taper=g.createLinearGradient(0,100,0,146);
  taper.addColorStop(0,'#0000');taper.addColorStop(1,'#000');
  g.fillStyle=taper;g.fillRect(0,84,192,76);
  frames[i]=cv;
  return cv;
 }
 const pref=matchMedia('(prefers-reduced-motion: reduce)');
 const still=()=>J.reduce||pref.matches||document.body.classList.contains('ui57-still');
 let imprint=null,heldUntil=0;
 function reset(){clear();imprint=null;heldUntil=0}
 Q4.onEnter.push(reset);
 function contact(hit,target,action){
  if(hit.i!==active||J.clock<heldUntil||!live())return;
  if(G.Q18Book&&[undefined,0,1].some(j=>G.Q18Book.id(active,j)!=='original'))return;
  const rush=N.state.rush?.target===target;
  if(!(rush||J.fin||target.dead||action==='ult'))return;
  heldUntil=J.clock+4.44;
  const shadow=active===0&&!!G.V10Duy?.ready&&(G.Q444Skins?.current||'original')==='original'&&!over;
  imprint={x:player.x,y:player.y,dir:hit.dir,at:J.clock,actor:player,hero:active,
           tx:hit.x,ty:hit.y,tz:hit.z,shade:shadow,pal:hit.pal,quiet:still()};
  // Let the skill name announce the approach, then yield to the cut.
  // Never dismiss a warning, an objective or a failed cast notification.
  if(rush&&shadow&&!imprint.quiet){
   const label=document.getElementById('notice');
   // Hold the information slot through the hit stop. A queued tip plays
   // normally once the 445 ms shadow has faded.
   if(label?.textContent===N.skillSpec(0).name){toastTimer=.64;label.style.opacity='0'}
  }
  G.dispatchEvent(new CustomEvent('q13:hit',{detail:{x:hit.x,y:hit.y,kind:'heavy',
                  power:shadow?1:.65,hero:active}}));
 }
 const cap=n=>Math.max(0,Math.min(1,n));
 function intersects(e,x,y,back){
  if(!e||e.dead)return false;
  const p=pr(e.x,e.y,e.z||0),sx=(p[0]-x)*back,sy=p[1]-y;
  const reach=e===boss?77:34;
  return sx>3-reach&&sx<120+reach&&sy<reach&&sy>-185-reach;
 }
 function paintShadow(m,t,x,y,alpha){
  const frame=cel(Math.min(6,Math.floor(t*19)));
  if(!frame)return;
  ctx.save();
  ctx.translate(Math.round(x),Math.round(y));
  // In a close camera, the shake and target labels consume more headroom.
  const s=clamp(Math.min(VH/402,(y-30)/126),.84,1.28);
  ctx.scale(s*m.dir,s);ctx.globalAlpha*=alpha;
  ctx.imageSmoothingEnabled=false;
  const offset=Math.round(52-19*cap(t/.15)),left=-82-offset;
  // Shadow tapers to the same heel. Leave the foreground clear for the
  // threat marker and the true direction of the struck enemy.
  ctx.fillStyle='#0e0c14d9';ctx.beginPath();
  ctx.moveTo(0,-3);ctx.lineTo(-offset-19,-44);ctx.lineTo(-offset-9,-38);
  ctx.lineTo(-offset-21,-68);ctx.lineTo(-offset+12,-64);
  ctx.lineTo(4,-9);ctx.fill();
  ctx.drawImage(frame,left,-148);
  ctx.restore();
 }
 const person=drawPerson;
 drawPerson=function(i,o,clock,leader){
  const m=imprint;
  if(leader&&m?.onWall&&m.actor===o&&mode==='play'&&!still()){
   const t=J.clock-m.at,life=1-cap((t-.17)/.275);
   if(t>=0&&t<.445)paintShadow(m,t,...pr(m.x,m.y),.93*life*(2-life));
  }
  return person.apply(this,arguments);
 };
 const street=F.floorImpact;
 F.floorImpact=function(){
  const result=street.apply(this,arguments);
  if(!imprint||mode!=='play')return result;
  const m=imprint,t=J.clock-m.at;
  if(m.actor!==player||m.hero!==active||t<0||t>=.445||m.quiet||still()){
   imprint=null;return result;
  }
  const [x,y]=pr(m.x,m.y),[tx,ty]=pr(m.tx,m.ty,m.tz);
  // The boots of Duy and the telegraph stay on top, even in crowded rooms.
  ctx.save();
  try{
   const face=m.dir,life=1-cap((t-.17)/.275),alpha=life*(2-life);
   if(m.shade){
    // Project across a wall unless a threat already occupies that space.
    // In a crowd the original street pass keeps all the warnings on top.
    const back=-m.dir;
    m.onWall=!enemies.some(e=>intersects(e,x,y,back))&&
             !intersects(boss,x,y,back)&&!Q4.spawns?.some(e=>intersects(e,x,y,back));
    if(!m.onWall)paintShadow(m,t,x,y,alpha);
   }
   // The stroke is broken around the actual contact. Project it onto the
   // street rather than tinting the screen. The other heroes inherit their ink.
   ctx.translate(tx,ty);ctx.scale(face,1);
   ctx.rotate(-.21);
   const extent=1-(1-cap(t/.18))**3;
   for(let i=-1;i<=1;i++){
    if(i&&m.shade)continue;
    const a=13*i,b=i===0?1:.6,d=b*(71+36*extent);
    ctx.fillStyle=m.shade?'#1d0b07':'#0d0d13';ctx.globalAlpha=.77*alpha;
    ctx.beginPath();ctx.moveTo(-d,a+6);ctx.lineTo(0,a-4);ctx.lineTo(d,a-7);
    ctx.lineTo(21,a+1);ctx.lineTo(-d*.6,a+7);ctx.fill();
    ctx.fillStyle=m.shade?'#ffda84':m.pal[i+1];
    ctx.beginPath();ctx.moveTo(-d+3,a+5);ctx.lineTo(10,a-3);ctx.lineTo(d-9,a-6);
    ctx.lineTo(14,a);ctx.fill();
   }
  }finally{ctx.restore()}
  return result;
 };
 G.Q13Feel=Object.freeze({canLatch,latch,lateJab,contact,get pending(){return next?key(next.index):''},
  get rushPrint(){return !!(imprint?.shade&&!imprint.quiet&&imprint.actor===player&&imprint.at===J.clock)}
 });
})();
