// QUẬN 444 · Remaster 10. Clothing follows the existing NB3 gait clock.
// Use a single distance clock and keep planted contacts separate from strides.
(()=>{
 'use strict';
 const G=globalThis,S=G.Q444Skins,R=G.Q73Rig;
 if(!G.V10Preview||!R||!S||!G.nb3Pose||G.V10Motion)return;
 const tau=Math.PI*2,cap=x=>Math.max(0,Math.min(1,x)),ease=x=>(x=cap(x),x*x*(3-2*x));
 const cache=new Map(),limit=G.matchMedia?.('(pointer: coarse)')?.matches?6:10;
 // Markings on the unmirrored, idle costume at 200 units. Measurements are
 // relative to the existing foot origin. Hip Y, seam, hips, knees, ankles,
 // trouser half-width, outer edges under hanging ornaments, sleeve pivot.
 const plain=[127,0,-11,13,-15,16,-17,17,14,-33,38,[-24,80,11,140]],
       shell=[137,0,-12,13,-17,16,-20,15,13,-33,36,[-25,96,10,151]],
       camera=[133,-6,-21,10,-35,19,-46,22,17,-62,39],
       archer=[124,-4,-15,8,-25,14,-28,16,14,-44,34],
       fairy=[139,-1,-14,10,-24,15,-29,13,11,-39,30],
       shade=[128,-1,-13,13,-21,13,-21,15,17,-43,42],
       wraith=[131,-4,-18,8,-29,12,-28,13,18,-48,40];
 const marks={
  'hac-hoa':[plain,shell],
  'hip-hop':[[127,-7,-18,9,-24,12,-27,14,17,-44,40,[-27,80,12,142]],
             [140,-6,-18,8,-24,15,-27,14,17,-46,38,[-33,94,13,157]]],
  'qua-tai':[[125,-2,-13,11,-18,14,-22,15,14,-36,41,[-32,79,10,141]],
             [139,-7,-20,8,-23,11,-25,13,14,-40,34,[-36,97,12,150]]],
  'anh-hung':[plain,[135,-3,-13,9,-16,11,-21,9,11,-32,34,[-26,94,10,148]]],
  'ben-cang':[[126,1,-11,14,-15,18,-15,19,14,-29,44,[-24,86,11,146]],
              [135,-3,-16,9,-22,11,-27,13,13,-42,34,[-40,101,10,154]]],
  'thien-menh-anh-hung':[[119,-3,-14,10,-18,14,-19,20,14,-33,45,[-29,83,10,138]],shell],
  'khong-ngay-tro-ve':[[119,-1,-14,12,-17,15,-19,17,15,-32,46,[-27,84,12,140]],
                       [133,-3,-18,10,-22,14,-30,16,13,-43,40,[-37,108,14,166]]],
  'bao-luc-va-nghe-thuat':[[120,0,-12,13,-17,17,-19,19,15,-33,45,[-27,87,10,140]],
                          [132,4,-12,18,-16,24,-23,26,15,-45,57,[-48,107,18,177]]],
  'xuan-ve':[[135,-5,-18,9,-22,13,-24,13,14,-39,34,[-28,88,13,144]],
             [139,-4,-15,9,-18,14,-18,15,13,-32,42,[-27,99,12,157]]],
  'dung-may':[camera,[131,-6,-22,11,-39,17,-52,18,15,-70,53]],
  'dung-hao':[camera,[138,-8,-20,7,-34,13,-49,16,15,-63,44]],
  'dung-long':[camera,[137,3,-14,22,-23,28,-37,33,14,-54,59]],
  'linh-bang':[archer,fairy],'linh-hoa':[archer,[134,9,-3,22,-13,27,-18,24,12,-32,44]],
  'linh-hoang':[archer,fairy],'linh-loi':[archer,fairy],'trang-non':[archer,fairy],
  'thien-dieu-xuan-ve':[[131,-2,-13,9,-18,15,-20,12,14,-35,43]],
  'en-sieu-thanh':[[125,-5,-17,6,-21,12,-24,11,13,-36,36]],
  'tiet-thanh-minh':[[139,-4,-16,8,-20,10,-22,10,13,-36,38]],
  'bach-kim':[shade,wraith]
 };
 const guests=G.Q72Art?.rig,ghost=G.QGhost?.rig;
 function polygon(c,a){
  c.beginPath();c.moveTo(a[0],a[1]);
  for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);
  c.closePath();
 }
 function sheet(w,h){
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;return cv;
 }
 function prepare(i,id,evo,m){
  const key=i+'/'+id+'/'+Number(evo);
  if(cache.has(key)){
   const hit=cache.get(key);cache.delete(key);cache.set(key,hit);return hit;
  }
  const cv=sheet(320,232),c=cv.getContext('2d');
  cv.v10Inked=i!==5;
  c.translate(160,28);
  let ok;
  if(i<3)ok=i?S.linInk(c,id,evo,0,0,200,200,1,1,Infinity,0):S.ink(c,id,evo,0,0,200,200,1,1,0);
  else{
   if(i===5&&evo){
    const im=G.QGhost.skinSet(id)?.evolve;
    if(!im?.naturalWidth)return;
   }
   if(i===3&&id==='en-sieu-thanh'&&!G.Q995Jet?.ready?.())return;
   if(i<5&&id!=='en-sieu-thanh'&&!G.Q444Spring?.ready(i))return;
   c.save();c.translate(0,200);
   ok=(i===5?ghost:guests)?.(c,{i,skin:id,evo,move:'idle',height:200,still:true,time:0});
   c.restore();
  }
  if(!ok)return;
  const [y,seam,,,,,,,w,left,right,sleeve]=m,l=left-(i===2?3:7),r=right+(i===2?3:10),k=Math.round((y+186)*.5)+3;
  function cut(a){
   const xs=a.filter((_,j)=>!(j%2)),ys=a.filter((_,j)=>j%2);
   const x=Math.floor(Math.min(...xs)),y=Math.floor(Math.min(...ys));
   const piece=sheet(Math.ceil(Math.max(...xs))-x,Math.ceil(Math.max(...ys))-y),g=piece.getContext('2d');
   piece.v10Inked=i!==5;
   g.translate(-x,-y);polygon(g,a);g.clip();g.drawImage(cv,-160,-28);
   return {cv:piece,x,y};
  }
  let arm;
  if(sleeve){
   const [x,b,d,end]=sleeve;
   const bend=Math.round((end-b)*.48)+b;
   arm={upper:cut([x-d,b-5,x+d,b-5,x+d+1,bend+5,x-d-1,bend+5]),
        lower:cut([x-d-1,bend-5,x+d+1,bend-5,x+d+2,end,x-d-2,end]),bend};
   // Remove the original fist before sampling trouser folds beneath it.
   c.clearRect(x-d-2,b+13,2*d+4,end-b-12);
   if(id==='qua-tai'||id==='bao-luc-va-nghe-thuat'){
    c.clearRect(-160,b+17,160+x-d+1,end-b-10);
   }
  }
  const limbs=[];
  for(let j=0;j<2;j++){
   const x=m[2+j],u=m[4+j],a=m[6+j],lo=j?seam:l,hi=j?r:seam;
   const L=(x,d=w)=>Math.max(lo,x-d),H=(x,d=w)=>Math.min(hi,x+d);
   limbs.push({
    thigh:cut([L(x),y-3,H(x),y-3,H(u),k+8,L(u),k+8]),
    shin:cut([L(u),k-7,H(u),k-7,H(a),188,L(a),188]),
    shoe:cut([L(a,w+2),177,H(a,w+3),177,hi,202,lo,202])
   });
  }
  // Retain the cloak, quiver and bow on either side of the moving legs.
  polygon(c,[Math.max(l,m[2]-w),y+7,Math.min(r,m[3]+w),y+7,r,k+12,r,205,l,205,l,k+12]);
  if(i===1)c.clearRect(-160,y+13,320,65);
  if(i===5||i===1||i===0&&id!=='hac-hoa'&&id!=='anh-hung'&&id!=='xuan-ve')c.clearRect(-160,177,320,28);
  else c.clearRect(l,177,r-l,28);
  c.fillStyle='#000';c.globalCompositeOperation='destination-out';c.fill();
  const rec={body:cv,limbs,arm,k};
  if(cache.size>=limit){
   const old=cache.keys().next().value,p=cache.get(old);
   for(const tile of [p.body,p.arm?.upper.cv,p.arm?.lower.cv,...p.limbs.flatMap(o=>[o.thigh.cv,o.shin.cv,o.shoe.cv])]){
    if(tile)tile.width=tile.height=0;
   }
   cache.delete(old);
  }
  cache.set(key,rec);return rec;
 }
 function bone(c,p,x,y,u,v,X,Y,U,V){
  const dx=u-x,dy=v-y,dx2=U-X,dy2=V-Y,d=dx*dx+dy*dy,e=1/Math.sqrt(d*(dx2*dx2+dy2*dy2)||1);
  c.save();c.transform(dx2*dx/d+dy2*dy*e,dy2*dx/d-dx2*dy*e,dx2*dy/d-dy2*dx*e,dy2*dy/d+dx2*dx*e,X,Y);
  c.drawImage(p.cv,p.x-x,p.y-y);c.restore();
 }
 // 10.20. One stride from near heel to near heel. Stance has linear world
 // displacement. Return arcs meet that velocity at both ends; they do not
 // pause when the looping phase crosses zero.
 const lerp=(a,b,t)=>a+(b-a)*t,kick=(a,b,t)=>ease((t-a)/(b-a));
 const gait={
  // ground time, peak heel lift, toe pitch, then [phase, x, dx, lift, pitch]
  run:{plant:.325,rise:47,angle:1.04,swing:[
   [.325,-.5,-1/.325,0,.52],[.448,-.925,-1.07,.43,.98],
   [.552,-.783,3.68,.94,1],[.706,-.11,4.48,1,.48],
   [.813,.373,3.63,.76,.01],[.927,.602,0,.37,-.16],[1,.5,-1/.325,0,-.145]
  ]},
  walk:{plant:.56,rise:12,angle:.56,swing:[
   [.56,-.5,-1/.56,0,.76],[.613,-.565,0,.4,.94],
   [.75,-.211,4.39,1,.42],[.899,.423,3.26,.58,-.19],
   [.966,.534,0,.27,-.34],[1,.5,-1/.56,0,-.32]
  ]}
 };
 const weights=[1,.83,.82,1.05,.68,.83];
 const lean=[.16,.103,.1,.19,.068,.107];
 function pose(m){
  if(G.Q4J?.state?.reduce)return;
  const run=m.move==='run',walk=m.move==='walk';
  if(!run&&!walk)m.run=0;
  if((run||walk)&&m.run){
   const w=m.i??0,r=m.run,step=m.phase*2*tau;
   const load=Math.cos(step-1.41),pitch=Math.sin(step-.68);
   const weight=(weights[w]??1)*(m.evo&&w===0?1.05:1);
   // Lowest pelvis follows impact by a tenth of a stride. At a walk the
   // pelvis instead rises above the support leg as the free foot passes.
   m.axis=r*(3+1.65*pitch);
   m.sink=r*(walk?5.5+weight*4.2*Math.cos(step-.5):
      6+weight*(12.4*load+1.4*Math.sin(2*step-1.2)));
   m.tilt=r*((lean[w]??.145)+(walk?.011:.024)*pitch)*(walk?.42:1);
   m.striding=true;
  }else if(m.move==='attack'){
   const k=m.k;
   m.planted=true;
   m.snap=kick(.18,.35,k)*(1-kick(.45,.83,k));
   m.wind=kick(0,.17,k)*(1-kick(.17,.35,k));
   m.settle=kick(.45,.72,k)*(1-kick(.72,1,k));
   m.act=.47+.53*kick(0,.18,k)*(1-kick(.75,1,k));
   const force=m.i?-.25:m.step===2?.77:1;
   m.axis=(-12*m.wind+(m.step===1?26:20)*m.snap)*force;
   m.tilt=.052-.119*m.wind+force*(m.step===2?-.079:.15)*m.snap;
   m.sink=6+(m.step===2?17:8)*m.wind+(m.step===2?-8:6)*m.snap+4*m.settle;
   m.stance=.64;
  }
 }
 function stepFoot(m,j,hy,heel,tip,thick){
  const side=j?1:-1,walk=m.move==='walk',g=walk?gait.walk:gait.run;
  const r=cap(m.run),q=(m.phase+.5*j)%1,cycle=q/g.plant;
  const distance=400*(m.stride??(walk?.22:.34));
  let xFoot=.5-cycle,lift=0;
  let pitch=walk?-.32+.32*kick(0,.24,cycle)+.76*kick(.69,1,cycle):
                 -.145+.145*kick(0,.28,cycle)+.52*kick(.56,1,cycle);
  if(q>g.plant){
   const s=g.swing;
   let k=1;while(k<s.length-1&&q>s[k][0])k++;
   const a=s[k-1],b=s[k],len=b[0]-a[0],u=(q-a[0])/len,v=1-u;
   const t=u*u*(3-2*u);
   xFoot=lerp(a[1],b[1],t)+u*v*len*(a[2]*v-b[2]*u);
   lift=g.rise*lerp(a[3],b[3],u);
   pitch=lerp(a[4],b[4],u);
  }
  // Roll about the loaded end of the tread. Hold its floor point until
  // release, then recover under the hips. The cloth of long coats hides
  // the upper thigh, so solve the hidden joint too.
  const hipY=Math.min(hy,285),rest=400-thick-hipY;
  const gaitWeight=m.i===4?.82:m.i===1?.94:1;
  const roll=g.angle*r*pitch,pivot=roll<0?-heel:tip;
  const C=Math.cos(roll),S=Math.sin(roll);
  const x=m.axis+side*(17-7*r)+r*(walk?4.7:9.6)*Math.cos(q*tau+.56);
  const y=hipY+m.sink;
  let X=lerp(side*33,xFoot*distance+side*4,r)+pivot*(1-C)+thick*S;
  let Y=400-thick*C-pivot*S-r*lift*gaitWeight;
  // Protect the short trouser legs from overreaching during flight.
  const free=kick(0,9,lift)*r,d=Math.hypot(X-x,Y-y)||1;
  if(free&&d>1.107*rest){
   const w=lerp(1,1.107*rest/d,free);
   X=x+(X-x)*w;Y=y+(Y-y)*w;
  }
  const dx=X-x,dy=Y-y,L=Math.max(1,Math.hypot(dx,dy));
  const soft=(rest*rest*1.046-L*L)*.25;
  const bend=Math.min(.463*rest,Math.sqrt(27+.5*(soft+Math.sqrt(soft*soft+27000))));
  // Positive (dy,-dx) always bends the knee forward, even in a mirror.
  const midX=x+dx*.51+dy/L*bend,midY=y+dy*.51-dx/L*bend;
  return [x,y,midX,midY,X,Y,roll];
 }
 function brace(m,j,hy,thick){
  const side=j?1:-1, x=m.axis+side*19, y=hy+m.sink;
  const X=side*(m.i?49:61),Y=400-thick;
  const knee=(x+X)/2+(j?21:5)+m.wind*8+m.snap*(j?8:1);
  return [x,y,knee,(y+Y)*.5-(X-x)*.14,X,Y,0];
 }
 function armPose(m,j,cx,sy){
  const side=j?1:-1, sx=cx+side*44;
  if(m.striding){
   const walk=m.move==='walk',r=m.run,q=tau*(m.phase+j*.5);
   const pump=Math.cos(q+.34),lag=Math.cos(q-.11);
   const force=(m.evo?.92:1)*r;
   // At near heel strike the near elbow is behind the jacket. Let the
   // hand turn over later instead of translating the whole sleeve.
   const x=sx-(j?.06:.21)*pump*force*(walk?26:56);
   const shoulder=force*((walk?.17:.32)+(walk?.48:.887)*pump-(m.tilt||0));
   const a=x-53*Math.sin(shoulder),b=sy+53*Math.cos(shoulder);
   const forearm=.18+force*((walk?.38:1.11)-(walk?.42:.61)*lag);
   return [x,sy,a,b,a+44*Math.sin(forearm),b+44*Math.cos(forearm)];
  }
  const front=m.step===1?0:1, striking=j===front;
  const wind=m.wind,snap=m.snap,rise=m.step===2;
  const x=sx+(striking?(j?8:48)*snap-11*wind:-12*snap);
  // Both fists guard the rib cage. Only the striking arm opens at contact.
  const a=x+(j?8:1)-(striking?24*wind:14*snap),b=sy+51;
  const A=a+38+(striking?-14*wind:0), B=sy+9+(striking?wind*23:12*snap);
  if(!striking)return [x,sy,a,b,A,B];
  return [x,sy,lerp(a,x+(rise?51:60),snap),lerp(b,sy+(rise?1:8),snap),
      lerp(A,x+(rise?78:117),snap),lerp(B,sy+(rise?-56:-8),snap)];
 }
 const runs=o=>o&&(o.move==='walk'||o.move==='run')&&!o.still&&!G.Q4J?.state?.reduce;
 // Authored contact drawings keep both hands on the bow/camera and prevent
 // a second procedural sleeve appearing on top of the painted fist.
 function strike(c,o,h){
  const {i,evo,skin:id,step=0,alpha=1,face=1,time=0}=o;
  if(i>2||id==='original'||o.still||G.Q4J?.state?.reduce)return false;
  const k=cap(o.progress??o.p??0);
  const contact=kick(.18,.35,k)*(1-kick(.45,.83,k));
  const load=kick(0,.17,k)*(1-kick(.17,.35,k));
  const ink=k>=.325&&k<.68, ready=i===0&&!evo&&k>=.08&&k<.82;
  const frame=ink?(i?3:evo?2:step===2?8:7):ready?2:0;
  const shift=((i?-.028:.052)*contact-.035*load)*h;
  c.save();
  try{
   c.globalAlpha*=alpha;c.scale(face,1);c.translate(shift,0);
   c.rotate(-.048*load+(i?-.029:.044)*contact);
   c.scale(1,1-.034*load-.012*contact);
   return i?S.linInk(c,id,!!evo,frame,0,0,h,1,1,Infinity,time):S.ink(c,id,!!evo,frame,0,0,h,1,1,time);
  }finally{c.restore()}
 }
 function draw(c,o){
  if(!o)return false;
  o=G.Q16FX?.poseInput?.(o)||o;
  o=G.Q20Clock?.sample(o)||o;
  if(G.Q16Skins?.draw(c,o))return true;
  if(o.i>=3&&G.Q16Cast?.draw(c,o))return true;
  const {i,evo=false,skin:id,face=1,alpha=1,time=0}=o;
  const h=o.height||(i===0?S.duyHeight(evo,id):evo?[84,84,82,51,84,86][i]:[75,70,72,75,78,75][i]);
  if(o.move==='attack')return strike(c,o,h);
  if(!runs(o))return false;
  const m=i===5&&id==='original'?(evo?wraith:shade):marks[id]?.[+!!evo];
  if(!m)return false;
  const p=prepare(i,id,!!evo,m);if(!p)return false;
  const y=m[0],width=m[8],center=(m[2]+m[3])*.5;
  const motion={i,evo,stride:o.stride,move:o.move,phase:((o.cycle||0)%1+1)%1,run:cap(o.run??1),travel:(o.span||h*.96)*416/h};
  if(!motion.run)return false;
  pose(motion);
  const {tilt:lean,axis,run:r}=motion,sink=motion.sink/2;
  c.save();
  try{
   c.globalAlpha*=alpha;c.imageSmoothingEnabled=true;
   c.scale(face*h/200,h/200);
   c.translate(0,-200-(i===2&&evo?9+3.5*Math.sin(time*5.4):0));
   for(let j=1;j>=0;j--){
    const src=m[2+j],mid=m[4+j],ankle=m[6+j],piece=p.limbs[j];
    const points=stepFoot(motion,j,y*2,25,38,28);
    const x=lerp(src,center+points[0]/2,r),Y=y+sink;
    const X=lerp(ankle,points[4]/2,r),F=points[5]/2,roll=points[6];
    const u=lerp(mid,points[2]/2,r),v=lerp(p.k,points[3]/2,r);
    c.strokeStyle=i===2?'#241d32':'#241c1a';c.lineCap='round';c.lineJoin='round';c.lineWidth=width*1.16;
    c.beginPath();c.moveTo(x,Y);c.lineTo(u,v);c.lineTo(X,F);c.stroke();
    bone(c,piece.thigh,src,y,mid,p.k,x,Y,u,v);
    bone(c,piece.shin,mid,p.k,ankle,186,u,v,X,F);
    const b=p.limbs[1].shoe;
    c.save();c.translate(X,F);c.rotate(roll);c.drawImage(b.cv,b.x-m[7],b.y-186);c.restore();
   }
   c.translate(center+axis/2,y+sink);c.rotate(lean);
   c.translate(-center,-y);
   c.drawImage(p.body,-160,-28);
   if(p.arm){
    const [sx,sy]=m[11],a=p.arm;
    const [x,b,u,v,X,F]=armPose(motion,0,2*sx+44,2*sy).map(z=>z/2);
    c.lineWidth=1.55*m[11][2];c.strokeStyle='#2c211e';c.beginPath();
    c.moveTo(sx,sy);c.lineTo(x,b);c.lineTo(u,v);c.lineTo(X,F);c.stroke();
    bone(c,a.upper,sx,sy,sx,a.bend,x,b,u,v);
    bone(c,a.lower,sx,a.bend,sx,m[11][3]-6,u,v,X,F);
   }
   return true;
  }finally{c.restore()}
 }
 // Resolve the outfit at draw time, including temporary arena opponents.
 // The main actor continues to own distance, direction, timing and collisions.
 const render=R.render,original=R.draw;
 R.render=function(c,o,q,a){
  const {i,evo,g,t,attack,dash,called,fx,isPlayer,assist}=a;
  const skin=i===0?S.current:i===1?S.currentDung:S.currentLinh;
  if(i<3&&skin!=='original'&&(attack||g.stride)&&!dash&&!called&&!(fx&&['skill','support','ult','evolve'].includes(fx.kind))&&!g.air&&!assist&&
      !(isPlayer&&t-g.hurt<.29)&&!(t-g.land<.17)){
   const timing=a.timing;
   let progress=a.stroke||0;
   if(attack&&timing){
    if(timing.windup!=null)progress=.31*timing.windup;
    else if(o.attack>0&&timing.duration>timing.startup)progress=.35+.65*cap(1-o.attack/(timing.duration-timing.startup));
   }
   const opt={actor20:o,i,evo,skin,step:a.step,progress,move:attack?'attack':g.fast?'run':'walk',time:G.Q4J?.state?.clock??t,
    face:a.face,span:g.span,cycle:(g.cycle+.75)%1,run:g.stride,alpha:a.alpha};
   c.save();c.translate(q[0],q[1]);
   try{
    // Our source canvas has already passed the V10Cast costume palette.
    if(G.Q76Light?G.Q76Light(c,target=>draw(target,opt),opt,isPlayer):draw(c,opt))return true;
   }finally{c.restore()}
  }
  return render.apply(this,arguments);
 };
 R.draw=function(c,o){
  o=G.Q16FX?.poseInput?.(o)||o;
  o=G.Q20Clock?.sample(o)||o;
  if(G.Q16Skins?.draw(c,o))return true;
  if(o.i>=3&&G.Q16Cast?.draw(c,o))return true;
  if(o.i===5)return other(c,o,5)||ghost?.(c,plant(o))||false;
  if(o.i<3&&o.skin&&o.skin!=='original'&&draw(c,o))return true;
  return original.call(this,c,o);
 };
 if(G.Duy24){
  const paint=G.Duy24.paint;
  G.Duy24.paint=function(c,o){
   if(o.skin&&o.skin!=='original'&&(runs(o)||o.move==='attack')&&draw(c,{...o,i:0}))return true;
   return paint.apply(this,arguments);
  };
 }
 function other(c,o,i){
  if(!runs(o)||(i!==5&&o.evo))return false;
  const skin=o.skin??(i===5?S.currentDacol:S.currentGuest(i));
  return draw(c,{...o,i,skin});
 }
 const plant=o=>o?.move==='attack'?{...o,run:0,moving:false,sprint:0,lean:0}:o;
 if(guests)G.Q72Art.rig=function(c,o){
  o=plant(o);
  return other(c,o,o.i)||guests.call(this,c,o);
 };
 if(G.Q76Light){
  const light=G.Q76Light;
  G.Q76Light=Object.assign(function(c,paint,o,lead){
   const i=o?.i??5;
   if(i>=3&&o?.move==="attack")return light(c,paint,plant(o),lead);
   if(i>=3&&runs(o))return light(c,(target,opt)=>other(target,opt,i)||paint(target,opt),o,lead);
   return light.apply(this,arguments);
  },light);
 }
 G.V10Motion=Object.freeze({draw,pose,stepFoot,brace,armPose});
})();
