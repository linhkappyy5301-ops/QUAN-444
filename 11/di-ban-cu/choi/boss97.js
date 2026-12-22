// XƯỞNG MÁU • A focus pull on each actual guardian. World time, AI, cooldowns
// and objective timers all stay on the other side of the fixed-step gate.
(()=>{
 'use strict';
 const G=globalThis,D=G.document,viewport=D?.getElementById?.('viewport');
 if(!viewport||!D.defaultView||typeof Q4==='undefined'||typeof draw!=='function')return;
 const reduced=G.matchMedia?.('(prefers-reduced-motion: reduce)');
 const seen=new WeakSet(),TAU=Math.PI*2;
 const enter=340,exit=360,total=2050;
 const names=[
  'Kẻ chép mã gen của cả quận','Cái bóng chỉ biết hỏi','Con rắn không theo nhịp nào',
  'Đầu lân hàn từ mái tôn','Mảnh trời rơi xuống vẫn cháy','Tín hiệu cầu cứu không ai nhận',
  'Cánh tôn ghép từ quạt máy','Tháp loa phường ngày tận thế','Không nói. Chỉ đến.'
 ];
 const night=['Kẻ rình giữa hai nhịp tích tắc','Bàn tay kéo cả trời xuống','Mỗi nhịp thở tính thêm lãi'];
 const sheet=D.createElement('div');
 sheet.id='bossIntro97';sheet.hidden=true;sheet.setAttribute('role','status');
 sheet.setAttribute('aria-atomic','true');
 sheet.innerHTML='<div class="plate97"><small class="class97"></small><strong class="name97"></strong><span class="tag97"></span></div>'+
   '<button type="button" class="skip97" aria-label="Bỏ qua giới thiệu trùm">BỎ QUA</button>';
 viewport.appendChild(sheet);
 const [category,title,subtitle]=sheet.firstElementChild.children;
 const skip=sheet.querySelector('button');
 let shot=null;
 const unit=k=>Math.min(1,Math.max(k,0));
 const ease=k=>k*k*(3-2*k);
 const lerp=(a,b,k)=>a+(b-a)*k;
 function record(actor){
  if(actor.intro99)return actor.intro99;
  const song=G.Q4B?.SONGS?.[actor.song],chapter=actor.dem,story=ldContract?.a5==='fin';
  const map=G.Q4DEM_MAPS?.[chapter];
  return {
   serial:map?10+chapter:song?actor.song+1:0,
   name:map?.boss.toLocaleUpperCase('vi')||song?.boss||(story?'NGƯỜI GIỮ TÊN':'MỒM CỐNG'),
   tag:map?night[chapter]:song?names[actor.song]:story?'Mồm Cống · Kho lưu trữ B3':'Kẻ nuốt tiếng người dưới cống',
   ink:song?.col||['#ffb94c','#76eaff','#ff9462'][chapter]||'#bbfa63',
   glow:song?.col2||'#ff6940',
   h:song?Math.min(166,song.hgt):G.Q59Size?.height(map?actor:{type:'boss'})||149
  };
 }
 function start(actor,ms){
  const a=record(actor),quiet=!!(reduced?.matches||G.Q4J?.state?.reduce||D.body.classList.contains('ui57-still'));
  shot={actor,...a,room:Q4.spec,contract:ldContract,owner:player,last:ms,time:0,quiet};
  seen.add(actor);
  sheet.dataset.identifier=String(a.serial).padStart(3,'0');
  sheet.dataset.rank=ldContract.rank||'S';
  sheet.dataset.titleSize=a.name.length<=10?'short':a.name.length<=16?'long':'epic';
  sheet.dataset.still=String(quiet);
  sheet.style.setProperty('--boss-ink',a.ink);
  sheet.style.setProperty('--boss-glow',a.glow);
  category.textContent=(Q4.spec.i===Q4.spec.n-1?'TRÙM CUỐI':'TRÙM KHU VỰC')+' · HẠNG '+sheet.dataset.rank;
  title.textContent=a.name;subtitle.textContent=a.tag;
  clearKeys();
  viewport.classList.add('bossZoom97');sheet.hidden=false;
  // Nhiễu Sóng plays its entrance sound as the model appears in the wave.
  if(actor.dem==null)G.Q59Sound?.play('boss',active,{stage:Q4.idx});
 }
 function stop(){
  if(!shot)return;
  shot=null;sheet.hidden=true;viewport.classList.remove('bossZoom97');
  clearKeys();
 }
 Q4.onEnter.push(stop);
 D.addEventListener('visibilitychange',()=>{if(shot)shot.last=null});
 G.addEventListener('pagehide',stop);
 function key(e){
  if(!shot||e.ctrlKey||e.metaKey||e.altKey)return false;
  e.preventDefault();e.stopImmediatePropagation();
  if(!e.repeat&&['Escape','Enter',' '].includes(e.key))stop();
  return true;
 }
 function intercept(e){
  if(!shot||skip.contains(e.target))return;
  e.preventDefault();e.stopImmediatePropagation();
 }
 for(const name of ['pointerdown','touchstart','click'])G.addEventListener(name,intercept,{capture:true,passive:false});
 skip.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();stop()});
 // Light and particles share the creature's world coordinate. No calls into
 // the encounter RNG. Draw the same sprite and pose used during combat.
 function silhouette(s,t,k){
  const b=s.actor,[x,foot]=pr(b.x,b.y,b.z||0),h=s.h,y=foot-h*.51;
  ctx.save();
  try{
   const shade=ctx.createRadialGradient(x,y,h*.16,x,y,h*2.3);
   shade.addColorStop(0,'#05080615');shade.addColorStop(.46,'#02100e95');shade.addColorStop(1,'#020707d9');
   ctx.globalAlpha=k;ctx.fillStyle=shade;ctx.fillRect(0,0,VW,VH);
   const phase=s.quiet?0:s.time*.001;
   ctx.globalCompositeOperation='lighter';
   const halo=ctx.createRadialGradient(x,y,0,x,y,h*.89);
   halo.addColorStop(0,s.ink+'99');halo.addColorStop(.52,s.ink+'42');halo.addColorStop(1,s.ink+'00');
   ctx.fillStyle=halo;ctx.fillRect(x-h,y-h,h*2,h*2);
   ctx.save();ctx.translate(x,pr(b.x,b.y)[1]);ctx.scale(1,.27);
   for(const [size,color] of [[.52,s.glow],[.59,s.ink]]){
    ctx.lineWidth=1;ctx.strokeStyle=color;
    const turn=phase*(size>.55 ? .64 : -.42);
    for(let i=0;i<8;i++){
     const a=turn+TAU*i/8;
     ctx.beginPath();ctx.arc(0,0,h*size,a,a+.62);ctx.stroke();
    }
   }
   ctx.restore();
   for(let i=0;i<39;i++){
    const f=(i*.4822+phase*(.16+i%5*.05))%1;
    const u=x+h*((i*.61803%1)-.5)*1.67+Math.sin(phase*2+i)*3,v=foot+h*(.04-1.07*f);
    ctx.globalAlpha=k*Math.sin(f*Math.PI)*.86;ctx.fillStyle=i%3?s.ink:s.glow;
    ctx.fillRect(u,v,1+i%2,1+(i%4)*.73);
   }
   ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
   if(b.dem!=null)mob25(b,t);else drawBoss25(b,t);
  }finally{ctx.restore()}
 }
 function render(s,ms){
  const age=s.time,span=s.quiet?1300:total;
  const k=s.quiet?1:ease(unit(Math.min(age/enter,(total-age)/exit)));
  const stage=s.quiet?'hold':age<enter?'in':age<total-exit?'hold':'out';
  if(stage!==sheet.dataset.stage)sheet.dataset.stage=stage;
  sheet.style.setProperty('--age97',(age/span).toFixed(4));
  sheet.style.setProperty('--zoom97',k.toFixed(4));
  const b=s.actor,cx=ixCam,cy=iyCam,t=(s.quiet?ms-age:ms)/1000;
  // Move the actual camera for culling and foreground parallax. The scale
  // is composed on top of the current device-pixel transform, never on DOM.
  const angle=s.quiet?0:unit((age-enter)/(total-enter-exit));
  const width=b.song==null&&b.dem==null ? .62 : .74;
  const end=clamp(Math.min(VH*.51,VW*width)/s.h,1.2,3.25);
  const scale=lerp(1,end*(.97+.036*angle),k);
  ctx.save();
  try{
   ixCam=lerp(cx,b.x,k);iyCam=lerp(cy,b.y,k);
   const anchor=pr(ixCam,iyCam,b.z||0)[1]-s.h*.51;
   const offset=clamp(lerp(anchor,VH*.34,k)-anchor*scale,VH*(1-scale),0);
   ctx.translate(VW*(1-scale)*.5,offset);ctx.scale(scale,scale);
   draw(t);
   silhouette(s,t,k);
  }finally{ixCam=cx;iyCam=cy;ctx.restore()}
 }
 function frame(ms){
  const running=mode==='play'&&ldAccepted&&!ldRewarded&&player&&ldContract&&Q4.spec&&!Q4.spec.practice&&
   party[active]?.hp>0&&!G.Q444StreetHub?.active;
  if(shot&&(!running||shot.room!==Q4.spec||shot.contract!==ldContract||shot.owner!==player||
     shot.actor.dead||!(shot.actor.dem!=null?enemies.includes(shot.actor):boss===shot.actor)))stop();
  if(!running||D.hidden||lost72)return false;
  if(!shot){
   // Tape guardians first rise through a portal. The enemy record exists
   // during the portal telegraph, but the renderer has no body yet.
   const actor=boss||(Q4.spec.dem&&enemies.find(e=>e.dem!=null&&!e.dead&&!e.lwSpawn));
   if(!actor||actor.dead||seen.has(actor)||U4.expanded||D.querySelector('dialog[open]'))return false;
   start(actor,ms);
  }
  const s=shot;
  s.time+=Math.max(0,ms-(s.last??ms));s.last=ms;
  if(s.time>=(s.quiet?1300:total)){stop();return false}
  // Keep the same 60 Hz paint budget as combat. A still card needs only
  // occasional refreshes for newly decoded artwork or an orientation change.
  const paint=Math.floor(s.time*(s.quiet?12:60)/1000);
  if(paint===s.painted&&s.vw===VW&&s.vh===VH)return true;
  s.painted=paint;s.vw=VW;s.vh=VH;
  try{render(s,ms)}catch(error){stop();throw error}
  return true;
 }
 G.Q97Boss=Object.freeze({frame,key,shown:b=>seen.has(b),get actor(){return shot?.actor||null}});
})();
