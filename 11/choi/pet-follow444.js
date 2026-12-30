// One non-colliding owned companion across native exploration and PvE.
(()=>{'use strict';const G=globalThis,dragon=new Image();dragon.decoding='async';dragon.src='long-mach444/long-mach-con0.png';
 const allowed=new Set(['nu','ca-bong-kinh','long-mach-con','u-mua','muc-am-ban','ham-sap']);
 const atlas=Object.fromEntries([['u-mua','rain',.17,206],['muc-am-ban','negative',.33,276],['ham-sap','gate',.36,162]].map(([id,file,ratio,ref])=>{const im=new Image();im.decoding='async';im.src='review444/'+file+'.png';return [id,{im,ratio,ref}]}));
 let reaction=null;function react(id){if(selected()===id&&atlas[id])reaction={id,at:performance.now()}}
 function sheetDraw(c,id,x,y,height,dir,moving,t,reduce){const a=atlas[id];if(!a?.im.complete||!a.im.naturalWidth)return false;
  const base=dir<0?10:0,age=reaction?.id===id?performance.now()-reaction.at:Infinity,action=age>=0&&age<800;
  let frame=base;if(action)frame+=reduce?8:age<120?6:age<245?7:age<655?8:9;else if(!reduce)frame+=moving?2+Math.floor(t*1000/120)%4:Math.floor(t*1000/530)%2;
  const k=height*a.ratio/a.ref;c.save();c.translate(x,y);c.drawImage(a.im,(frame%5)*384,Math.floor(frame/5)*320,384,320,-192*k,-298*k,384*k,320*k);c.restore();return true;
 }
 const name=id=>G.QReview444?.registry.find(p=>p.id===id)?.name||'';
 const selected=()=>{const id=G.QReview444?.following();return allowed.has(id)?id:null};
 const gap=id=>id==='long-mach-con'?178:id==='ca-bong-kinh'?83:70;
 const d2=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 // Never mutate an actor, collision map, inventory or world position. If no clear
 // trailing position fits, temporarily suppress the visual instead of clipping.
 function trail(old,id,hero,desired,dt=1/60,valid=()=>true,cut=false){
  if(!allowed.has(id))return null;
  const q=desired.find(v=>valid(v));if(!q)return null;
  const fresh=cut||old?.id!==id||!old||d2(old,q)>gap(id)*2.8||!valid(old);
  if(fresh)return {id,x:q.x,y:q.y,dir:hero.dir||1,moving:false};
  const dx=q.x-old.x,dy=q.y-old.y,k=1-Math.exp(-Math.min(.1,Math.max(0,dt))*8.3);
  const next={id,x:old.x+dx*k,y:old.y+dy*k,dir:Math.abs(dx)>2?Math.sign(dx):hero.dir||old.dir,moving:Math.hypot(dx,dy)>6};
  return valid(next)?next:{...q,id,dir:hero.dir||1,moving:false};
 }
 const fishBody=new Path2D('M-45 0 -83 -23 -72 0 -85 21 -45 6 -8 23 17 19 52 7 60 -2 32 -17 0 -22 -18 -35 -16 -18Z');
 const fishFin=new Path2D('M-43 0 -4 -15 16 -14 5 0 19 16 -8 16Z');
 const fishRibs=new Path2D('M-30 -8 -21 9M-17 -10 -7 15M-5 -13 3 12M12 -15 23 -3 15 13M22 16Q47 33 74 12');
 function ellipse(c,x,y,w,h,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fill()}
 function draw(c,id,x,y,height,dir=1,moving=false,t=0,reduce=false,compact=false){
  if(!allowed.has(id)||id!==selected())return false;
  if(id==='nu'){G.QReview444.drawNu(c,x,y,height,dir,moving,reduce?0:t*1000);return true}
  if(atlas[id])return sheetDraw(c,id,x,y,height,dir,moving,t,reduce);
  c.save();c.translate(x,y);c.scale(dir,1);
  if(id==='long-mach-con'){
   if(!dragon.complete||!dragon.naturalWidth){c.restore();return false}
   // Approved alpha width 898 px, 3.5m vs 1.72m human. Do not crop its tail.
   // Compact rooms may hide the companion rather than fake a smaller creature.
   if(compact){c.restore();return false}
   const k=height*(3.5/1.72)/898;
   ellipse(c,0,0,410*k,38*k,'#03080888');
   if(moving&&!reduce)c.translate(0,-Math.abs(Math.sin(t*8))*height*.025);
   c.drawImage(dragon,-600*k,-774*k,1200*k,880*k);
  }else{
   // Same silhouette, ink/eye/metal plate as the original nursery tank art.
   ellipse(c,0,0,height*.29,height*.07,'#020b0b88');
   c.translate(0,-height*.36+(reduce?0:Math.sin(t*3)*height*.035));c.scale(height*.54/145,height*.54/145);
   c.fillStyle='#0b1615';c.strokeStyle='#b7754c';c.lineWidth=3;c.fill(fishBody);c.stroke(fishBody);c.fillStyle='#a4472c';c.fill(fishFin);c.strokeStyle='#d1ac76';c.stroke(fishRibs);
   ellipse(c,35,-4,8,8,'#aeff65');c.fillStyle='#111';c.fillRect(33,-10,3,12);
  }c.restore();return true;
 }
 // Only warnings. No damage, HP, energy, combat target or reward manipulation.
 let combatTrail=null,combatRoom=null,lastWarn=-Infinity,seen=new WeakSet();
 function ordinaryHunt(){return mode==='play'&&ldAccepted&&!ldRewarded&&ldContract&&player&&Q4.spec&&
  !Q4.spec.practice&&!ldContract.practice&&!ldContract.arena999&&!ldContract.gate22&&!G.QArena999?.active&&!G.Q59Tap?.active&&!G.Q80Training?.active&&!G.Q76Beat?.training&&!G.Q444StreetHub?.active&&!G.Q14Story?.active&&!G.Q14Train?.active&&!document.body.classList.contains('lw-cinematic')}
 function threat(f,p){const x=p.x-f.x,y=p.y-f.y,d=Math.hypot(x,y);if(f.shape==='circle')return d<f.r+9;if(f.shape==='line'){const a=Math.cos(f.a),b=Math.sin(f.a),z=x*a+y*b;return z>-12&&z<f.L+10&&Math.abs(-x*b+y*a)<f.w/2+9}if(f.shape==='fan'){const a=Math.atan2(y,x)-f.a;return d<f.r+9&&Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))<f.span/2}if(f.shape==='ring')return Math.abs(d-f.rr)<(f.w||16);if(f.shape==='wall')return Math.abs(p.x-f.wx)<(f.w||16);return false}
 function hunt(add,t){
  const id=selected();if(!id||!ordinaryHunt()){combatTrail=null;combatRoom=null;return}
  const newRoom=combatRoom!==Q4.spec; if(newRoom){combatRoom=Q4.spec;combatTrail=null;seen=new WeakSet();lastWarn=-Infinity}
  const h=player,face=h.face||1,g=id==='long-mach-con'?145:65;
  const candidates=[{x:h.x-IX*face*g,y:h.y-IY*face*g+25},{x:h.x+IX*face*g,y:h.y+IY*face*g+25},{x:h.x-IY*g,y:h.y+IX*g}];
  const valid=q=>clearAt(q.x,q.y,id==='long-mach-con'?32:12)&&visible(h,q);
  combatTrail=trail(combatTrail,id,{x:h.x,y:h.y,dir:face},candidates,1/60,valid,newRoom);
  const a=combatTrail;
  if(a){const height=q444SpriteH(charPose(active,false,true,false,false));add(a.x,a.y,()=>{const [x,y]=pr(a.x,a.y);draw(ctx,id,x,y,height,a.dir,a.moving,t,!!G.Q4J?.state?.reduce)})}
  // Alert only on a genuine native telegraphed strike containing the player;
  // capped at one warning / 12 simulation seconds, never blocks/cancels a hit.
  if(id==='long-mach-con'&&areaTime-lastWarn>=12&&G.Q4B?.fx){const f=G.Q4B.fx.find(f=>f&&f.dmg>0&&!f.done&&f.t>.18&&!seen.has(f)&&threat(f,h));if(f){seen.add(f);lastWarn=areaTime;toast('LONG MẠCH CON · NÉ VÙNG SÁNG')}}
 }
 // Hàm Sập: single modest guard per real ordinary PvE contract. Native damage,
 // invulnerability and result pipeline remain authoritative; skip special boss.
 const guarded=new WeakSet(),baseHurt=hurt;
 hurt=function(n,...rest){
  if(selected()!=='ham-sap'||!ordinaryHunt()||ldContract.special||ldContract.longMach444||!Number.isFinite(n)||n<5||guarded.has(ldContract)||player.inv>0||player.dash>0||player.z>38||shield>0)return baseHurt.call(this,n,...rest);
  const c=party[active],before=c?.hp;if(!(before>0))return baseHurt.call(this,n,...rest);
  const contract=ldContract,inv=player.inv,result=baseHurt.call(this,n*.90,...rest);
  if(c.hp<before||player.inv>inv){guarded.add(contract);react('ham-sap');toast('HÀM SẬP · KHIÊN SONG SẮT')}
  return result;
 };
 G.QPetFollow444=Object.freeze({selected,name,gap,trail,draw,hunt,react});
})();
