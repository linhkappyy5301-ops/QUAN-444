// Living World playtest — no new canon or persistent save schema.
(()=>{
'use strict';
const G=globalThis, L={npcs:[],scene:null,seen:new Set(),pending:null,penalty:0,room:0};
const actorList=G.Q444_SAIGON_PACK?.actors?.filter(a=>a.role!=='explorer')||[];
const clamp01=n=>Math.max(0,Math.min(1,n));
const practice=()=>!!G.Q59Tap?.active;
const img=new Map();
function art(src){if(!img.has(src)){const i=new Image();i.src=src;img.set(src,i)}return img.get(src)}

function enterResidents(s,i){
 cancelAttack();L.npcs=[];L.seen.clear();L.room++;if(i===0)L.penalty=0;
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
 if(ldAccepted&&!practice())Q4.fade=0;
}
Q4.onEnter.push(enterResidents);
// These passers-by already live on the street. Talk to the actual survivor,
// without creating another body or granting extra shop/record rewards.
const accounts={
 'chu-bay':['Chú chở khách tới đây ba lần. Lần nào mở cốp, cái nón của khách cũng nằm sẵn trong đó.',
  'Bữa trước chú chở con qua đây mà. Ủa, con chưa từng ngồi xe chú hả?'],
 'co-tu':['Đang gói cơm thì mất điện. Đèn sáng lên, cả chục đôi đũa còn cắm trong không khí.',
  'Cô dọn bàn hết rồi. Con nhìn trong kiếng coi, bàn cuối còn ai ngồi vậy?'],
 'be-ti':['Nãy em trốn dưới gầm xe. Có cái bóng cũng chui vô, nó kêu em ngồi xích qua.',
  'Anh chị nhìn xuống đất đi. Mình đi tới đâu, mấy dấu chân chạy trước tới đó.'],
 'ong-sau':['Tụi nó dứt tiếng là đèn đường sáng lại. Riêng cái bóng dưới chân ông thì chưa về.',
  'Ông cứ tưởng tiếng ai gõ cửa. Cúi xuống mới thấy nó gõ từ trong viên gạch.'],
 'ba-ve-chai':['Bà lượm được tấm hình con hẻm này. Lúc nãy trống trơn. Giờ có mặt tụi con rồi.',
  'Cái lon này bà đạp bẹp mấy lần. Cứ quay lưng là nó tròn lại, còn ấm tay.'],
 'anh-dai':['Tôi nghe trong bộ đàm có người đọc đúng tên mình. Lúc đó máy chưa lắp pin.',
  'Bên kia vừa báo hẻm mình an toàn. Tin nhắn đề ngày mai.']
};
// The exact tap target wins over a shop or another actor on the same tile.
let selected=null;
function interactAt(target){
 if(!target||!G.Q61?.canTalk())return false;
 selected=target;
 try{return ldTryInteract(true)}finally{selected=null}
}
function nearResident(){
 if(!G.Q61?.canTalk())return null;
 let best=null,range=78*78;
 for(const b of L.npcs){
  if((selected&&selected!==b)||b.kind!=='lwNPC'||L.seen.has(b)||b.lw.gripped64)continue;
  const x=player.x-b.x,y=player.y-b.y,d=x*x+y*y;
  if(d<range&&visible(player,b)){best=b;range=d}
 }
 return best;
}
const interact=ldTryInteract;
ldTryInteract=function(force=false){
 if(!G.Q61?.canTalk())return false;
 if(interact.apply(this,arguments))return true;
 if(!force&&specimens.some(s=>!s.got&&dist(player,s)<(ldHas('lens')||ldHas('photo')?130:82)))return false;
 const b=nearResident();if(!b)return false;
 const actor=b.lw.actor;
 if(G.Q61.state?.beat.who===actor.name&&G.Q61.open())return true;
 const lines=accounts[actor.id];
 cancelAttack();
 G.Signal61.resident(actor,lines?.[Q4.idx%lines.length]||'Hết tiếng động rồi. Cảm ơn mấy đứa nghen.',()=>{
  L.seen.add(b);play();
 });
 return true;
};
// Two queries per resident share the same enemy snapshot. Small waves stay
// linear. For crowds, bucket centres on a 128-unit grid, covering the widest
// query (125) with nine cells. Hash aliases only cost a distance check.
const heads=new Int32Array(256),links=new Int32Array(256);
const bucket=(x,y)=>(x&15)|((y&15)<<4);
function indexThreats(){
 const n=enemies.length;
 if(n<16||L.npcs.length<3||n>links.length)return false;
 heads.fill(-1);
 for(let i=n-1;i>=0;i--){
  const e=enemies[i];if(e.dead)continue;
  const cell=bucket(Math.floor(e.x/128),Math.floor(e.y/128));
  links[i]=heads[cell];heads[cell]=i;
 }
 return true;
}
function inRange(b,e,r,hit){
 if(e.dead||hit&&!(e.atk>.6))return false;
 const dx=e.x-b.x,dy=e.y-b.y;
 return dx*dx+dy*dy<r*r;
}
function threatAt(b,grid,hit=false){
 const r=hit?23:125;
 if(!grid){
  for(let i=0;i<enemies.length;i++)if(inRange(b,enemies[i],r,hit))return enemies[i];
  return null;
 }
 // Preserve the original array order even when two foes straddle a cell.
 let first=enemies.length;
 const x=Math.floor(b.x/128),y=Math.floor(b.y/128);
 for(let j=y-1;j<=y+1;j++)for(let k=x-1;k<=x+1;k++){
  for(let i=heads[bucket(k,j)];i>=0&&i<first;i=links[i]){
   if(inRange(b,enemies[i],r,hit)){first=i;break}
  }
 }
 return first<enemies.length?enemies[first]:null;
}
function tickNPC(dt){
 if(!L.npcs.length)return;
 const grid=indexThreats(),peace=G.Q61?.canTalk();
 for(const b of L.npcs){const n=b.lw;n.contact=Math.max(0,n.contact-dt);n.panic=Math.max(0,n.panic-dt);
  if(n.gripped64){n.moving=false;continue}
  if(peace&&(U4.pathGoal===b||dist(b,player)<78)){
   n.moving=false;n.panic=0;n.face=(player.x-b.x)*IX+(player.y-b.y)*IY<0?-1:1;continue;
  }
  const threat=threatAt(b,grid)|| (boss&&!boss.dead&&dist(b,boss)<175?boss:null);
  if(threat)n.panic=2.8;
  const oldX=b.x,oldY=b.y;
  if(n.panic){const t=threat||player,d=Math.max(1,dist(b,t));moveO(b,(b.x-t.x)/d*92*dt,(b.y-t.y)/d*92*dt,10)}
  else if(n.role==='walk'){const a=areaTime*.37+n.phase,tx=n.homeX+Math.cos(a)*53,ty=n.homeY+Math.sin(a)*26,d=Math.hypot(tx-b.x,ty-b.y);if(d>3)moveO(b,(tx-b.x)/d*37*dt,(ty-b.y)/d*37*dt,10)}
  else{const d=Math.hypot(n.homeX-b.x,n.homeY-b.y);if(d>6)moveO(b,(n.homeX-b.x)/d*38*dt,(n.homeY-b.y)/d*38*dt,10)}
  n.moving=Math.hypot(b.x-oldX,b.y-oldY)>.05;if(n.moving)n.face=(IX*(b.x-oldX)+IY*(b.y-oldY))<0?-1:1;
 }
 for(const b of L.npcs)if(!b.lw.contact&&threatAt(b,grid,true))contact(b,false);
}
function contact(b,own){const n=b.lw;if(n.contact>0)return;n.contact=1.3;n.panic=4;
 if(own){let cap=Math.max(0,Math.min(15,Math.floor((ldContract?.coins||0)*.15)));let cost=Math.min(3,cap-L.penalty);if(cost>0){L.penalty+=cost;ldEventBonus-=cost}toast('CẨN THẬN DÂN THƯỜNG'+(cost>0?' · −'+cost+' XU':''))}
}
function projectile(q){if(q.duo===4||q.z>85)return false;const b=L.npcs.find(n=>!n.lw.gripped64&&dist(n,q)<15);if(!b)return false;contact(b,!q.enemy);q.life=0;return true}
// The pose, contact, hold and return share one clock. Do not restart the pose on collision.
const a0=attack,J=G.Q4J.state;
// Sample the 24 fps source cels at 30 fps. At 60 Hz this lands contact on
// tick 4 (6 for the finisher). Only the pose and its approach use cel time.
const swingRate95=30/24;
let buffer=null,swing=null;
function cancelAttack(){
 if(swing&&swing.p===player)player.attack=0;
 L.pending=null;buffer=null;swing=null;
}
function busy(){
 const pose=G.Q59FX?.pose(active);
 return player.dash>0||G.Q444Next.state.rush||G.Q72Duo?.rushing||pose&&['skill','ult','evolve'].includes(pose.kind);
}
function aim(i){
 if(i===4)return G.Q72Duo.aim();
 const target=basicTarget75(i);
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
 return {progress,step:s.step,face:s.face,duration:s.end/(24*swingRate95),
  startup:s.start/(24*swingRate95),windup:pre?clamp01(s.age*24/s.start):null};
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
 const start=active===0?[2,2,3][step]:2,end=active===0?[10,10,11][step]:10;
 buffer=null;
 swing=L.pending={p:player,i:active,start,end,age:0,step,face};
 if(active===0&&v.target&&player.ground){
  swing.mark=v.target;
  swing.stride=over>0?88:78;
 }
 player.face=face;player.attack=end/(24*swingRate95);
 J.focus=v.target||null;J.focusT=v.target?.42:0;
};
// Wind-up is also the approach. Integrate a fixed distance on the combat
// clock, without borrowing dash, invulnerability, or the rush skill.
function approach(s,dt){
 const t=s.mark,p=s.p;
 if(!p.ground||t.dead||t.hide||!visible(p,t)||(t!==boss&&!enemies.includes(t))){
  s.mark=null;return;
 }
 const dx=t.x-p.x,dy=t.y-p.y,d=Math.hypot(dx,dy);
 const gap=(t===boss?96:56)+(over>0?6:0);
 if(d<=gap){s.mark=null;return}
 const before=Math.max(0,1-(s.age-dt)*24/s.start),after=Math.max(0,1-s.age*24/s.start);
 const step=Math.min(d-gap,s.stride*(before*before-after*after));
 const n=Math.ceil(step/7);
 if(!n)return;
 p.dx=dx/d;p.dy=dy/d;s.face=p.face=IX*dx+IY*dy<0?-1:1;
 // Short collision steps keep even a low-rate frame on this side of a wall.
 for(let j=0;j<n;j++)moveO(p,p.dx*step/n,p.dy*step/n,16);
}
function tickAttack(dt){
 if(buffer){
  buffer.left-=dt;
  if(buffer.p!==player||buffer.i!==active||buffer.left<0||busy())buffer=null;
  else if(atkCD<=0){buffer=null;attack(true)}
 }
 const s=swing;if(!s)return;
 if(s.p!==player||s.i!==active||busy()){cancelAttack();return}
 const celDt=dt*swingRate95;
 s.age+=celDt;
 if(s!==L.pending){if(s.age>=s.end/24||!player.attack)swing=null;return}
 if(atkCD>0||party[active].energy<5){cancelAttack();return}
 if(s.mark)approach(s,celDt);
 if(s.age+1e-6<s.start/24)return;
 const v=aim(active),b=active===0&&player.z<=55&&L.npcs.find(n=>!n.lw.gripped64&&inSwing(n,v));
 L.pending=null;
 player.q60Step=s.step;
 try{a0()}finally{delete player.q60Step}
 if(atkCD<=0){cancelAttack();return}
 G.Q64Risks?.shot(s.i);
 if(b)contact(b,true);
 s.face=player.face;
 // Startup is part of the cooldown. Keep at least a few recovery frames at high haste.
 atkCD=Math.max(.15,atkCD-s.start/(24*swingRate95));
 player.attack=Math.max(0,s.end/24-s.age)/swingRate95;
}
const u0=update;
update=function(dt){
 if(mode==='play'&&player){
  const delta=J.simDelta76?J.simDelta76(dt):dt;
  tickAttack(delta);tickNPC(delta);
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
 if(q[0]<=-100||q[0]>=VW+100||q[1]<=-100||q[1]>=VH+100)return;
 shadow3(b.x,b.y,h*.21);ctx.save();ctx.translate(Math.round(q[0]),Math.round(q[1]));
 ctx.imageSmoothingEnabled=true;ctx.scale(n.face*(a.facing==='left'?-1:1),1);
 const state=n.contact>.9?'hurt':n.moving?'walk':n.role==='vendor'&&Math.sin(t*1.9+n.phase)>.2?'attack':'idle';
 const at=mo&&art(mo.asset),s=mo?.states[state]||mo?.states.idle;
 if(s&&at?.naturalWidth){const f=Math.floor((t+n.phase)*(n.panic?10:Math.min(s.fps,5)))%s.frames,w=mo.frameWidth,hh=mo.frameHeight,z=h/(mo.contentHeight||hh);ctx.drawImage(at,f*w,s.row*hh,w,hh,-mo.anchorPx[0]*z,-mo.anchorPx[1]*z,w*z,hh*z)}
 else{const im=art(a.asset);if(im.naturalWidth){let w=h*im.naturalWidth/im.naturalHeight;ctx.drawImage(im,-w/2,-h,w,h)}}
 ctx.restore();
 if(!G.Q61?.canTalk()){
  if(n.panic)label(b.x,b.y,(h+10)/(IZ*IZOOM),'!','#ffb578',13);
  return;
 }
 if((b.kind==='sgnpc'?G.Q4DEM?.state.seen:L.seen).has(b)||dist(b,player)>=120)return;
 const close=dist(b,player)<78&&visible(player,b);
 label(b.x,b.y,(h+10)/(IZ*IZOOM),(close?(U4.touch?'NÓI · ':'E · '):'')+a.name,close?'#92f9dc':'#f0d69d',11);
};
G.Q444LivingWorld={state:L,get selected(){return selected},interactAt,nearResident,enterResidents,projectile,cancelAttack,attackPose};
})();
