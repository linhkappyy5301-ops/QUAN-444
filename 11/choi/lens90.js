// Quận 444 · Optics, industrial relics and the sluice.
// The simulation never sees a displaced camera or a changed viewport.
(()=>{
 'use strict';
 const G=globalThis,P=G.Q90Block;if(!P)return;
 const {mesh,clad,art,live,still,glow,canvas,pts}=P;
 const {sin,cos,PI,abs,min,max}=Math,TAU=PI*2;
 const cap=n=>min(1,max(0,n)),dark='#08101b',brass='#ad6c35',light='#ffdda1';
 const effects=()=>live()&&art();
 function behind(b,h,o,head){
  if(!o||!b||b.w<22||h<25||b.lw||b.sgActor||b.solid===false||b.kind?.startsWith('wall'))return false;
  if(depth(o.x,o.y)>=depth(b.x,b.y+b.d))return false;
  const [x,y]=pr(o.x,o.y,o.z||0),[u,v]=pr(b.x,b.y),[X,Y]=pr(b.x+b.w,b.y+b.d);
  const half=head*.25;
  if(x<u-half-6||x>X+half+6)return false;
  const slope=IY*ID/IX;
  const rear=v-min(b.w*IX*IZOOM,Math.max(0,x-u+half))*slope;
  const front=Y+min(b.w*IX*IZOOM,Math.max(0,X-x+half))*slope;
  return y>rear-(h+22)*IZ*IZOOM-3&&y-head<front+7;
 }
 function cover(b){
  if(!live()||b.h<24||b.solid===false||b.sgActor||b.lw)return false;
  const hides=o=>behind(b,G.Q4KHOI?.visualHeight(b)||b.h,o,60);
  return !!(boss&&!boss.dead&&behind(b,b.h,boss,144)||enemies.some(e=>!e.dead&&dist(e,player)<235&&hides(e))||
   crystals.some(o=>!o.got&&dist(o,player)<125&&hides(o))||specimens.some(o=>!o.got&&dist(o,player)<125&&hides(o)));
 }
 const rectangle=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 function arc(g,x,y,rx,ry,a,b,c,w){
  g.beginPath();g.ellipse(x,y,rx,ry,0,a,b);g.strokeStyle=c;g.lineWidth=w;g.stroke();
 }
 const hulls=new Map();
 function cistern(radius,h,amber){
  const id=[radius,h,amber].join(':');
  if(hulls.has(id))return hulls.get(id);
  let n=canvas((radius+10)*4,(radius*1.32+h+21)*2),g=n.getContext('2d');
  g.scale(2,2);g.translate(radius+10,radius*.65+h+9);
  const l=g.createLinearGradient(-radius,0,radius,0);
  const colors=amber?['#3f271b','#b28041','#814520','#443036','#140f1e']:['#09151a','#4d7573','#245051','#253737','#0d1c25'];
  colors.forEach((s,i)=>l.addColorStop([0,.22,.39,.67,1][i],s));
  for(let y=0;y>=-h;y-=1.7)arc(g,0,y,radius,radius*.62,0,PI,l,2.2);
  for(let i=0;i<radius*4;i++){
   const x=hash(i,3)*PI,y=sin(x)*radius*.62-h*hash(i,413);
   rectangle(g,cos(x)*radius,y,1.3,hash(i,11)*4+1,i%2?'#c485415a':'#050a1788')
  }
  for(let j=0;j<3;j++){
   const y=-h*[.11,.72,.95][j];
   arc(g,0,y,radius+1,radius*.62,0,PI,dark,max(3,radius/8));
   arc(g,0,y-1,radius+1,radius*.62,.02,PI-.02,brass,max(1,radius/20));
   for(let a=.07;a<PI;a+=.34)rectangle(g,cos(a)*radius,y+sin(a)*radius*.62,1.8,1.8,light)
  }
  g.beginPath();g.ellipse(0,-h,radius,radius*.62,0,0,TAU);g.fillStyle='#0a2228';g.fill();
  arc(g,0,-h,radius,radius*.62,0,TAU,dark,4);
  arc(g,0,-h,radius,radius*.62,0,TAU,'#bd8545',1.6);
  if(radius>25){
   const m=g.createRadialGradient(-13,-h+4,4,0,-h,radius*.8);m.addColorStop(0,'#69eabd');m.addColorStop(.48,'#12735c');m.addColorStop(1,'#03222b');
   g.beginPath();g.ellipse(0,-h,radius-6,radius*.62-4,0,0,TAU);g.fillStyle=m;g.fill();
   for(let j=0;j<22;j++){
    const a=j*TAU/22;rectangle(g,cos(a)*(radius-3),-h+sin(a)*(radius*.62-2),2,1.5,'#bda98a')
   }
   for(let j=0;j<3;j++){
    let x=-radius*.62+j*8,y=radius*.56;
    rectangle(g,x,y-h,3,h,dark);rectangle(g,x,y-h,1,h,'#fda854');
    for(let m=3;m<h;m+=7)rectangle(g,x,y-h+m,10,1.4,brass)
   }
  }else{
   rectangle(g,-radius+3,-h-2,radius*2-6,4,'#a0744e');
   pts(g,[[-4,-9],[0,-16],[4,-9]],'#f8c244');
  }
  hulls.set(id,n);return n;
 }
 for(const name of ['tank','pipe','drum','barrel','barrier']){
  const old=Q4_DRAW[name];if(!old)continue;
  Q4_DRAW[name]=function(b,t){
   if(!effects())return old.apply(this,arguments);
   const {x,y,w,d,h}=b,[u,v]=pr(x+w*.5,y+d*.5);
   if(name==='pipe'||name==='barrier'){
    const {block}=mesh(ctx,pr(x,y));
    const m=clad(4,'#181a2da9','#00081896');
    block(0,0,0,w,d,h,m,m,m);
    for(const f of [1,w-8])block(f,-1,0,6,d+3,h+2,dark,brass,'#d48838');
    for(let a=11;a<w-12;a+=11)block(a,d,h*.54,6,1,6,dark,'#e0a659','#e1af73');
    return
   }
   const tank=name==='tank',radius=tank?w*.5-4:12;
   const n=cistern(radius,h,name==='drum');
   ctx.drawImage(n,u-radius-10,v-radius*.65-h-9,n.width*.5,n.height*.5);
   if(tank){
    t=still()?0:t;
    glow(ctx,u-9,v-h,71,51,'#03fed4',.21);
    for(let i=0;i<3;i++){
     const f=(t*.41+i/3)%1;
     arc(ctx,u-14,v-h+2,29*f+1,13*f+1,.2,4.92,'rgba(175,255,225,'+(1-f)*.83+')',1.4)
    }
    label(x+w*.54,y+d-4,21,'BỂ LẮNG','#b2ffdd',10)
   }
  }
 }
 // Keep the native exit only for old rooms without a mission plan.
 const native=drawGate25;
 drawGate25=function(t){
  if(G.Q16Gates&&live())return G.Q16Gates.battle(t,still());
  return native.apply(this,arguments)
 };
 // One shared light sample for the lens and the glow. Keep the actor band
 // native. Never read pixels back from the main canvas.
 let cache,focus,room,anchor,occluded,lastDraw=0,late=0,lean=false,weight=1;
 function begin(){
  if(!live()||!ctx.canvas||mode!=='play'){focus=null;return}
  const [x,y]=pr(player.x,player.y,player.z||0);
  if(room!==Q4.R){room=Q4.R;anchor=y-44}
  const pose=G.Q59FX?.pose?.(active);
  const charge=boss&&!boss.dead&&boss.awake&&(boss.action==='warn'||boss.st==='act');
  const burst=pose&&['ult','skill'].includes(pose.kind)?Math.sin(cap(pose.age/pose.duration)*PI):0;
  const quiet=still();
  let target=y-42,power=quiet?0:burst;
  if(!quiet&&charge){
   const [u,v]=pr(boss.x,boss.y,boss.z||0);
   if(u>0&&u<VW&&v>20&&v<VH){target+=clamp(v-66-target,-70,70)*.81;power=max(power,.64)}
  }
  if(quiet||abs(anchor-target)>116)anchor=target;
  else anchor+=(target-anchor)*min(1,(G.Q4J?.state?.dt||.016)*9);
  occluded=buildings.some(b=>G.Q802Quay?.occludes(b));
  focus={x,y,center:anchor,power};
 }
 const act=actor57;
 actor57=function(i,o,t,q,pose,h,moving,alpha,isPlayer){
  if(!isPlayer||!focus)return act.apply(this,arguments);
  const [x,y]=q;
  // A backlight for a lead passing behind a wall, without a second pose.
  if(occluded){
   ctx.save();ctx.globalCompositeOperation='lighter';glow(ctx,x,y-35,43,62,'#ffa543',.52);ctx.restore()
  }
  return act.apply(this,arguments);
 };
 function expose(y,center,power){
  // Ease out the two post effects together on sustained missed frames.
  // Keep native resolution, materials, lights and combat effects throughout.
  const now=performance.now(),span=now-lastDraw;lastDraw=now;
  if(span>0&&span<1000){
   if(span>22)late=min(12,late+1);else if(span<18.5)late=max(0,late-.2);
   if(late>=8)lean=true;else if(late<=1)lean=false;
  }
  weight=cap(weight+(lean?-.25:.125));
  if(!weight||enemies.length>9||still())return;
  const w=Math.ceil(VW/4),h=Math.ceil(VH/4);
  if(cache?.width!==w||cache?.height!==h)cache=canvas(w,h);
  const c=cache.getContext('2d');
  c.globalCompositeOperation='copy';c.imageSmoothingEnabled=true;
  c.drawImage(ctx.canvas,0,0,w,h);
  G.Q94Ward?.meter?.(cache,weight);
  if(enemies.length>8)return;
  const top=Math.floor(max(0,min(y-131,center-91+power*21,VH*.36))*h/VH);
  const bottom=Math.ceil(min(VH,max(y+82,center+135-power*33,VH*.65))*h/VH);
  // Both edges fade out completely before reaching combatants.
  const m=c.createLinearGradient(0,0,0,h);
  m.addColorStop(0,'#000');m.addColorStop(.55*top/h,'#0006');m.addColorStop(top/h,'#0000');
  m.addColorStop(bottom/h,'#0000');m.addColorStop(.55+.45*bottom/h,'#0005');m.addColorStop(1,'#000');
  c.globalCompositeOperation='destination-in';c.fillStyle=m;c.fillRect(0,0,w,h);
  ctx.save();ctx.imageSmoothingEnabled=true;
  const k=ctx.globalAlpha*weight;
  if(top>=8){
   ctx.globalAlpha=k*(.71+.26*power);
   ctx.drawImage(cache,0,0,w,top,0,0,VW,top*VH/h)
  }
  if(h-bottom>=8){
   ctx.globalAlpha=k*(.89+.09*power);
   ctx.drawImage(cache,0,bottom,w,h-bottom,0,bottom*VH/h,VW,(h-bottom)*VH/h)
  }
  ctx.restore()
 }
 function finish(t){
  if(!focus||!live())return;
  const {x,y,center,power}=focus;
  expose(y,center,power);
  ctx.save();ctx.globalCompositeOperation='lighter';
  if(power>0)glow(ctx,x,y-32,130,109,active===0?'#ff8c30':active===2?'#4bbaff':'#d4c36b',.115*power);
  if(!still()&&enemies.length<7){
   const tone=stage?'#54fbd9':'#ffbd62';
   for(let i=0;i<23;i++){
    const z=hash(i,28),a=hash(i,71)*VW+sin(i+t*.45)*14-ixCam*.09,b=(hash(i,69)*VH-t*(3+5*z)+VH*10-iyCam*.15)%VH;
    const u=(a+VW)%VW,opacity=.37+.32*sin(t*1.7+i);
    if(abs(u-x)<64&&abs(b-y)<106)continue;
    if(i%4===0)glow(ctx,u,b,5+z*8,5+z*8,tone,opacity*.6);
    ctx.globalAlpha=opacity;rectangle(ctx,u,b,1+z*1.7,1+z*1.7,tone);ctx.globalAlpha=1
   }
  }
  ctx.restore()
 }
 G.Q90Lens=Object.freeze({begin,finish,behind,cover})
})();
