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
 // Cửa van 444. Cache the ironwork and the light it casts as two variants.
 // Both use the original exit position, trigger radius and readiness check.
 const native=drawGate25,sluices=[];
 function sluice(on){
  if(sluices[+on])return sluices[+on];
  const n=canvas(560,566),g=n.getContext('2d');
  g.scale(2,2);g.translate(140,177);
  const ink='#080e16',petrol='#152727',ore='#865030',leaf='#13352b',gold='#dda055';
  const neon=on?'#1dffd0':'#ff4529',rim=on?'#acffdc':'#ffb156',spill=on?'#039b78':'#962122';
  const box=(x,y,w,h,c)=>rectangle(g,x,y,w,h,c);
  const poly=(ps,c,w=0)=>pts(g,ps,c,w);
  const grad=(x,y,u,v,...cs)=>{
   const h=g.createLinearGradient(x,y,u,v);
   cs.forEach((c,i)=>h.addColorStop(i/(cs.length-1),c));return h
  };
  const radial=(x,y,r,...cs)=>{
   const h=g.createRadialGradient(x,y,0,x,y,r);
   cs.forEach((c,i)=>h.addColorStop(i/(cs.length-1),c));return h
  };
  const bronze=grad(-52,-43,42,60,'#845435','#edbb6a','#45291d','#805237','#df9642','#291922');
  const disc=(r,c)=>{g.beginPath();g.arc(0,0,r,0,TAU);g.fillStyle=c;g.fill()};
  const loop=(r,c,w=1,a=0,b=TAU)=>arc(g,0,0,r,r,a,b,c,w);
  const pin=(x,y)=>{
   box(x-1,y-1,3,3,ink);box(x-1,y-1,2,2,ore);box(x-1,y-1,1.7,1,gold)
  };
  const crown=(x,y,s)=>{
   g.save();g.translate(x,y);g.scale(s,1);
   for(let i=0;i<10;i++){
    const a=hash(481+x,i),d=hash(i,407+x);
    const u=(i-4)*2.8,v=abs(u)*.53-3,h=3+22*a;
    poly([[u,v],[u+d*8-5,v+h/2],[u+2,v+h]],'#0d211f',1.4);
    for(let j=0;j<h;j+=1.9){
     const t=hash(i*28+j|0,87+x),k=hash(139+x,j*5+i|0);
     const p=u+9*(t-.43),q=v+j-2*t;
     box(p-1,q-1,4.2,4,'#101419ba');
     box(p,q-1,3.4,2.6,k<.31?'#42754e':k<.76?leaf:'#8a904a');
     if(k>.78)box(p+1,q-1,2,1,on?'#82d589':'#b3894e')
    }
   }
   g.restore()
  };
  glow(g,1,3,111,51,'#010516',.84);
  // A fan of wet basalt steps resting on the quay.
  g.save();g.scale(1,.49);g.rotate(.13);
  for(let j=0;j<4;j++){
   const r=69-j*5;
   g.translate(1,-6);
   arc(g,0,5,r,r*.95,0,PI,ink,11);
   disc(r,grad(-r,0,r,0,'#221921','#664337','#a1835c','#4c4440','#191d25'));
   loop(r,'#b09364',1.8,0,PI);
   for(let t=0;t<120;t++){
    const a=hash(t,j)*PI,d=r-6*hash(j,t);
    box(d*cos(a),d*sin(a),1+hash(t,j+12)*4,1.4,t%3?'#130e1954':'#e7ae7038')
   }
   for(let k=0;k<11;k++){
    const a=k*PI/11;poly([[(r-6)*cos(a),(r-6)*sin(a)],[r*cos(a),r*sin(a)]],ink,1.35)
   }
  }
  disc(49,petrol);loop(46,gold,1.5);loop(43,ink,4);loop(43,neon,1.4);
  for(let k=0;k<24;k++){
   const a=k*PI/12;loop(38,k%2?ore:'#584734',4,a,a+.17)
  }
  g.restore();
  glow(g,12,-13,52,13,'#00040d',.88);
  // A double-walled cast-iron opening. Painted in ring space so the
  // fasteners, closed iris and luminous rim share a single tilted axis.
  g.save();g.translate(14,-67);g.transform(.91,.092,0,1,0,0);
  for(let j=12;j>=0;j--){
   g.save();g.translate(j,-j*.46);disc(58,ink);
   loop(57,j%6===0?ore:petrol,2);
   for(let k=0;k<11;k++){
    const a=-PI/2+k*.29;loop(57,'#927046',1.8,a,a+.023)
   }
   g.restore();
  }
  disc(58,bronze);disc(56,ink);
  for(let j=0;j<24;j++){
   const a=j*PI/12,b=a+PI/12-.022;
   loop(52,j%3===1?'#416058':'#343334',7,a,b);
   loop(55,'#bd9158',.85,a,b);loop(49,'#735333',1.3,a,b);
   if(j%3===1)loop(52,neon,2,a+.04,b-.04);
   else pin(cos(a+.12)*52,sin(a+.12)*52)
  }
  loop(46,bronze,3);loop(39,petrol,8);
  for(let k=0;k<48;k++){
   const a=k*TAU/48;loop(41,k%3?ore:gold,4,a,a+.045)
  }
  for(let k=0;k<8;k++){
   g.save();g.rotate(PI*k/4);
   poly([[-6,-63],[6,-63],[5,-47],[0,-44],[-5,-47]],ink);
   poly([[-4,-62],[5,-62],[3,-48],[0,-46],[-3,-48]],grad(-5,0,5,0,ore,gold,'#6d492c',ore,ink));
   box(-3,-58,6,6,petrol);pin(0,-55);g.restore()
  }
  if(on){
   disc(39,radial(6,-5,43,'#001c29','#004941','#007656','#38ffb3','#dafff1'));
   g.save();g.globalCompositeOperation='lighter';
   for(let i=0;i<145;i++){
    const a=i*2.39,r=7+30*hash(i,461);
    const x=r*cos(a),y=r*sin(a);
    box(x,y,i%7?.9:1.6,1.6,i%4?'#2fedb67a':'#abffe7')
   }
   loop(35,'#ecffff',2.4);loop(32,'#78f7ce',1);
   glow(g,0,0,87,100,'#00df95',.34);
   glow(g,0,0,25,25,'#50ffca',.89);
   g.restore()
  }else{
   disc(39,radial(0,0,41,'#7d301b','#30212a','#12161c'));
   for(let j=0;j<12;j++){
    g.save();g.rotate(j*TAU/12);
    const stop=grad(-16,-31,6,-16,'#422b2c','#252a2d','#12121c');
    poly([[0,-38],[18.8,-33],[4,-11],[0,-9],[-5,-11]],stop);
    poly([[-5,-11],[0,-38]],'#976139',1.1);
    poly([[0,-37],[2,-29]],'#f45130',1.6);g.restore();
   }
   loop(36,neon,1.5);disc(17,ink);loop(15,bronze,2);loop(12,'#cc3420',2);
   glow(g,0,0,32,32,'#ff330e',.6)
  }
  loop(38,rim,on?2:1.4);
  // District power seal and corrugated brass crest.
  for(let k=-3;k<=3;k++){
   const h=15-abs(k)*2;
   box(k*5-2.5,-54-h,5,h,ink);box(k*5-2,-53-h,3.5,h,ore);box(k*5-2,-53-h,1.3,h,gold)
  }
  box(-16,-64,32,14,ink);box(-15,-63,30,12,bronze);box(-14,-62,28,10,'#2a2421');
  for(let k=-1;k<=1;k++){
   const x=k*7;
   poly([[x+1,-60],[x-2,-56],[x+3,-56]],'#edc184',1.4);box(x+.15,-60,1.45,7,'#edc184')
  }
  crown(-39,-45,1);crown(36,-48,-1);
  g.restore();
  // Fluted piers and caged sodium lamps cast independent orange pools.
  for(const s of [-1,1]){
   g.save();g.translate(8+57*s,1+s*6);
   const {block}=mesh(g,[0,0]);
   const face=(g,w,h)=>box(0,0,w,h,grad(0,0,w,0,'#2a1f1e','#675240','#402b23','#241b1a'));
   const stone=clad(6,'#26212428','#171215b0');
   block(-14,-8,0,24,18,13,ink,stone,ore);
   block(-11,-8,13,18,16,39,ink,face,'#886447');
   for(let j=-8;j<8;j+=5)block(j,8,13,2,2,37,ink,ore,light);
   for(const h of [7,13,45,51]){
    block(-14,-10,h,24,20,4,ink,'#533e2d','#c78445');
    block(-13,-9,h+3,22,18,1,ink,ore,'#936a43')
   }
   crown(-8*s,-38,s);
   box(-6,-71,12,20,ink);box(-5,-70,10,17,'#9b4921');
   box(-4,-68,8,13,'#ff9b32');box(-3,-67,5,10,'#ffe88e');
   for(const j of [-4,2])box(j,-69,1.6,17,'#53271d');
   box(-8,-71,16,3,ink);box(-7,-71,14,1.3,gold);
   poly([[-7,-71],[0,-78],[7,-71]],ore);box(-1,-80,2,5,gold);
   g.globalCompositeOperation='lighter';
   glow(g,0,-60,35,38,'#ff640d',.67);glow(g,0,-61,11,14,'#ffbe4b',.7);
   glow(g,0,-8,23,29,'#e07a25',.31);g.restore()
  }
  g.globalCompositeOperation='lighter';
  glow(g,12,-60,97,97,spill,on?.49:.20);
  glow(g,-16,24,122,71,spill,on?.32:.14);
  glow(g,5,4,106,48,spill,on?.7:.23);
  glow(g,12,0,50,26,neon,on?.46:.11);
  for(let k=0;k<156;k++){
   const d=hash(k,883),x=(hash(k,96)-.44)*(56-28*d);
   g.globalAlpha=(1-d)*(on?.45:.17);box(x,3+d*84,1+hash(k,27)*14,1.2,k%4?neon:rim)
  }
  return sluices[+on]=n
 }
 drawGate25=function(t){
  if(!effects())return native.apply(this,arguments);
  const {x,y}=EXIT,[u,v]=pr(x,y),final=q4Final(),down=Q4.spec?.down&&!final,ready=!!ldReady();
  const col=ready?'#67ffce':'#ff9861';
  if(still())t=0;
  // Fade a gate in front of an actor, never one behind the actor.
  const behindGate=o=>{
   if(!o||o.dead||o.got||depth(o.x,o.y)>depth(x,y))return false;
   const [a,b]=pr(o.x,o.y,o.z||0);
   return abs(a-u-10)<104&&b>v-156
  };
  const fade=behindGate(player)||behindGate(boss)||enemies.some(behindGate)||summons.some(behindGate)||
   crystals.some(behindGate)||specimens.some(behindGate)||heals.some(behindGate);
  ctx.save();ctx.translate(u,v);ctx.imageSmoothingEnabled=true;
  if(fade)ctx.globalAlpha*=.19;
  ctx.drawImage(sluice(ready),-140,-177,280,283);
  ctx.globalCompositeOperation='lighter';
  glow(ctx,-27,22,124,64,ready?'#07dea3':'#ff6031',ready?.18:.11);
  ctx.globalCompositeOperation='source-over';
  ctx.translate(14,-67);ctx.transform(.91,.092,0,1,0,0);
  if(ready){
   ctx.globalCompositeOperation='lighter';
   for(let i=0;i<6;i++){
    const f=(t*.84+i/6)%1;
    arc(ctx,0,0,9+f*25,11+f*23,t*2.64+i,t*2.64+i+3.4,'#83ffe499',.65+f);
   }
   for(let j=0;j<19;j++){
    const a=j*4.71+t*(.55+hash(j,6)),d=.45+hash(j,33);
    rectangle(ctx,cos(a)*d*40,sin(a)*d*40,j%3?2:3,2,'#b0fffc');
   }
   pts(ctx,[[0,-15],[6,0],[0,15],[-6,0]],'#fffbd4');
  }else pts(ctx,[[0,-8],[5,0],[0,8],[-5,0]],'#ffe497');
  ctx.restore();
  label(x+13,y,161,(final?'CỔNG THOÁT':down?'XUỐNG CỐNG B3':'ẢI '+(Q4.idx+2))+(ready?' · MỞ':' · KHÓA'),col,12)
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
