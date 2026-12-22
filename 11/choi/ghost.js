// QUẬN 444  •  Ghost Star / Bờ Lặng, Phường Tro
// Permanent hero 5. Combat state lives on the room clock, never in the save file.
(()=>{
 'use strict';
 const G=globalThis, ID=5, mint='#8ce9d5', pearl='#e7fff6', coal='#102434', tau=Math.PI*2;
 const J=G.Q4J.state, FX=G.Q59FX;
 const skills=[
  {name:'Mất Sóng',cost:22,cd:6,desc:'Lướt theo hướng đang đi rồi ẩn thân 2 giây.'},
  {name:'Siết Bóng',cost:26,cd:5,desc:'Cần 1–3 dấu Nanh Bạc. Trói dị thể trong tầm 220. Càng nhiều dấu, siết càng lâu.'}
 ];
 const outfits=new Map(),echoes=[];
 function skinSet(id){
  id=id==='bach-kim'?id:'original';
  if(!outfits.has(id)){
   const frames={};outfits.set(id,frames);
   for(const key of ['idle','run','strike','evolve','face',...(id==='original'?['evo']:[])]){
    const im=frames[key]=new Image();im.decoding='async';
    im.src='assets/'+(G.Q444Skins?.dacolFile?.(key,id)??('ghost/'+key+'.webp'));
   }
  }
  return outfits.get(id);
 }
 function equipSkin(id){
  if(id!==(G.Q444Skins?.currentDacol??'original'))return false;
  const frames=skinSet(id);
  for(const [key,im] of Object.entries(frames))assets['ghost.'+key]=im;
  assets['ghost.evo']=frames.evo||frames.face;
 }
 equipSkin(G.Q444Skins?.currentDacol);
 Object.assign(Q444_SPRITE,{'ghost.idle':[75],'ghost.evolve':[86]});
 stride59[ID]={span:69,lift:2.6,pitch:.057,brake:.06,breath:2.8};
 let quiet=0,marks=0,veil=0;
 function reset(){marks=quiet=veil=0;echoes.length=0}
 function trace(kind,a,b,life,boost=false){
  if(echoes.length>=32)echoes.shift();
  echoes.push({kind,x:a.x,y:a.y,u:b.x,v:b.y,z:a.z||0,target:kind==='bind'?b:null,life,max:life,boost});
 }
 function hide(seconds){
  if(mode!=='play'||!player||!Number.isFinite(seconds)||seconds<=0)return;
  veil=Math.max(veil,seconds);player.inv=Math.max(player.inv,.065);
 }
 // Suppress enemy line of sight only. Projectiles, targeting and cover keep
 // using district25's normal collision and navigation.
 const sight=visible;
 visible=function(from,to){
  if(veil>0&&to===player&&(from===boss||from?.meteor64||enemies.includes(from)))return false;
  return sight.apply(this,arguments);
 };
 function tick(dt){
  if(veil>0){
   veil=Math.max(0,veil-dt);
   if(veil>0&&player)player.inv=Math.max(player.inv,dt+.02);
  }
  if(active===ID)quiet=Math.min(1.5,quiet+dt);
  for(let i=echoes.length-1;i>=0;i--){
   const e=echoes[i];
   if((e.life-=dt)<=0||e.target?.dead)echoes.splice(i,1);
  }
 }
 function damage(target,n,own=true){
  if(!target||target.dead)return;
  if(target===boss)hitBoss(n,own);else hitEnemy(target,n,own);
 }
 function fire(dmg,v){
  const p=player,boost=quiet>=1.5,speed=565;
  quiet=0;p.face=IX*v.x+IY*v.y<0?-1:1;
  J.focus=v.target||null;J.focusT=v.target?.42:0;
  projectiles.push({duo:ID,type:'fang',color:boost?pearl:mint,enemy:false,evo:over>0,boost,
   x:p.x+v.x*11,y:p.y+v.y*11,z:p.z+32,vx:v.x*speed,vy:v.y*speed,life:500/speed,dmg:dmg*(boost?2:1)});
 }
 function hit(target,q){
  marks=Math.min(3,marks+1);
  if(q.boost)G.Q4J.num(target.x,target.y,66,'LOWKEY ×2',mint,true);
  if(q.evo){
   const next=targets(target,150).find(e=>e!==target);
   if(next){trace('bite',target,next,.27,true);damage(next,q.dmg*.45)}
  }
 }
 function cast(i,spend){
  const p=player;
  if(i===0){
   if(p.dash>0)return false;
   spend();
   if(typeof u4Cancel==='function')u4Cancel();
   if(typeof U4!=='undefined')U4.step=null;
   // Use the native velocity resolver. Movement never skips through a wall.
   if(Math.hypot(p.dx,p.dy)<.01){p.dx=p.face*IX;p.dy=p.face*IY}
   p.dash=.235;hide(2);trace('disappear',p,p,.44);
   ring(p.x,p.y,mint,44,.34);
   return true;
  }
  if(!marks){toast('Bắn trúng Nanh Bạc để tích dấu.');return false}
  const group=targets(p,220);
  if(!group.length){toast('Siết Bóng · Lại gần dị thể hơn.');return false}
  spend();
  const n=marks,atk=party[ID].atk*(.55+.52*n)*(over>0?1.38:1);
  marks=0;quiet=0;
  let landed=false;
  for(const e of group){
   const before=e.hp;
   damage(e,atk);
   if(e.hp<before)landed=true;
   const lock=(.5+.5*n)*((e===boss||e.meteor64) ? .4 : 1);
   e.stun=Math.max(e.stun||0,lock);
   trace('bind',p,e,lock,true);
  }
  if(n===3&&landed)G.Q82?.technique('bind');
  ring(p.x,p.y,mint,220,.42);return true;
 }
 function evolve(){
  const p=player;
  // One joint strike. Do not replace the support slot or reset its cooldown.
  const from=freeNear(p.x-p.dx*39,p.y-p.dy*39);
  summons.push({i:0,...from,face:p.face,t:0,max:1.24});
  for(const e of targets(p,230)){
   trace('bite',from,e,.54,true);
   damage(e,1.75*party[0].atk,false);
  }
  ring(p.x,p.y,'#b7f764',230,.47);quiet=1.5;
 }
 function projectile(c,q,x,y,a){
  c.save();c.translate(x,y);c.rotate(a);
  c.strokeStyle=q.color;c.lineWidth=q.boost?2.3:1.2;
  c.beginPath();c.moveTo(-28,-4);c.quadraticCurveTo(-15,4,-4,-1);c.stroke();
  c.fillStyle=pearl;c.beginPath();c.moveTo(-8,-5);c.lineTo(7,0);c.lineTo(-8,5);c.lineTo(-3,0);c.fill();
  c.restore();
 }
 function path(c,col,w){c.strokeStyle=col;c.lineWidth=w;c.stroke()}
 function drawEcho(c,e){
  const k=1-e.life/e.max,[x,y]=pr(e.x,e.y,32+e.z);
  c.save();c.globalAlpha*=Math.min(1,4*(1-k));
  if(e.kind==='bind'){
   const [u,v]=pr(e.target.x,e.target.y,e.target.type==='fly'?35:0);
   if(k<.21){c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+u)/2,y-32,u,v-12);path(c,mint,1.2)}
   for(let j=0;j<3;j++){
    c.beginPath();c.ellipse(u,v-8-j*8,19-k*7,6,j%2?.21:-.21,0,tau);
    path(c,mint,4.5);path(c,coal,2.8);
   }
  }else if(e.kind==='bite'){
   const [u,v]=pr(e.u,e.v,25);
   c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+22,y+37,u-30,v-67,u,v);
   path(c,pearl,5);path(c,coal,3.2);
  }else{
   c.globalAlpha*=.47*(1-k);
   c.translate(x,y+33);rig(c,{face:player.face,height:75,move:'idle'});
  }
  c.restore();
 }
 const paint=FX.paint;
 FX.paint=function(){
  if(mode==='play'&&active===ID){
   for(const e of echoes)drawEcho(ctx,e);
  }
  return paint.apply(this,arguments);
 };
 // Body segments use normalized landmarks on the two source drawings.
 // The run and strike cels keep their own anatomy during acceleration and release.
 const cache=new WeakMap();
 function prepare(im,evo){
  if(cache.has(im))return cache.get(im);
  const w=im.naturalWidth,h=im.naturalHeight,hem=evo?.672:.658;
  const seam=evo?.421:.457,boot=evo?.858:.85;
  function cell(x,y,right,bottom){
   const cv=document.createElement('canvas');
   cv.width=Math.ceil((right-x)*w);cv.height=Math.ceil((bottom-y)*h);
   cv.getContext('2d').drawImage(im,-w*x,-h*y);
   return {cv,x,y};
  }
  const p={w,h,hem,boot,torso:cell(0,0,1,hem+.025),legs:[]};
  for(const j of [0,1]){
   const left=j?seam:0,right=j?(evo?.744:.837):seam;
   p.legs.push({ax:evo?(j?.611:.272):(j?.706:.255),
    thigh:cell(left,hem-.022,right,.785),shin:cell(left,.765,right,boot+.036),foot:cell(left,boot,j?1:right,1)});
  }
  cache.set(im,p);return p;
 }
 function ready(im){return im?.naturalWidth>0&&im.complete!==false}
 function rig(c,opt){
  if(G.Q16Cast?.draw(c,{...opt,i:ID}))return true;
  const {move='idle',evo=false,face=1,time=0,cycle=0,progress=0,alpha=1}=opt;
  const t=time, Still=J.reduce, p=clamp(progress,0,1);
  const h=opt.height||(evo?86:75),stride=opt.run??+(move==='walk'||move==='run');
  const strike=!evo&&(move==='attack'||move==='ult')&&p>.23&&p<.73;
  const dash=move==='dash'||move==='skill';
  const key=evo?'evolve':strike?'strike':dash||move==='jump'?'run':'idle';
  const sprites=skinSet(opt.skin??G.Q444Skins?.currentDacol);
  const image=ready(sprites[key])?sprites[key]:sprites.idle;
  if(!ready(image))return false;
  const pulse=Math.sin(p*Math.PI);
  c.save();c.globalAlpha*=alpha;c.imageSmoothingEnabled=true;
  c.scale(face,1);
  if(image===sprites.strike||image===sprites.run||Still){
   const H=h*(image===sprites.run?.92:image===sprites.strike?.955:1),W=H*image.naturalWidth/image.naturalHeight;
   c.drawImage(image,-W*(image===sprites.strike?.42:.5),-H,W,H);
   c.restore();return true;
  }
  const S=prepare(image,evo),W=h*S.w/S.h;
  // Reuse a partial stride for the evolved form's takeoff and dash.
  // This leaves the ground stride intact when the feet touch down.
  const leap=evo&&move==='jump',slide=evo&&move==='dash';
  const run=leap?.86*pulse:slide?pulse:stride;
  const phase=leap?.48+.36*p:slide?.86+.19*p:cycle;
  const model=run?G.nb3Pose(move==='walk'?'walk':'run',phase*8):null;
  const bob=(1-run)*.004*Math.sin(t*3.2)-(model?.bob||0)*.014*run;
  const shot=evo&&move==='attack'?.22*pulse59(p,.34,.82)-.095*pulse59(p,.13,.27):0;
  const lean=slide?.34*run:leap?(.23-.3*p)*run:move==='hit'?-.13*pulse:
   move==='attack'?(evo?shot:.1*pulse):move==='ult'?.085*pulse:.065*run+.008*(1-run)*Math.cos(t*2.8);
  const sink=slide?.067*run:move==='land'?.066*pulse:move==='hit'?.032*pulse:shot*.08;
  const hips=S.hem+bob+sink;
  const rise=move==='evolve'&&!Still?.065*pulse:0;
  c.translate(-W*.5,-h*(1+rise));
  function stamp(part){
   c.drawImage(part.cv,part.x*W,part.y*h,W*part.cv.width/S.w,h*part.cv.height/S.h);
  }
  if(!run){
   // Keep the complete stationary cel for the original silhouette.
   c.save();c.translate(.5*W,h*hips);c.rotate(lean);c.translate(-.5*W,-h*S.hem);
   stamp(S.torso);c.restore();
   for(const leg of S.legs){
    stamp(leg.thigh);stamp(leg.shin);stamp(leg.foot);
   }
  }else{
   function segment(piece,ax,a,b,u,v,x,y){
    c.save();c.translate(u,v);c.rotate(Math.atan2(u-x,y-v));
    c.scale(1,Math.hypot(x-u,y-v)/(h*(b-a)));c.translate(-ax*W,-a*h);
    stamp(piece);c.restore();
   }
   function drawLeg(j){
    const seg=S.legs[j],leg=j?model.l:model.r;
    const xx=seg.ax*W,step=run*(move==='walk'?.011:.014)*h;
    const x=xx+((.5+(j?.106:-.106))*W-xx)*run,y=hips*h;
    const u=xx*.43+.57*x+step*leg.knee[0],v=y+h*(.77-S.hem+(.122-.77+S.hem)*run)+step*.09*leg.knee[1];
    const X=(xx*.42+x*.58)+step*leg.ankle[0];
    const lift=Math.max(0,-leg.ankle[1]-2.6)*.011;
    const Y=(S.boot-lift*run)*h;
    c.save();c.strokeStyle='#302734';c.lineWidth=h*.082;c.lineCap='round';
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineTo(X,Y);c.stroke();c.restore();
    segment(seg.thigh,seg.ax,S.hem,.77,x,y,u,v);
    segment(seg.shin,seg.ax,.77,S.boot,u,v,X,Y);
    c.save();c.translate(X,Y);c.rotate(run*clamp((leg.toe[1]-leg.ankle[1])*.125,-.27,.27));
    c.translate(-xx,-h*S.boot);stamp(seg.foot);c.restore();
   }
   drawLeg(1);drawLeg(0);
   c.save();c.translate(.5*W,h*hips);c.rotate(lean);c.translate(-.5*W,-h*S.hem);
   stamp(S.torso);c.restore();
  }
  c.restore();return true;
 }
 const baseRig=G.Q72Art.rig;
 G.Q72Art.rig=function(c,opt){return opt.i===ID?rig(c,opt):baseRig.apply(this,arguments)};
 function actor(c,o,t,q,moving,alpha,isPlayer,evo=isPlayer&&over>0){
  const timing=isPlayer&&G.Q444LivingWorld?.attackPose(o),fx=isPlayer&&FX.pose(ID);
  const dash=o.dash>0,face=timing?.face||fx?.dir||o.face||1;
  const g=sample59(ID,o,t,moving,isPlayer,face,J.reduce,dash,!!timing||!!fx,evo);
  if(!J.reduce&&isPlayer&&t-g.prints[g.next].time<.245){
   c.save();shoeSpray57(g,t,alpha);c.restore();
  }
  let move=g.stride?g.fast?'run':'walk':'idle',progress=0;
  if(dash){move='dash';progress=1-o.dash/.235}
  else if(timing){move='attack';progress=timing.progress}
  else if(fx){move=fx.kind;progress=fx.age/fx.duration}
  else if(t-g.hurt<.21){move='hit';progress=(t-g.hurt)/.21}
  else if(g.air){move='jump';progress=.5-(o.vz||0)/496}
  else if(t-g.land<.17){move='land';progress=(t-g.land)/.17}
  c.save();c.translate(q[0],q[1]);
  const opt76={actor20:o,i:ID,move,progress,evo,time:J.clock,cycle:(g.cycle+.75)%1,face:g.side,
   run:g.stride,alpha:veil>0?.46*alpha:alpha};
  const ok=G.Q76Light?G.Q76Light(c,rig,opt76,isPlayer):rig(c,opt76);
  if(isPlayer){
   const y=evo?-92:-82;
   for(let j=0;j<3;j++){
    c.save();c.translate((j-1)*8,y);c.rotate(Math.PI/4);
    c.fillStyle=j<marks?mint:coal;c.strokeStyle=pearl;c.lineWidth=.8;
    c.fillRect(-2,-2,4,4);c.strokeRect(-2,-2,4,4);c.restore();
   }
   if(quiet>=1.5){
    c.fillStyle=pearl;c.beginPath();
    c.moveTo(0,y-15);c.lineTo(2,y-10);c.lineTo(8,y-9);c.lineTo(2,y-8);
    c.lineTo(0,y-3);c.lineTo(-2,y-8);c.lineTo(-8,y-9);c.lineTo(-2,y-10);c.fill();
   }
  }
  c.restore();return ok;
 }
 // 9.9.9d: Tuyệt chiêu Lặng Thinh tích dấu Nanh Bạc khi đang ẩn.
 function gain(n=1){if(n>0){marks=Math.min(3,marks+n);quiet=0}return marks}
 function spend(n=1){if(marks<n)return false;marks-=n;return true}
 G.QGhost=Object.freeze({skinSet,equipSkin,reset,tick,fire,cast,evolve,hit,skills,actor,rig,hide,projectile,gain,spend,
  get marks(){return marks},get quiet(){return quiet},get veil(){return veil}});
})();
// Share a direct route to the guest without changing the normal menu or save.
if(typeof location!=='undefined' && typeof URLSearchParams!=='undefined' &&
   new URLSearchParams(location.search).get('hero')==='dacol'){
 document.addEventListener('DOMContentLoaded',()=>{
  if(mode==='menu'&&chars[5]?.key==='ghost'){
   if(!globalThis.Q75||Q75.unlocked(5))chosen=5;selectHero();
   if(globalThis.Q75&&!Q75.unlocked(5)&&mode==='select')$('pick5')?.click();
  }
 },{once:true});
}
