// Living World playtest — no new canon or persistent save schema.
(()=>{
'use strict';
const G=globalThis, L={npcs:[],scene:null,seen:new Set(),pending:null,penalty:0,room:0};
const actorList=G.Q444_SAIGON_PACK?.actors?.filter(a=>a.role!=='explorer')||[];
const clamp01=n=>Math.max(0,Math.min(1,n));
const practice=()=>!!G.Q59Tap?.active;
const img=new Map();
function art(src){if(!img.has(src)){const i=new Image();i.src=src;img.set(src,i)}return img.get(src)}

function endScene(finish=true){const after=L.scene?.onEnd;L.scene=null;document.body?.classList.remove("lw-cinematic");clearKeys();if(typeof u4Cancel==='function')u4Cancel();if(finish)after?.()}
function startScene(spec,i){
 if(!ldAccepted||ldContract?.quick60||practice()||G.Q4J?.state?.reduce||L.seen.has(spec.theme)||typeof document==='undefined'||!document.visibilityState)return;
 // The normal room fade is advanced by update(), which pauses for the entrance.
 Q4.fade=0;
 const target=spec.boss?{type:'boss'}:Q4.spawns?.[0]||{type:'crawler'};
 const monster=target.sg&&G.Q444_SAIGON_PACK?.monsters?.find(m=>m.id===target.sg);
 if(monster?.motion?.asset)art(monster.motion.asset);
 L.seen.add(spec.theme);L.scene={left:2.8,total:2.8,until:performance.now()+2800,target,monster,i};
 document.body?.classList.add("lw-cinematic");clearKeys();
}
Q4.onEnter.push((s,i)=>{
 cancelAttack();L.npcs=[];if(L.scene)endScene(false);L.room++;if(i===0)L.penalty=0;
 if(!practice()&&!s.boss&&!s.z&&actorList.length){
  const existing=buildings.filter(b=>b.kind==='sgnpc'&&b.sgActor?.role!=='explorer'&&b.record==null);
  for(let j=0;j<existing.length;j++){let b=existing[j];b.lw={actor:b.sgActor,homeX:b.x,homeY:b.y,role:j%3?'walk':'vendor',phase:j*.72,panic:0,contact:0,face:1};L.npcs.push(b)}
  const max=s.sg?Math.max(0,9-existing.length):Math.min(9,Math.max(3,ldLocations.length*2));
  for(let j=0;j<max;j++){
   const l=ldLocations[j%Math.max(1,ldLocations.length)], p=l?freeNear(l.x+((j%2)?42:-34),l.y+24+(j%3)*12):q4Spot(110);
   if(!clearAt(p.x,p.y,12)||dist(p,START)<55||dist(p,EXIT)<60||L.npcs.some(n=>dist(n,p)<30))continue;
   const a=actorList[j%actorList.length],b={x:p.x,y:p.y,w:10,d:5,h:a.renderHeight||58,kind:'lwNPC',solid:false,lw:{actor:a,homeX:p.x,homeY:p.y,role:j%3?'walk':'vendor',phase:j*.89,panic:0,contact:0,face:1}};
   buildings.push(b);L.npcs.push(b);
  }
 }
 startScene(s,i);
});
function tickNPC(dt){
 for(const b of L.npcs){const n=b.lw;n.contact=Math.max(0,n.contact-dt);n.panic=Math.max(0,n.panic-dt);
  const threat=enemies.find(e=>!e.dead&&dist(b,e)<125)|| (boss&&!boss.dead&&dist(b,boss)<175?boss:null);
  if(threat)n.panic=2.8;
  const oldX=b.x,oldY=b.y;
  if(n.panic){const t=threat||player,d=Math.max(1,dist(b,t));moveO(b,(b.x-t.x)/d*92*dt,(b.y-t.y)/d*92*dt,10)}
  else if(n.role==='walk'){const a=areaTime*.37+n.phase,tx=n.homeX+Math.cos(a)*53,ty=n.homeY+Math.sin(a)*26,d=Math.hypot(tx-b.x,ty-b.y);if(d>3)moveO(b,(tx-b.x)/d*37*dt,(ty-b.y)/d*37*dt,10)}
  else{const d=Math.hypot(n.homeX-b.x,n.homeY-b.y);if(d>6)moveO(b,(n.homeX-b.x)/d*38*dt,(n.homeY-b.y)/d*38*dt,10)}
  n.moving=Math.hypot(b.x-oldX,b.y-oldY)>.05;if(n.moving)n.face=(IX*(b.x-oldX)+IY*(b.y-oldY))<0?-1:1;
 }
}
function contact(b,own){const n=b.lw;if(n.contact>0)return;n.contact=1.3;n.panic=4;
 if(own){let cap=Math.max(0,Math.min(15,Math.floor((ldContract?.coins||0)*.15)));let cost=Math.min(3,cap-L.penalty);if(cost>0){L.penalty+=cost;ldEventBonus-=cost}toast('CẨN THẬN DÂN THƯỜNG'+(cost>0?' · −'+cost+' XU':''))}
}
function projectile(q){if(q.z>85)return false;const b=L.npcs.find(n=>dist(n,q)<15);if(!b)return false;contact(b,!q.enemy);q.life=0;return true}
// The pose, contact, hold and return share one clock. Do not restart the pose on collision.
const a0=attack,J=G.Q4J.state;
let buffer=null,swing=null;
function cancelAttack(){
 if(swing&&swing.p===player)player.attack=0;
 L.pending=null;buffer=null;swing=null;
}
function busy(){
 const pose=G.Q59FX?.pose(active);
 return player.dash>0||G.Q444Next.state.rush||pose&&['skill','ult','evolve'].includes(pose.kind);
}
function aim(i){
 const target=targets(player,i===0?(over>0?110:86):500)[0];
 const x=target?target.x-player.x:player.dx,y=target?target.y-player.y:player.dy;
 const d=Math.hypot(x,y);
 return {target,x:d?x/d:player.face*IX,y:d?y/d:player.face*IY};
}
function inSwing(b,v){
 const x=b.x-player.x,y=b.y-player.y,d=Math.hypot(x,y);
 return d<(over>0?98:77)&&((x*v.x+y*v.y)>d*.47||d<6)&&visible(player,b);
}
function attackPose(o){
 if(!swing||o!==swing.p||swing.i!==active||o.attack<=0)return null;
 const s=swing,pre=s===L.pending;
 const f=Math.floor(s.age*24+1e-5);
 const progress=pre?.31*f/s.start:.35+.65*clamp01((f-s.start)/(s.end-s.start));
 return {progress,step:s.step,face:s.face,duration:s.end/24};
}
attack=function(held=false){
 if(mode!=='play'||!player||L.scene||L.pending||busy()||!(party[active]?.energy>=5))return;
 if(atkCD>0){
  // A short deliberate tap just before recovery ends should count once.
  if(!held&&atkCD<=.13)buffer={p:player,i:active,left:.15};
  return;
 }
 const v=aim(active),face=IX*v.x+IY*v.y<0?-1:1;
 const step=active===0&&J.clock-J.duyLast<.96?(J.duyStep+1)%3:0;
 const start=active===0?[3,4,5][step]:3,end=active===0?[13,14,16][step]:14;
 buffer=null;
 swing=L.pending={p:player,i:active,start,end,age:0,step,face};
 player.face=face;player.attack=end/24;
 J.focus=v.target||null;J.focusT=v.target?.42:0;
};
function tickAttack(dt){
 if(buffer){
  buffer.left-=dt;
  if(buffer.p!==player||buffer.i!==active||buffer.left<0||busy())buffer=null;
  else if(atkCD<=0){buffer=null;attack(true)}
 }
 const s=swing;if(!s)return;
 if(s.p!==player||s.i!==active||busy()){cancelAttack();return}
 s.age+=dt;
 if(s!==L.pending){if(s.age>=s.end/24||!player.attack)swing=null;return}
 if(s.age+1e-6<s.start/24)return;
 if(atkCD>0||party[active].energy<5){cancelAttack();return}
 const v=aim(active),b=active===0&&player.z<=55&&L.npcs.find(n=>inSwing(n,v));
 L.pending=null;
 player.q60Step=s.step;
 try{a0()}finally{delete player.q60Step}
 if(atkCD<=0){cancelAttack();return}
 if(b)contact(b,true);
 s.face=player.face;
 // Startup is part of the cooldown. Keep at least a few recovery frames at high haste.
 atkCD=Math.max(.20,atkCD-s.start/24);
 player.attack=Math.max(0,s.end/24-s.age);
}
const u0=update;
update=function(dt){
 if(L.scene&&mode!=='play')endScene(false);if(L.scene){L.scene.left=(L.scene.until-performance.now())/1000;if(L.scene.left<=0)endScene();return}
 if(mode==='play'&&player){
  const delta=J.stop>0?dt*.06:J.slow>0?dt*J.slowK:dt;
  tickAttack(delta);tickNPC(delta);
  for(const b of L.npcs){const near=enemies.find(e=>!e.dead&&dist(b,e)<23&&e.atk>.6);if(near)contact(b,false)}
  for(const e of enemies)if(e.lwSpawn>0){e.lwSpawn=Math.max(0,e.lwSpawn-dt);e.stun=Math.max(e.stun,.12)}
 }
 u0(dt);
};
const e0=q4Enemy;
q4Enemy=function(){const e=e0.apply(this,arguments);if(practice())return e;e.lwSpawn=e.type==='fly'||e.type==='bat'?.72:.92;e.lwTotal=e.lwSpawn;e.stun=Math.max(e.stun,e.lwSpawn+.1);return e};
const m0=mob25;
mob25=function(e,t){
 if(!(e.lwSpawn>0))return m0.apply(this,arguments);
 const k=1-e.lwSpawn/e.lwTotal,q=pr(e.x,e.y,0),f=e.type==='fly'||e.type==='bat';
 ctx.save();ctx.strokeStyle=f?'#9ae6ed':'#d66849';ctx.globalAlpha=1-k*.65;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(q[0],q[1],14+34*k,7+15*k,0,0,Math.PI*2);ctx.stroke();ctx.restore();
 if(k>.22){ctx.save();ctx.globalAlpha=clamp01((k-.22)/.6);ctx.translate(0,f?-95*(1-k):24*(1-k));m0.apply(this,arguments);ctx.restore()}
};
const db=drawBuilding;
drawBuilding=function(b,t){if(!b.lw)return db.apply(this,arguments);
 const n=b.lw,a=n.actor,q=pr(b.x,b.y),h=Math.round(Math.min(66,(a.renderHeight||b.h||62)*.93)),mo=a.motion;
 if(!inView(b.x,b.y,100))return;
 shadow3(b.x,b.y,h*.21);ctx.save();ctx.translate(Math.round(q[0]),Math.round(q[1]));
 ctx.imageSmoothingEnabled=true;ctx.scale(n.face*(a.facing==='left'?-1:1),1);
 const state=n.contact>.9?'hurt':n.moving?'walk':n.role==='vendor'&&Math.sin(t*1.9+n.phase)>.2?'attack':'idle';
 const at=mo&&art(mo.asset),s=mo?.states[state]||mo?.states.idle;
 if(s&&at?.naturalWidth){const f=Math.floor((t+n.phase)*(n.panic?10:Math.min(s.fps,5)))%s.frames,w=mo.frameWidth,hh=mo.frameHeight,z=h/(mo.contentHeight||hh);ctx.drawImage(at,f*w,s.row*hh,w,hh,-mo.anchorPx[0]*z,-mo.anchorPx[1]*z,w*z,hh*z)}
 else{const im=art(a.asset);if(im.naturalWidth){let w=h*im.naturalWidth/im.naturalHeight;ctx.drawImage(im,-w/2,-h,w,h)}}
 ctx.restore();if(n.panic)label(b.x,b.y,(h+10)/(IZ*IZOOM),'!','#ffb578',13);else if(b.kind==='sgnpc'&&!G.Q4DEM?.state.seen.has(b)&&dist(b,player)<120)
  label(b.x,b.y,(h+10)/(IZ*IZOOM),(dist(b,player)<78?(typeof U4!=='undefined'&&U4.touch?'NÓI · ':'E · '):'')+a.name,'#f0d69d',11);
 else if(dist(b,player)<70)label(b.x,b.y,(h+10)/(IZ*IZOOM),n.role==='vendor'?'ĐANG BUÔN BÁN':'NGƯỜI DÂN','#efcf9b',9)
};
// One 67-frame take in the current room. Keep the projected lead foot as the
// origin. Only the drawing context moves; no proxy joins the combat simulation.
const glide=(f,a,b)=>{const k=clamp01((f-a)/(b-a));return k*k*(3-2*k)};
function entranceShadow(x,y,r,a){
 ctx.save();ctx.globalAlpha*=a;ctx.fillStyle='#0608119c';ctx.beginPath();ctx.ellipse(x,y,r,r*.33,0,0,Math.PI*2);ctx.fill();ctx.restore();
}
function partyCel(i,f,x,y,alpha){
 const h=[75,70,72][i],time=f/24,skin=(i===0?G.Q444Skins?.current:i===2?G.Q444Skins?.currentLinh:null)||'original';
 const arrival=[17,15,21][i],run=f<arrival,cycle=(f+i*3)%12/12;
 const k=clamp01((f-[36,20,32][i])/[19,22,26][i]),acting=k>0&&k<1;
 const opts={i,time,t:time,skin,height:h,alpha,face:1,cycle,sprint:.68,step:0,duration:26/24,kind:'skill',progress:k,move:run?'run':acting?'attack':'idle'};
 entranceShadow(x,y,18,alpha);
 ctx.save();ctx.translate(x,y);ctx.imageSmoothingEnabled=true;
 let drawn=false;
 if(!i)drawn=G.Duy24?.paint(ctx,opts);
 else if(acting)drawn=i===1?G.dungCast24?.(ctx,opts):G.Q60Pose?.draw(ctx,opts);
 if(!drawn){
  const bank=typeof atlases57==='undefined'?null:atlases57[i],frame=run?bank?.run:bank?.rest;
  const art=assets[['human-idle','dung-new','linh-new'][i]];
  const phase=Math.floor(cycle*4);
  ctx.globalAlpha=alpha;
  if(run){ctx.translate(0,-3*Math.sin(Math.PI*cycle*2)**2);ctx.rotate(.07)}
  if(i===2&&skin!=='original'&&G.Q444Skins?.linInk)
   drawn=G.Q444Skins.linInk(ctx,skin,false,G.Q444Skins.linFrame(run?'run':'idle',cycle),0,0,h,1,alpha);
  if(!drawn&&run&&frame?.naturalWidth&&typeof soles57!=='undefined'){
   const [ax,ay]=soles57[i][phase],size=h*1.055;
   ctx.drawImage(frame,phase%2*256,(phase>>1)*256,256,256,-size*ax,-size*ay,size,size);
  }else if(!drawn){
   const im=!run&&frame?.naturalWidth?frame:art;
   if(im?.naturalWidth){const w=h*im.naturalWidth/im.naturalHeight;ctx.drawImage(im,-w/2,-h,w,h)}
  }
 }
 ctx.restore();
}
function detection(s,f){
 const a=glide(f,25,33)*(1-glide(f,45,56));if(!a)return;
 const m=s.target,air=m.type==='fly'||m.type==='bat',size=Math.min(99,G.Q59Size?.height(m)||49);
 const x=155+12*(1-glide(f,24,38))+17*glide(f,43,50);
 const y=-3-(air?30+Math.sin(f*.61)*7:Math.sin(glide(f,30,40)*Math.PI)*9),y0=y-size*.5;
 const atlas=s.monster?.motion,sheet=atlas&&art(atlas.asset),cel=atlas?.states?.walk;
 const type=m.type,key=type==='pounce'?'pounce:'+(f>41?'leap':'run'+(1+((f>>1)%2))):type==='bat'?'bat:'+((f>>1)%2):type==='spit'?'spit:1':null;
 const im=key&&typeof q4Spr==='function'&&q4Spr(key)||assets[type==='boss'?'boss':'crawler'];
 entranceShadow(x,0,size*.55,a);
 ctx.save();ctx.globalAlpha=.92*a;
 light(x,y0,size*1.05,'#ff4a305d');
 ctx.save();ctx.translate(x,y);ctx.imageSmoothingEnabled=false;
 if(sheet?.naturalWidth&&cel){
  const [ax,ay]=atlas.anchorPx,r=size/atlas.contentHeight,j=Math.floor(f/3)%cel.frames,w=atlas.frameWidth,h=atlas.frameHeight;
  ctx.drawImage(sheet,j*w,cel.row*h,w,h,-ax*r,-ay*r,w*r,h*r);
 }else if(im?.width){
  const w=Math.min(114,size*im.width/im.height);ctx.scale(key?-1:1,1);ctx.drawImage(im,-w/2,-size,w,size);
 }
 ctx.restore();
 const r=10+size*.57+(1-glide(f,26,36))*24;
 ctx.strokeStyle=f<38?'#91ffe8':'#ff9065';ctx.lineWidth=1.5;
 for(const dx of [-1,1])for(const dy of [-1,1]){
  const u=x+dx*r,v=y0+dy*r*.88;
  ctx.beginPath();ctx.moveTo(u-11*dx,v);ctx.lineTo(u,v);ctx.lineTo(u,v-10*dy);ctx.stroke();
 }
 ctx.fillStyle='#91ffe8';ctx.fillRect(x-r,y0+r*(1.6*glide(f,27,42)-.8),r*2,1);
 if(f>=44&&f<54&&G.Q60Ink?.paint){
  ctx.save();ctx.translate(x,y0+22);
  G.Q60Ink.paint(ctx,{i:2,kind:'hit',duration:10/24,seq:1,pal:['#7cdafa','#315ea0','#fffdf2'],lift:24},(f-44)/10);
  ctx.restore();
 }
 ctx.restore();
}
// Suppress the normal blinking spawn pose only while the scene draws that same lead.
const person=drawPerson;
drawPerson=function(i,o,t,isPlayer=false){if(L.scene&&isPlayer&&mode==='play')return;return person.apply(this,arguments)};
const d0=draw;
draw=function(t){
 const s=L.scene;if(!s||mode!=='play'||!player)return d0.apply(this,arguments);
 const f=Math.floor(24*s.total*clamp01(1-(s.until-performance.now())/(s.total*1000)));
 const [px,py]=pr(player.x,player.y),w=VW,h=VH,open=glide(f,0,14),close=glide(f,52,66);
 const k=open*(1-close),focus=(.76+.24*open)*(1-close);
 const scale=1+(Math.min(2.78,w/335,h/169)-1)*focus;
 const tx=Math.min(0,Math.max(w*(1-scale),focus*(w/2-(px+50+23*glide(f,23,36))*scale)));
 const ty=Math.min(0,Math.max(h*(1-scale),focus*(h/2-(py-33)*scale)));
 ctx.save();
 try{
  ctx.translate(tx,ty);ctx.scale(scale,scale);d0(t);
  ctx.fillStyle='rgba(6,10,21,'+(.32*k)+')';ctx.fillRect(0,0,w,h);
  ctx.translate(px,py);
  detection(s,f);
  for(const i of [1,2,0]){
   const u=glide(f,[0,0,3][i],[17,15,21][i]),hero=i===active,release=hero?close:0;
   const x=([-1,-54,51][i]-(1-u)*[121,92,157][i])*(1-release);
   const y=([19,-19,2][i]+(1-u)*[12,8,5][i])*(1-release);
   const a=hero?1:1-glide(f,52,63);
   const dash=i===0?glide(f,36,43)*(1-glide(f,49,63)):0;
   if(a>0)partyCel(i,f,x+112*dash,y-11*dash,a);
  }
  if(f>=26&&f<34){
   const a=1-glide(f,26,34);
   ctx.globalAlpha=a;light(-33,-60,65,'#b8fff6bb');
   ctx.fillStyle='#b9fff029';ctx.beginPath();ctx.moveTo(-29,-60);ctx.lineTo(200,-84);ctx.lineTo(200,5);ctx.fill();
  }
 }finally{ctx.restore()}
 ctx.save();
 const band=h*(h>w?.17:.085)*focus;ctx.fillStyle='#060911';ctx.fillRect(0,0,w,band);ctx.fillRect(0,h-band,w,band);
 ctx.globalAlpha=1-close;ctx.fillStyle='#e1ded2';ctx.font='bold 12px sans-serif';ctx.textAlign='right';ctx.fillText('Bỏ qua  ▸▸',w-22,h-14);
 ctx.restore();
};
if(typeof document!=='undefined'){document.addEventListener('keydown',e=>{if(L.scene&&['Enter','Escape',' '].includes(e.key)){e.preventDefault();e.stopImmediatePropagation();endScene()}},true);document.addEventListener('pointerdown',e=>{if(L.scene){e.preventDefault();e.stopImmediatePropagation();endScene()}},true)}
G.Q444LivingWorld={state:L,projectile,endScene,cancelAttack,attackPose};
})();
