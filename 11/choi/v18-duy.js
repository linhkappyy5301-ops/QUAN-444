// QUẬN 444 • 10.18. The eight paired source sheets and the hand-painted
// harbour suit. Only the actor's painter changes. No writes to game state.
(()=>{
'use strict';
const G=globalThis,{abs,atan2,sin,cos,PI,min,max,hypot,acos}=Math,TAU=2*PI;
const quiet=G.matchMedia?.('(prefers-reduced-motion: reduce)');
const clamp=t=>max(0,min(1,t)),ease=t=>(t=clamp(t),t*t*(3-2*t));
const beat=(t,a,b,c)=>ease((t-a)/(b-a))*ease((c-t)/(c-b));
const ids=['hac-hoa','hip-hop','qua-tai','anh-hung','ben-cang','thien-menh-anh-hung','khong-ngay-tro-ve','bao-luc-va-nghe-thuat','xuan-ve'];
// Hips, measured independently of the tail, sleeves and hanging lamps.
const hips=[
 [[.53,.58,.52,.54,.55,.53,.52,.49,.51],[.61,.55,.50,.57]],
 [[.53,.58,.52,.54,.55,.53,.52,.49,.51],[.57,.53,.49,.56]],
 [[.53,.58,.52,.54,.55,.53,.52,.49,.51],[.585,.51,.49,.56]],
 [[.53,.58,.52,.54,.55,.53,.52,.49,.51],[.61,.55,.53,.57]],
 [[.54,.58,.52,.54,.55,.53,.52,.49,.51],[.59,.51,.49,.56]],
 [[.53,.45,.49,.48,.50,.44,.55,.44,.49],[.5982,.5408,.4749,.5682]],
 [[.51,.43,.47,.48,.48,.42,.51,.39,.42],[.648,.534,.46,.562]],
 [[.49,.45,.54,.5,.52,.47,.55,.4,.49],[.49,.47,.43,.46]],
 [[.58,.58,.56,.54,.54,.55,.56,.45,.52],[.604,.567,.521,.552]]
];
// x and y are measured from the upper left of each trimmed cel.
const faces=[
 [.625,.224,2.03],[.638,.215,2.03],[.635,.228,2.03],[.642,.226,2.06],
 [.62,.212,1.86],[.681,.222,1.91],[.708,.258,2.1],[.677,.266,1.82],[.668,.221,1.98]
];
const lenses=[
 [[94,28],[96,33],[92,38],[96,36]],[[92,31],[94,35],[94,40],[94,38]],
 [[93,33],[94,37],[89,45],[95,33]],[[94,30],[96,34],[94,38],[96,35]],
 null,[[94,27],[95,28],[94,34],[95,29]],[[81,24],[91,29],[75,37],[80,22]],
 [[96,27],[95,29],[82,30],[83,16]],[[94,27],[95,31],[91,38],[94,34]]
];
const inks=['#c7fe85','#ecff8e','#eaff8b','#b2ff69','#74efff','#ffc64a','#a8ff24','#20ffdf','#ffb5d0'];
const sheets=new Map(),jobs=[];
function base(n,e){return ids[n===4?(e?2:3):n]}
const key=(n,e)=>base(n,e)+(e?'-quai':'-human');
for(let n=0;n<ids.length;n++)for(let e=0;e<=1;e++){
 const tag=key(n,e);
 if(sheets.has(tag))continue;
 const im=new Image();
 im.decoding='async';im.v10Inked=true;
 if(ids[n]!==G.Q444Skins?.current)im.fetchPriority='low';
 sheets.set(tag,im);
 jobs.push(new Promise(done=>{
  im.onload=()=>done(true);im.onerror=()=>done(false);
  im.src='assets/skins/'+tag+'.webp';
 }));
}
const ready=Promise.all(jobs);
const stock=(n,e)=>sheets.get(key(n,e));
const loaded=(n,e)=>!!stock(n,e)?.naturalWidth;
const rects=(n,e)=>G.Q444_SKIN_DATA[base(n,e)][e?'quai':'human'];
const canvas=(w,h)=>{
 const b=document.createElement('canvas');b.width=Math.ceil(w);b.height=Math.ceil(h);b.v10Inked=true;return b
};
// Each hinge retains the native pixels as a separate piece. A lap joint
// underneath the sleeve covers the pivot, even at full recoil.
const cache=new Map();
function crop(g,w,h,pts,x,y,r){
 const path=new Path2D();
 for(let i=0;i<pts.length;i+=2)path[i?'lineTo':'moveTo'](pts[i]*w/100,pts[i+1]*h/100);
 path.closePath();
 const X=pts.filter((_,i)=>!(i%2)),Y=pts.filter((_,i)=>i%2);
 const l=Math.floor(min(...X)*w/100)-2,t=Math.floor(min(...Y)*h/100)-2;
 const cut=canvas(Math.ceil(max(...X)*w/100)-l+2,Math.ceil(max(...Y)*h/100)-t+2);
 const c=cut.getContext('2d');c.save();c.translate(-l,-t);c.clip(path);c.drawImage(g.canvas,0,0);c.restore();
 const u=x*w/100,v=y*h/100;
 g.save();g.clip(path);g.globalCompositeOperation='destination-out';
 g.beginPath();g.rect(0,0,w,h);g.moveTo(u+r*h/100,v);g.arc(u,v,r*h/100,0,TAU);g.fill('evenodd');g.restore();
 return {im:cut,x:u,y:v,l,t};
}
function pivot(c,q,theta,x=q.x,y=q.y){
 c.save();c.translate(x,y);c.rotate(theta);
 c.drawImage(q.im,q.l-q.x,q.t-q.y);c.restore()
}
// Secondary motion in the original idle drawing: mantle, puffer sleeve,
// furnace, cape, scarf, hooked tail, molten wrist and cherry ribbons.
const hems=[
 [33,62,6,[0,55,29,51,33,56,34,72,39,76,38,100,0,100]],
 [27,51,8,[0,42,29,34,44,39,45,55,49,73,30,75,17,69,1,69,0,62]],
 [26,43,4,[0,22,23,29,28,40,24,52,0,56]],
 [36,52,6,[0,38,37,41,38,54,32,58,35,75,41,78,33,100,0,100]],
 null,
 [38,44,6,[0,28,34,32,41,39,37,48,33,53,30,75,0,77]],
 [31,65,6,[0,7,30,7,32,30,27,35,25,50,39,63,32,68,34,80,0,81]],
 [25,49,9,[0,57,17,47,29,41,37,43,37,56,33,59,37,67,42,73,39,79,40,84,30,94,0,95]],
 [34,60,5,[0,50,28,49,34,57,31,64,36,77,40,78,38,100,0,100]]
];
// Per-sheet leg registration for the single beast running cel. The triangle
// hip / knee / ankle is solved against a walking contact arc, independently
// for each foot. Never mirror the helmet, plasma hand or numbered jacket.
const stride=[
 [[49,70,37,77,26,80,15,90],[59,70,69,72,77,90,74,99], [19,71,30,70,46,70,51,64,58,76,48,88,4,100,3,83], [54,61,78,64,106,96,100,101,54,101,57,83,52,76]],
 [[46,70,34,77,22,79,9,88],[55,70,64,75,74,89,67,99], [0,69,23,66,45,60,48,76,40,91,0,100], [48,62,70,65,105,86,101,100,33,100,44,78]],
 [[44,66,32,76,18,81,5,90],[50,66,62,71,70,88,65,99], [0,70,24,69,31,57,46,59,52,74,30,91,0,100], [40,60,57,57,77,67,101,93,100,100,44,100,44,78,37,72]],
 [[50,69,38,76,26,78,18,87],[56,69,68,73,74,89,71,99], [11,68,33,71,46,62,55,67,51,78,40,88,13,96], [48,61,72,66,100,90,100,100,49,100,47,78]],
 null,
 [[51,69,40,75,28,77,18,87],[57,68,70,72,76,89,71,99], [8,70,28,68,43,66,54,60,56,77,40,90,10,98], [45,61,71,64,102,88,100,100,49,100,45,76]],
 [[56,62,43,72,24,78,16,88],[61,63,75,67,83,86,79,98], [10,75,31,68,41,67,53,59,62,62,58,76,30,91,8,99], [45,58,55,53,72,57,80,61,93,76,102,81,100,100,70,100,55,71,44,67]],
 [[45,65,33,74,19,74,6,85],[53,65,64,68,71,87,67,98], [0,64,31,62,43,55,55,65,40,78,30,85,0,95], [38,59,50,54,63,55,68,63,101,88,101,100,44,100,40,75]],
 [[48,70,38,77,24,81,16,90],[56,70,68,76,74,89,72,99], [6,72,32,70,44,64,51,69,55,78,42,88,9,100], [54,64,74,64,101,89,101,100,53,100,53,83,50,74]]
];
stride[4]=stride[2];
function legPiece(g,w,h,q,poly){
 const [x,y,j,k,u,v,l,t]=q;
 const limb=crop(g,w,h,poly,x,y,8);
 // Divide above and below the knee along the thigh/calf bisector.
 const a=atan2((v-y)*h,(u-x)*w);
 const dx=cos(a),dy=sin(a);
 const low=canvas(limb.im.width,limb.im.height),fg=limb.im.getContext('2d');
 const knee=[w*j/100-limb.l,h*k/100-limb.t];
 const border=new Path2D();
 for(let [s,n] of [[-h,-.03*h],[h,-.03*h],[h,h],[-h,h]])border.lineTo(knee[0]-dy*s+dx*n,knee[1]+dx*s+dy*n);
 border.closePath();
 const c=low.getContext('2d');c.clip(border);c.drawImage(limb.im,0,0);
 fg.save();fg.clip(border);fg.globalCompositeOperation='destination-out';
 fg.beginPath();fg.rect(0,0,limb.im.width,limb.im.height);
 fg.moveTo(knee[0]+h*.054,knee[1]);fg.arc(...knee,h*.054,0,TAU);fg.fill('evenodd');fg.restore();
 const shin={...limb,im:low,x:knee[0]+limb.l,y:knee[1]+limb.t};
 return {limb,shin,a:hypot(shin.x-limb.x,shin.y-limb.y),b:hypot(u*w/100-shin.x,v*h/100-shin.y),
  alpha:atan2(shin.y-limb.y,shin.x-limb.x),beta:atan2(v*h/100-shin.y,u*w/100-shin.x)};
}
function cutStamp(n,k,e){
 const id=n*8+k+e*4;
 if(cache.has(id))return cache.get(id);
 const im=stock(n,e),r=rects(n,e)[k],w=r[2],h=r[3],img=canvas(w,h),g=img.getContext('2d');
 if(n===4){
  g.save();g.translate(0,h);G.Q83Port.paint(g,{im,r,k,evo:true,w,h,anchor:0,time:0,still:true});g.restore()
 }else g.drawImage(im,...r,0,0,w,h);
 const set={img,w,h};
 if(k===0||k===2){
  const [x,y,r,pts]=(k===2?rakes:e?hems:cuffs)[n];set.flap=crop(g,w,h,pts,x,y,r)
 }
 if(k===1){
  const [far,near,F,N]=stride[n];
  set.near=legPiece(g,w,h,near,N);set.far=legPiece(g,w,h,far,F)
 }
 if(cache.size>=24)cache.delete(cache.keys().next().value);
 cache.set(id,set);return set
}
// Turning the arm at the shoulder keeps the claw or molten gauntlet
// attached through anticipation, hit stop, overshoot and recovery.
const rakes=[
 [72,60,7,[66,58,74,52,95,55,101,75,101,100,70,100,70,92,74,82,65,67]],
 [67,58,7,[65,54,71,51,92,52,101,75,101,100,73,100,73,83,67,76,62,62]],
 [65,62,6,[63,61,68,54,92,60,101,77,101,100,66,100,68,90,71,80,66,70]],
 [72,63,6,[65,61,74,56,105,57,105,100,69,100,68,87,70,83,67,70]],
 null,
 [70,61,6,[66,60,71,53,105,58,105,100,70,100,69,85,73,80,68,70]],
 [31,53,9,[3,40,20,36,35,43,42,56,36,62,41,80,42,100,0,100,0,67]],
 [27,43,8,[7,37,21,36,29,36,33,47,28,57,28,65,36,76,44,100,0,100,0,62]],
 [71,64,7,[68,61,75,54,102,63,102,100,70,100,69,90,74,81,70,73,67,66]]
];
const cuffs=[
 [25,54,5,[12,50,35,50,40,60,43,66,37,71,13,72]],
 [19,50,5,[0,47,25,47,32,60,35,67,25,72,4,71,0,63]],
 [15,53,5,[0,50,26,50,26,60,32,70,11,73,0,69]],
 [28,54,6,[11,49,37,49,40,65,38,72,11,74]],
 null,
 [24,52,5,[10,46,37,49,37,59,39,66,28,71,14,71]],
 [21,51,6,[0,49,41,48,33,56,35,65,29,71,11,69,0,60]],
 [18,49,5,[2,43,28,43,32,56,31,69,13,69,3,59]],
 [28,52,5,[11,48,40,51,40,63,46,67,34,72,11,72]]
];
// Visible sole profile. The tall boots and four-pronged claws have quite
// different offsets at the ankle. Cache the support contour at first wear.
function sole(q,angle){
 if(!q.outline){
  const {im,x,y,l,t}=q,w=im.width,h=im.height,poly=[];
  let rgba;
  try{rgba=im.getContext('2d').getImageData(0,0,w,h).data}
  catch{q.outline=[0,h+t-y];return h+t-y}
  for(let j=0;j<w;j+=3){
   let i=h-1;
   for(;i>=0&&rgba[4*(w*i+j)+3]<89;i--);
   if(i<0)continue;
   poly.push(j+l-x,i+t-y);
   for(i=0;i<h&&rgba[4*(w*i+j)+3]<89;i++);
   poly.push(j+l-x,i+t-y)
  }
  q.outline=poly
 }
 let low=-Infinity;
 const p=q.outline,a=cos(angle),b=sin(angle);
 for(let i=0;i<p.length;i+=2)low=max(low,p[i]*b+p[i+1]*a);
 return low
}
function leg(c,q,phase,h,depth,floor){
 const {limb,shin,a,b,alpha,beta}=q;
 // Stance is linear against world travel. Swing has a high heel followed by
 // a faster roll towards the floor. Bend the knee only towards the toes.
 const planted=phase<.49,u=planted?phase/.49:(phase-.49)/.51;
 const lift=planted?0:sin(u*PI)*(.092+.057*(1-u))*depth;
 const dx=(planted?1-2*u:2*ease(u)-1)*min((a+b)*.78,h*.252)*depth;
 const dy=floor-limb.y-(lift+.095)*h;
 const dist=max(.01,min(a+b-.005,hypot(dx,dy)));
 const ang=atan2(dy,dx);
 const A=ang-acos(min(1,max(-1,(a*a+dist*dist-b*b)/(2*a*dist))));
 const B=ang+acos(min(1,max(-1,(b*b+dist*dist-a*a)/(2*b*dist))));
 if(c)pivot(c,limb,A-alpha);
 if(c)pivot(c,shin,B-beta,limb.x+a*cos(A),limb.y+a*sin(A));
 return limb.y+a*sin(A)+sole(shin,B-beta)
}
function point(c,x,y,r,color,a){
 const old=c.globalAlpha;c.globalAlpha*=clamp(a);
 c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
 c.globalAlpha*=.23;c.beginPath();c.arc(x,y,r*2,0,TAU);c.fill();c.globalAlpha=old
}
function emitter(c,n,k,w,h,t,m){
 const p=lenses[n]?.[k];
 if(!p)return;
 const phase=.5-.5*cos(t*(n===2?7.4:3.62)+k*1.12),peak=m.pulse||0;
 const x=p[0]*w*.01,y=p[1]*h*.01;
 if(n===5){
  const intensity=.55+.27*phase;
  point(c,x,y-h,h*.021,'#ffb742',intensity);
  point(c,x,y-h,h*.009,'#fff9d3',1);return
 }
 c.save();c.translate(x,y-h);
 if(n===8){
  c.rotate(.27*sin(t*2.7));
  point(c,0,0,h*.009,'#ffe3db',.3+.43*phase);
 }else{
  point(c,0,0,h*((n===6?.009:.011)+phase*.004),inks[n],.32+.41*phase+.38*peak)
 }
 c.restore()
}
function surface(c,n,e,k,m){
 const im=stock(n,e),r=rects(n,e)[k],w=r[2],h=r[3];
 const {t,freeze,action,phase,wind,snap,flow,breath}=m;
 const run=action==='walk'||action==='run';
 if(n===4&&!(e&&k===1&&run&&!freeze)){
  G.Q83Port.paint(c,{im,r,k,evo:!!e,w,h,anchor:0,time:t,still:freeze});
  return;
 }
 c.save();c.translate(0,-h);
 const live=!freeze&&(!k||e&&(k===1&&run||k===2));
 if(live){
  const piece=cutStamp(n,k,e);
  if(k===1){
   const depth=action==='walk'?.66:1,p=(phase+.04)%1;
   const floor=h*(1+m.drop),far=(p+.5)%1;
   const soleY=max(leg(null,piece.far,far,h,depth,floor),leg(null,piece.near,p,h,depth,floor));
   const shift=floor-soleY;
   c.translate(0,shift);m.lampShift=shift;
   leg(c,piece.far,far,h,depth,floor);
   leg(c,piece.near,p,h,depth,floor)
  }
  const arm=piece.flap;
  const swing=sin((2.72+.17*n)*t+.55*n),sway=.11*swing+.05*flow;
  if(k===0&&e&&arm&&n!==1&&n!==7){
   pivot(c,arm,n===6?.19*swing-.24*wind+.28*snap:sway-.19*wind+.12*snap);
  }
  c.drawImage(piece.img,0,0);
  if(arm){
   if(k===2){
    const reach=action==='ult'?1.22:action==='support'?.64:1;
    const recover=ease((m.k-.4)/.37),cross=(m.step%3===2);
    const drag=(1-snap)*(recover?.31*recover:-.56);
    const arc=(drag-.16*wind+.07*(m.pulse||0))*reach*(n===6||n===7?-1:1);
    pivot(c,arm,arc+(cross?.14:0));
   }else if(!e||n===1||n===7)pivot(c,arm,.08*breath+.046*flow-.16*wind+.1*snap)
  }
 }else c.drawImage(im,...r,0,0,w,h);
 c.restore();
 if(e){c.save();c.translate(0,m.lampShift||0);emitter(c,n,k,w,h,t,m);c.restore()}
}
function pose(n,e,o,move,freeze){
 const t=freeze?0:(o.time??G.Q4J?.state?.clock??performance.now()*.001);
 const k=freeze&&o.poseOnly?.385:clamp(o.progress||0);
 const phase=freeze?.22:((o.cycle??t*1.72)%1+1)%1;
 const striding=move==='walk'||move==='run',step=o.step||0;
 const planted=['attack','skill','ult','support'].includes(move);
 const m={i:0,step,k,t,action:move,phase,striding,planted,run:1,
  axis:0,sink:0,tilt:0,hit:move==='hit'?beat(k,-.09,.19,1):0,land:move==='land'?beat(k,-.04,.2,1):0,
  dash:+(move==='dash'||move==='cloak'),air:+(move==='jump'),freeze,wind:0,snap:0,after:0,pulse:0};
 G.Q15Team.choreograph(m,{...o,skinId:ids[n]},move);
 const {hit,land,wind,snap,after}=m;
 let cell=0,x=0,y=0,tilt=0;
 if(striding){
  cell=e?1:[3,4,5,6][Math.floor(4*phase)];
  const step=sin(phase*TAU*2),stride=move==='walk'?.6:1;
  m.drop=(e?.024+.018*step:.018-.018*cos(phase*TAU*2))*stride;
  y=-m.drop;tilt=.023*cos(phase*TAU)*stride;
 }else if(planted){
  const rise=move==='attack'&&step%3===2;
  const follow=move==='attack'?.64:move==='ult'?.81:.74;
  if(e){
   cell=k<.235?0:k<follow?2:0;
   if(rise&&k>.36&&k<.61)cell=3;
   if(move==='support'&&k<.3)cell=0;
  }else cell=k<.085?0:k<.264?2:k<follow?(rise||move==='support'?8:7):k<.86?2:0;
  x=m.axis/475-(e?.018:.01)*wind+.017*snap;
  y=(rise?-.074:0)*snap;
  tilt=.36*m.tilt-.078*wind+.038*after;
 }else if(m.dash){
  const dash=beat(k,-.08,.36,1.04);
  cell=e?1:3;
  x=.055*dash;tilt=.134*dash;y=-.02*dash
 }else if(m.air){
  cell=e?3:1;tilt=.082*sin((k-.5)*PI);y=-.01*sin(k*PI)
 }else if(hit){
  cell=e?0:2;tilt=-.23*hit;x=-.047*hit;y=-.02*hit
 }else if(land){
  cell=land>.22?2:0;
  tilt=.06*land
 }else if(move==='evolve'){
  const rise=beat(k,.04,.39,.85);
  if(k<.28)cell=2;
  y=-rise*.053;tilt=-rise*.064
 }
 m.press=wind*.048+land*.06+hit*.052;
 if(!freeze){
  tilt+=.009*m.flow*(n===6?1.8:1);
  m.press-=m.breath*(e?.011:.007);
 }
 return Object.assign(m,{cell,x,y,angle:tilt})
}
function draw(c,o){
 const n=ids.indexOf(o.skin),e=+!!o.evo;
 if(n<0||!loaded(n,e))return false;
 const frozen=!!(o.still||G.Q4J?.state?.reduce||quiet?.matches);
 const move=frozen&&!o.poseOnly?'idle':o.move||'idle';
 const m=pose(n,e,o,move,frozen);
 const k=m.cell,all=rects(n,e),w=all[k][2],h=all[k][3];
 const size=o.height||(e?75*175/172:75);
 const height=e&&(size===84||size===99)?75*175/172:size;
 const scale=height/all[0][3]*(n===4&&!e?.929:1);
 c.save();
 try{
  c.globalAlpha*=o.alpha??1;c.imageSmoothingEnabled=true;
  c.imageSmoothingQuality='medium';
  c.scale((o.face||o.dx||1)<0?-scale:scale,scale);
  c.translate(h*m.x,h*m.y);c.transform(1,0,-Math.tan(m.angle),1-m.press,0,0);
  c.translate(-w*hips[n][e][k],0);
  surface(c,n,e,k,m);
  return true
 }finally{c.restore()}
}
function portrait(id,evo){
 const n=ids.indexOf(id),e=+!!evo;
 if(n<0||!loaded(n,e))return null;
 const cv=canvas(120,120),c=cv.getContext('2d');
 const [x,y,z]=e?faces[n]:[n===6?.56:.57,n===4?.157:.188,n===4?1.91:2.54];
 const r=rects(n,e)[0],scale=z*120/r[3];
 c.translate(60-x*r[2]*scale,57+(1-y)*r[3]*scale);c.scale(scale,scale);
 surface(c,n,e,0,{t:0,freeze:true});
 return cv
}
G.Q18Tailor=Object.freeze({draw,portrait,ready,parts:Object.freeze({canvas,leg,legPiece,pivot,crop,point}),has:id=>ids.includes(id),loaded:(id,e)=>loaded(ids.indexOf(id),e)});
})();
