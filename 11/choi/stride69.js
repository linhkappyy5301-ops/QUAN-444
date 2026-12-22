// Opening cels · reuse the game’s registered soles, camera and bow rigs.
// Everything is driven by film time. No gameplay state, attack or RNG changes.
(()=>{
 'use strict';
 const G=globalThis,T=Math.PI*2,inks=['#a6ff89','#ffbf67','#82e9ff'];
 const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
 const ready=im=>im&&im.complete!==false&&im.naturalWidth>0;
 const cast=['human-idle','dung-new','linh-new'];
 let sheets,gear,layer;
 function preload(){
  if(!sheets&&typeof atlases57!=='undefined'&&typeof assets!=='undefined'){
   sheets=atlases57;
   gear=cast.map(k=>assets[k]);
  }
  return !!sheets;
 }
 function pool(c,x,y,w,h,tint,alpha){
  c.save();c.translate(x,y);c.scale(w,h);c.globalAlpha*=alpha;
  const g=c.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,tint);g.addColorStop(.44,tint+'79');g.addColorStop(1,tint+'00');
  c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
 }
 function glint(c,x,y,tint,p){
  if(p<.001)return;
  c.save();c.translate(x,y);c.globalCompositeOperation='lighter';
  pool(c,0,0,.123,.086,tint,.82*p);
  pool(c,0,0,.29,.005,tint,.79*p);
  c.rotate(.23);c.globalAlpha*=p;c.fillStyle='#fffcec';
  c.beginPath();c.moveTo(0,-.044);c.lineTo(.005,-.006);c.lineTo(.065,0);
  c.lineTo(.005,.005);c.lineTo(0,.044);c.lineTo(-.005,.005);
  c.lineTo(-.065,0);c.lineTo(-.005,-.006);c.fill();c.restore();
 }
 function raiseChin(c,im,t){
  // Turn about the scarf. Keep the sweep and catchlight fixed to the glasses.
  const lift=smooth((t-1.57)/.34),sweep=smooth((t-1.78)/.32);
  c.save();c.scale(1/514,1/514);c.translate(-115,-514);
  c.fillStyle='#773416';c.beginPath();c.ellipse(127,152,44,14,.3,0,T);c.fill();
  c.save();c.beginPath();c.moveTo(0,132);c.lineTo(77,132);
  c.lineTo(95,142);c.lineTo(160,165);c.lineTo(230,165);
  c.lineTo(230,514);c.lineTo(0,514);c.clip();c.drawImage(im,0,0);c.restore();
  c.translate(127,151);c.rotate(.103-.133*lift+.009*Math.sin(4*t));c.translate(-127,-151);
  c.save();c.beginPath();c.moveTo(0,0);c.lineTo(230,0);c.lineTo(230,165);
  c.lineTo(160,166);c.lineTo(95,143);c.lineTo(77,133);c.lineTo(0,133);
  c.clip();c.drawImage(im,0,0);c.restore();
  if(sweep>0&&sweep<1){
   c.save();c.beginPath();c.rect(134,105,29,16);c.rect(177,107,13,14);c.clip();
   c.transform(1,0,-.5,1,171+sweep*90,0);
   c.fillStyle='#c1ffb3c7';c.fillRect(0,99,9,32);c.fillRect(13,99,2,32);c.restore();
  }
  c.translate(161,106);c.scale(514,514);
  glint(c,0,0,inks[0],Math.sin(sweep*Math.PI)**2);c.restore();
 }
 function drawBow(c,im,t,focus){
  // Keep the draw anchored to her cheek. Rotate her arm and the bow as
  // one unit, then rethread the string and shaft through the moving tips.
  c.save();c.scale(1/513,1/513);c.translate(-206,-578);
  const slice=points=>{
   c.save();c.beginPath();
   for(let j=0;j<points.length;j+=2)c.lineTo(points[j],points[j+1]);
   c.closePath();c.clip();c.drawImage(im,0,0);c.restore();
  };
  slice([0,0,249,0,280,99,310,130,310,214,217,222,217,234,262,234,
   277,237,258,251,268,302,248,317,268,358,319,428,322,474,406,570,406,580,0,580]);
  const angle=.16-.196*focus+.007*Math.sin(t*6);
  const point=(x,y)=>[258+(x-258)*Math.cos(angle)-(y-254)*Math.sin(angle),
                       254+(x-258)*Math.sin(angle)+(y-254)*Math.cos(angle)];
  c.save();c.translate(258,254);c.rotate(angle);c.translate(-258,-254);
  c.fillStyle='#472820';c.fillRect(403,203,25,28);
  slice([314,0,516,0,516,193,451,192,450,210,388,211,385,190,314,74,314,44]);
  slice([258,234,390,233,400,223,450,223,470,471,323,471,324,413,
   381,313,385,265,353,279,339,303,282,299,258,280]);
  c.restore();
  const [tx,ty]=point(512,215),alpha=Math.atan2(ty-226,tx-218);
  c.save();c.globalCompositeOperation='destination-over';
  c.lineWidth=1.8;c.strokeStyle='#bcfcff91';c.beginPath();c.moveTo(...point(317,44));
  c.lineTo(204,227);c.lineTo(...point(325,426));c.stroke();c.restore();
  c.save();c.translate(218,226);c.rotate(alpha+.037);c.translate(-218,-226);
  slice([218,222,449,211,449,190,516,190,516,242,447,242,447,221,218,232]);
  c.restore();c.translate(tx-30,ty);c.scale(513,513);
  const shine=smooth((t-1.85)/.19);
  glint(c,0,0,inks[2],shine*(.78+.19*Math.cos(t*9)));c.restore();
 }
 function actor(c,i,t,walk,phase){
  const {run,rest}=sheets[i],im=gear[i],u=phase-Math.floor(phase);
  if(G.Q73Rig&&i<3){
    c.save();c.scale(1/400,1/400);
    const ok=G.Q73Rig.draw(c,{i,height:400,move:walk>.02?'run':'idle',run:walk>.02?walk:0,cycle:u,time:t,span:371,face:1});
    c.restore();
    if(ok)return true;
  }
  if(ready(run)&&(walk>.02||(!ready(im)&&!ready(rest)))){
   const k=Math.floor(u*4),[ax,ay]=soles57[i][k],size=i?1.085:1.11;
   // Full extension, passing the support foot, opposite contact and recovery.
   const bound=Math.sin(2*T*u)*walk;
   c.translate(.009*bound,-.028*Math.max(0,bound));
   c.rotate(.013*bound-.053*(1-walk));
   c.drawImage(run,k%2*256,(k>>1)*256,256,256,-size*ax,-size*ay,size,size);
   return true;
  }
  if(ready(im)){
   if(i===0){raiseChin(c,im,t);return true}
   const focus=smooth((t-1.49)/.44);
   if(i===1&&G.dungCast24?.(c,{kind:'skill',progress:.31*focus+.35*smooth((t-1.94)/.42),height:1,time:t})){
    glint(c,.39,-.71,inks[1],Math.exp(-(((t-1.94)*13)**2)));return true;
   }
   // Hold the release at full draw. No projectile should leave the scene.
   if(i===2&&im.naturalWidth===516){drawBow(c,im,t,focus);return true}
  }
  const still=ready(im)?im:rest;
  if(!ready(still))return false;
  const w=still.naturalWidth/still.naturalHeight;
  c.drawImage(still,-w/2,-1,w,1);return true;
 }
 function draw(c,{hero,x,foot,h,seconds:t,walk,phase}){
  if(!preload()||!(h>0)||!sheets[hero])return false;
  // One small, reusable sprite plane for the keyed light and wet reflection.
  if(!layer){layer=document.createElement('canvas');layer.width=640;layer.height=512}
  const b=layer.getContext('2d');
  if(!b)return false;
  b.clearRect(0,0,640,512);b.save();
  try{
   b.translate(320,480);b.scale(400,400);
   if(!actor(b,hero,t,walk,phase))return false;
  }finally{b.restore()}
  b.save();b.globalCompositeOperation='source-atop';
  const grade=b.createLinearGradient(226,109,456,341);
  grade.addColorStop(0,'#ffb05040');grade.addColorStop(.48,'#04253826');
  grade.addColorStop(.81,'#061e3722');grade.addColorStop(1,'#57cfee20');
  b.fillStyle=grade;b.fillRect(0,0,640,512);b.restore();
  c.save();c.translate(x,foot);c.scale(h/400,h/400);
  pool(c,0,2,197,29,'#020608',.92);
  pool(c,0,0,142,11,'#000204',.94);
  c.save();c.scale(1,-.58);
  // The lower frame edge crops the reflection just below knee level.
  // Six ripples cover the visible water, even on a tall phone.
  for(let n=0;n<6;n++){
   const y=40*n,offset=(1+n*1.2)*Math.sin(14*t+n*4.73);
   c.save();c.globalAlpha*=.3*(1-n/6);
   c.drawImage(layer,0,440-y,640,37,-320+offset,-40-y,640,37);c.restore();
  }
  c.restore();
  pool(c,-30,-241,185,230,'#ffc076',.14);
  c.drawImage(layer,-320,-480);c.restore();return true;
 }
 G.Q69Stride={preload,draw};
 preload();
})();
