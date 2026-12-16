// Living World playtest — no new canon or persistent save schema.
(()=>{
'use strict';
const G=globalThis, L={npcs:[],scene:null,seen:new Set(),pending:null,penalty:0,room:0};
const actorList=G.Q444_SAIGON_PACK?.actors?.filter(a=>a.role!=='explorer')||[];
const clamp01=n=>Math.max(0,Math.min(1,n));
const practice=()=>!!G.Q59Tap?.active;
const img=new Map();
function art(src){if(!img.has(src)){const i=new Image();i.src=src;img.set(src,i)}return img.get(src)}
const faces=['human-face','dung-face','linh-face'];
function endScene(){L.scene=null;document.body?.classList.remove("lw-cinematic");clearKeys();if(typeof u4Cancel==='function')u4Cancel()}
function startScene(spec,i){
 if(!ldAccepted||practice()||G.Q4J?.state?.reduce||L.seen.has(spec.theme)||typeof document==='undefined'||!document.visibilityState)return;
 L.seen.add(spec.theme);L.scene={left:2.8,total:2.8,until:performance.now()+2800,title:Q4_THEMES[spec.theme]?.name||'KHU VỰC MỚI',i};
 document.body?.classList.add("lw-cinematic");clearKeys();
}
Q4.onEnter.push((s,i)=>{
 L.pending=null;L.npcs=[];if(L.scene)endScene();L.room++;if(i===0)L.penalty=0;
 if(!practice()&&!s.boss&&!s.z&&actorList.length){
  const existing=buildings.filter(b=>b.kind==='sgnpc');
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
function melee(){if(active!==0||player.z>55)return;const b=L.npcs.find(n=>dist(n,player)<77&&visible(player,n));if(b)contact(b,true)}
const a0=attack;
attack=function(){if(mode!=='play'||!player||atkCD>0||party[active]?.energy<5||L.scene)return;
 if(practice())return a0();if(L.pending)return;L.pending={p:player,i:active,left:.14};player.attack=.56;
};
const u0=update;
update=function(dt){
 if(L.scene&&mode!=='play')endScene();if(L.scene){L.scene.left=(L.scene.until-performance.now())/1000;if(L.scene.left<=0)endScene();return}
 if(mode==='play'&&player){
  if(L.pending){const a=L.pending;a.left-=dt;if(a.p!==player||a.i!==active||player.dash)L.pending=null;else if(a.left<=0){L.pending=null;melee();a0()}}
  tickNPC(dt);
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
 const n=b.lw,a=n.actor,q=pr(b.x,b.y),h=Math.min(72,b.h)*IZOOM,mo=a.motion;
 if(!inView(b.x,b.y,100))return;
 shadow3(b.x,b.y,10);ctx.save();ctx.translate(q[0],q[1]);ctx.scale(n.face,1);
 const state=n.contact>.9?'hurt':n.moving?'walk':n.role==='vendor'&&Math.sin(t*1.9+n.phase)>.2?'attack':'idle';
 const at=mo&&art(mo.asset),s=mo?.states[state]||mo?.states.idle;
 if(s&&at?.naturalWidth){const f=Math.floor((t+n.phase)*(n.panic?10:Math.min(s.fps,5)))%s.frames,w=mo.frameWidth,hh=mo.frameHeight,z=h/(mo.contentHeight||hh);ctx.drawImage(at,f*w,s.row*hh,w,hh,-mo.anchorPx[0]*z,-mo.anchorPx[1]*z,w*z,hh*z)}
 else{const im=art(a.asset);if(im.naturalWidth){let w=h*im.naturalWidth/im.naturalHeight;ctx.drawImage(im,-w/2,-h,w,h)}}
 ctx.restore();if(n.panic)label(b.x,b.y,h+11,'!','#ffb578',13);else if(dist(b,player)<70)label(b.x,b.y,h+11,n.role==='vendor'?'ĐANG BUÔN BÁN':'NGƯỜI DÂN','#efcf9b',9)
};
const d0=draw;
draw=function(t){d0(t);const s=L.scene;if(!s||mode!=='play')return;
 const k=1-clamp01((s.until-performance.now())/2800),w=VW,h=VH;
 ctx.save();ctx.fillStyle='#090a12e8';ctx.fillRect(0,0,w,h);
 const bw=w/3;for(let j=0;j<3;j++){const im=assets[faces[j]],x=bw*j;ctx.save();ctx.beginPath();ctx.moveTo(x+8,0);ctx.lineTo(x+bw,0);ctx.lineTo(x+bw-35,h*.74);ctx.lineTo(x,h*.74);ctx.closePath();ctx.clip();
 ctx.fillStyle=['#632e30','#473b24','#28495b'][j];ctx.fillRect(x,0,bw,h);
 if(im?.naturalWidth){let hh=h*.83,ww=hh*im.naturalWidth/im.naturalHeight;ctx.drawImage(im,x+bw*.5-ww*.5+(k-.5)*12,0,ww,hh)}
 ctx.restore()}
 ctx.fillStyle='#09090e';ctx.fillRect(0,h*.69,w,h*.31);ctx.fillStyle='#d4ae7a';ctx.font='bold '+Math.max(16,Math.min(30,w/20))+'px sans-serif';ctx.textAlign='center';ctx.fillText(s.title,w/2,h*.77);ctx.fillStyle='#f1e7d4';ctx.font='14px sans-serif';ctx.fillText('Linh: Khoan... nghe thấy gì không?',w/2,h*.84);ctx.font='12px sans-serif';ctx.fillText('CHẠM / ENTER ĐỂ BỎ QUA',w/2,h*.92);ctx.fillStyle='#d9a05f';ctx.fillRect(0,h-4,w*clamp01(k),4);ctx.restore()
};
if(typeof document!=='undefined'){document.addEventListener('keydown',e=>{if(L.scene&&['Enter','Escape',' '].includes(e.key)){e.preventDefault();e.stopImmediatePropagation();endScene()}},true);document.addEventListener('pointerdown',e=>{if(L.scene){e.preventDefault();e.stopImmediatePropagation();endScene()}},true)}
G.Q444LivingWorld={state:L,projectile,endScene};
})();
