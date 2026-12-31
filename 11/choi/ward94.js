// Quận 444 • Bậc nước. Building elevations, walking surfaces and lighting
// share the same oblique coordinate system. No gameplay object is moved.
(()=>{
 'use strict';
 const G=globalThis,P=G.Q90Block;
 if(!P||!G.Q4SG)return;
 const {canvas,mesh,glow,art,live,clad,pts}=P;
 const {min,max,sin,cos,ceil,round,floor:fl}=Math;
 const A=IX*IZOOM,B=IY*IZOOM,C=IZ*IZOOM;
 const src='assets/hien94.webp',sheet=()=>G.Q4SG.img(src);
 const active=()=>!!(live()&&art()&&Q4.R),special=()=>Q4.spec?.dem||ldContract?.song!=null;
 const row=()=>stage||['lo81','da88','ong','loc','bom','nap','xa'].includes(Q4.spec.theme)?1:
   Q4.zone===2||['cho81','lan88','cho','bat','kho'].includes(Q4.spec.theme)?2:0;
 const raised=()=>active()&&!!sheet()&&!special()&&!['mai81','bong88','phao81','kenh','ray','cont','cau'].includes(Q4.spec.theme);
 const ink='#090e16',edge='#975c38',brass='#d79759',pearl='#ffe9ab';
 function palette(){
  const id=Q4.spec.theme;
  if(id==='lo81')return ['#ff621d','#ffa451','#240f1d','#843820'];
  if(id==='da88')return ['#53ddff','#ffe37c','#071b32','#265580'];
  if(row()===1)return ['#25f4c3','#ab6aff','#071720','#17685e'];
  if(row()===2)return ['#ff7027','#ff304f','#1c0f23','#762f20'];
  if(id==='rap88')return ['#ffb343','#f4452d','#190e21','#733131'];
  if(G.Q4Street?.scene()===2)return ['#ffbc54','#70c9be','#1c1327','#a74f28'];
  return ['#ff982a','#55dfc7','#091721','#704027'];
 }
 const box=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const line=(g,x,y,u,v,c,n=1)=>{g.strokeStyle=c;g.lineWidth=n;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()};
 function shine(g,x,y,w,h,c,a){
  const op=g.globalCompositeOperation;g.globalCompositeOperation='lighter';
  glow(g,x,y,w,h,c,a);g.globalCompositeOperation=op;
 }
 function lamp(g,x,y,c,k=1){
  g.save();g.translate(x,y);g.scale(k,k);
  box(g,-6,-13,12,14,ink);box(g,-4.5,-12,9,11,c);
  box(g,-2.4,-11,5,9,'#ffface');
  for(const i of [-5,4])box(g,i,-12,1.4,12,'#332721');
  box(g,-7,-14,14,2,'#1e1b20');box(g,-6,-14,12,1,brass);
  pts(g,[[-8,-14],[0,-21],[8,-14]],ink);
  line(g,-7,-14,-1,-20,'#80523f',1);box(g,-1,-23,2,4,brass);
  box(g,-7,-1,14,2,'#282023');box(g,-6,-1,12,1,brass);
  shine(g,0,-7,72,62,c,.32);shine(g,0,-7,28,30,c,.66);shine(g,0,-7,11,11,c,.82);
  g.restore();
 }
 // Bundles of bougainvillea and ferns. Shadow side, dark core, then leaf tips.
 function planter(g,x,y,w,seed,cold){
  const green=cold?['#071a21','#0c3532','#175849','#3a8863','#88ab74']:['#0b191d','#183527','#334923','#647737','#98a548'];
  const petal=cold?['#6097b4','#9fa5ff','#c4d9dd']:['#9f1d49','#ea4c52','#f5b675'];
  for(let i=0;i<w*.66;i++){
   let a=x+hash(i,seed)*w,b=y-hash(seed,i)*14,h=9+hash(i,seed+8)*15;
   for(let j=0;j<4;j++){
    const dx=hash(i*4+j,seed+1)*18-9;
    line(g,a,b+4,a+dx,b-h*.64,green[j],2);
    box(g,fl(a+dx),fl(b-h*.64),3+hash(i,j)*4,3,green[min(4,j+1)]);
   }
   if(i%3===0){
    const p=a+hash(i,seed+4)*8;
    for(let j=0;j<12;j++)box(g,fl(p+hash(i,j)*10),fl(b-h+hash(j,i)*8),2.4,2.1,petal[j%3]);
   }
  }
 }
 function cord(g,a,b,sag,col,n){
  const [x,y]=a,[u,v]=b;
  for(let j=0;j<2;j++){
   g.strokeStyle=j?'#211916':'#070916';g.lineWidth=j?.85:2.4;
   g.beginPath();g.moveTo(x,y+j*4);g.quadraticCurveTo((x+u)/2,(v+y)/2+2*sag+j*12,u,v+j*4);g.stroke()
  }
  for(let i=1;i<n;i++){
   const f=i/n,h=y+f*(v-y)+4*sag*f*(1-f),p=x+f*(u-x),c=i%3?col:'#ff7539';
   box(g,p-1.3,h,2.7,6,ink);box(g,p-1.7,h+6,3.5,4.6,'#fff5cf');
   shine(g,p,h+7,19,21,c,.57);shine(g,p,h+7,5,6,c,.84)
  }
 }
 // No per-frame assembly. Centre the stairs over the light from these
 // particular windows. The piers, stair treads and pilasters use separate planes.
 function elevation(R){
  const W=R.x1-R.x0,slot=row(),[hot,fill,dark]=palette(),cold=slot===1;
  const Z=30,D=46,top=round(405+W*B*ID),left=211,w=ceil(A*W+419),h=top+81;
  const n=canvas(w,h),g=n.getContext('2d'),{v,block,panel}=mesh(g,[left,top]);
  g.save();g.beginPath();g.rect(left-24,0,W*A+48,h);g.clip();
  const vintage=clad(5,'#23152046','#070f2199'),stone=clad(6,'#24202a68','#080b15a4');
  const width=844,offset=[228,564,52,403][(Q4.idx+Q4.spec.theme.length)%4];
  const bottom=slot===1?832:slot===2?1249:414;
  const lightPoints=[[135,242,350,480,659,789,945,1123],[231,544,873,1105],[61,197,324,497,732,914,1079,1210]][slot];
  g.imageSmoothingEnabled=true;
  for(let i=-1;i<3;i++){
   const ax=-offset+width*i;
   if(ax>=W+184||ax+width< -190)continue;
   const z=Z+268;
   panel([ax,-D,z],[ax+width,-D,z],[ax,-D,Z],(c,w,h)=>{
    c.drawImage(sheet(),3,bottom-408,1248,408,-.6,0,w+1.2,h+.8);
    box(c,0,0,w,h,dark+'51');
    const t=c.createLinearGradient(0,0,0,h);t.addColorStop(0,dark+'91');t.addColorStop(.7,dark+'0e');t.addColorStop(1,'#0908164a');
    box(c,0,0,w,h,t)
   });
   for(const u of lightPoints){
    const xp=ax+u/1254*width, yp=slot===1?143:u<400&&slot===0?136:109;
    const [x,y]=v(xp,-D,yp+Z);
    shine(g,x,y,76,128,hot,cold?.12:.26);
    shine(g,x,y+44,39,55,hot,cold?.19:.25);
   }
   block(ax-8,-D-4,Z,15,16,333,ink,vintage,'#4e3328');
   for(let j of [3,17,113,158,164,289])block(ax-11,-D-4,Z+j,21,19,5,ink,'#5a443b','#9b7953');
  }
  block(-15,-D,0,W+30,D-13,Z,ink,stone,stone);
  // Split the parapet at irregular intervals and lead up to each open shop.
  let cuts=[];
  const seed=(Q4.idx+Q4.spec.theme.length)*17;
  for(let x=93+hash(seed,2)*109,j=0;x<W-50;x+=268+hash(j++,seed+9)*109){
   cuts.push([round(x),round(88+38*hash(seed,j+7))]);
  }
  let begin=-15;
  for(const [x,a] of [...cuts,[W+14,0]]){
   const u=begin,len=x-a*.5-9-u;
   if(len>1){
    block(u,-24,0,len,23,Z+4,ink,stone,'#534539');
    for(let j=0;j<4;j++){
     const y=[2,9,Z-6,Z][j];
     block(u-1,-25,y,len+2,26,3,ink,j%2?'#292127':'#533c2d',j%2?'#574638':'#524540')
    }
    for(let i=12;i<len;i+=20){
     block(u+i,-14,Z+4,4.5,5,17,ink,'#4f3f37','#aa7747');
     block(u+i-1,-15,Z+7,6,7,3,ink,'#684d39',edge);
    }
    block(u,-16,Z+21,len,8,4,ink,'#513e32','#846550');
    panel([u,1,Z-3],[u+len,1,Z-3],[u,1,8],(p,w,h)=>{
     p.drawImage(P.tile(6),12,27,238,39,0,0,w,h);
     box(p,0,0,w,3,'#0b091699');box(p,0,h-2,w,1,'#cbad737a');
     for(let j=15;j<w-7;j+=30){box(p,j,0,4,h,'#171621');box(p,j,3,1,h-7,'#907450')}
    });
    if(!cold||hash(seed,u)>.8){
     const [px,py]=v(u+18,-3,Z+5);
     g.save();g.translate(px,py);g.transform(A,-B*ID,0,1,0,0);
     planter(g,0,0,min(94,len-29),jitter(u),cold);g.restore()
    }
   }
   if(!a)break;
   // Worn riser lips and individual tiles, deliberately staggered joints.
   for(let j=0;j<6;j++){
    const y=-42+j*7,z=Z-j*5;
    block(x-a/2,y,z-5,a,7,5,ink,j%2?'#382d29':'#443832',stone);
    block(x-a/2,y+5,z-1,a,2,1,ink,'#9d7652','#bda078');
    for(let i=j%2?12:26;i<a;i+=28)block(x-a/2+i,y,z,1,6,.3,ink,ink,'#1b1922');
   }
   for(const dir of [-1,1]){
    const xx=x+a*.5*dir+(dir<0?-12:0);
    block(xx,-26,0,12,23,50,ink,vintage,brass);
    for(let j of [1,8,32,42,49])block(xx-2,-26,j,16,26,4,ink,j===49?edge:'#48312a','#685147');
    const [u,b]=v(xx+6,-12,53);
    lamp(g,u,b,dir===-1?hot:cold?fill:hot,1.22);
    shine(g,u,b+27,72,48,dir===-1?hot:cold?fill:hot,.25);
   }
   begin=x+a*.5+12;
  }
  for(let i=-76,j=0;i<W+100;i+=317,j++){
   const h=126+round(hash(j,24)*35);
   if(!cold&&hash(j,seed)<.58){
    const [x,y]=v(i,-16,Z+2);
    G.Q90Tree?.paint(g,x,y,106+hash(i,8)*102,j%3===0?1:0)
   }
   if(!cold&&j%2)cord(g,v(i-317,-29,h+20),v(i,-29,h+34),37,'#ffb441',11);
  }
  g.restore();
  return {n,top,left,w,h,cuts};
 }
 const jitter=x=>fl(x*27+115);
 let rear,room;
 function street(){
  if(!active())return;
  const R=Q4.R;
  if(raised()){
   if(room!==R||!rear){G.Q37Nha?.(rear?.n);rear=elevation(R);room=R}
   const [u,v]=pr(R.x0,R.y0),{n,left,top,w,h}=rear;
   if(v>-32){
    ctx.save();ctx.imageSmoothingEnabled=true;
    ctx.drawImage(n,round(u-left),round(v-top),w,h);ctx.restore()
   }
  }
 }
 let sidewall;
 function abutment(){
  if(!active())return false;
  const R=Q4.R,[x,y]=pr(R.x1,R.y0),h=R.y1-R.y0,door=EXIT.y-R.y0;
  if(x>VW+35)return true;
  // All spans share a single stationary plane, including the pilaster glints.
  const ox=80,oy=115;
  if(sidewall?.room===R&&sidewall.door===door){
   const {n}=sidewall;
   ctx.drawImage(n,round(x-ox),round(y-oy));return true
  }
  const n=canvas(ox+ceil(B*h)+99,oy+ceil(h*A*ID)+56),g=n.getContext('2d');
  const [c,a]=palette(),{block,v}=mesh(g,[ox,oy]);
  for(let dir of [-1,1]){
   const start=dir===1?door+49:0,len=dir===1?h-start:door-49;
   if(len<=0)continue;
   block(-1,start,-36,18,len,49,'#1d1f25',ink,'#6a5747');
   for(let i=0;i<len;i+=53){
    let b=min(53,len-i);
    block(2,start+i,14,3.5,b,3,'#766357','#271c19',brass);
    block(2,start+i,26,4,b,3,ink,edge,'#ab8659');
    block(0,start+i,13,9,6,24,'#31262a',ink,'#946646');
    if(i===0||i===159)lamp(g,...v(4,start+i,37),dir===1?c:a,.95)
   }
  }
  sidewall={n,room:R,door};ctx.drawImage(n,round(x-ox),round(y-oy));return true
 }
 // Temper the ambient wash; stone speculars, shafts of light and shadows
 // must be projected into the same ground plate before the combat indicators.
 function floor(g,R,at){
  if(!active())return;
  const W=R.x1-R.x0,H=R.y1-R.y0,[hot,fill,dark]=palette();
  const cold=row()===1,day=G.Q4Street.scene()===2;
  const aim=day?.97:.56;
  g.save();g.transform(A,-B*ID,B,A*ID,...at(0,0));
  g.beginPath();g.rect(0,0,W,H);g.clip();
  const lane=g.createLinearGradient(0,0,0,H);
  for(const [t,a] of [[0,'99'],[.17,'40'],[.48,'16'],[.73,'33'],[1,'78']])lane.addColorStop(t,dark+a);
  box(g,0,0,W,H,lane);
  G.Q95Ben?.relief(g,W,H,hot,fill,cold);
  // Where the warm windows meet the water. Light grazes just the stone lips.
  function spill(x,y,w,h,c,k){
   shine(g,x,y,w,h,c,.14*k);shine(g,x,y,w*.45,h*.68,c,.11*k);
   for(let j=0;j<18;j++){
    const f=hash(j,fl(x)),u=x+(hash(j,fl(y))-.5)*w*.47-f*3;
    g.globalAlpha=(1-f)*.18*k;
    box(g,u,y+h*f*.76,1+hash(j,57)*5,.8,j%5?c:'#ffedc6')
   }
   g.globalAlpha=1
  }
  if(!special()){
   const seed=(Q4.idx+Q4.spec.theme.length)*17;
   for(let x=93+hash(seed,2)*109,j=0;x<W-50;x+=268+hash(j++,seed+9)*109){
    const w=round(88+38*hash(seed,j+7));
    // Retain windows in the facade; do not project unrelated light across the deck.
   }
  }
  // Scattered brick edges and larger, directional casts make disconnected
  // buildings sit on the paving. No random numbers from the encounter.
  for(const b of buildings){
   if(b.lw||b.sgActor||!b.h||b.kind.startsWith('wall'))continue;
   const lamp=b.kind==='lamp',x=b.x-R.x0,y=b.y-R.y0+(lamp?0:b.d),w=b.w,h=G.Q4KHOI?.visualHeight(b)||b.h;
   if(lamp){
    spill(x+12,y+4,44,41,hot,.62);
    glow(g,x,y,26,23,'#010211',.96);
    box(g,x-8,y-8,16,17,ink);box(g,x-7,y-7,14,13,'#6c574b');box(g,x-6,y-7,12,10,'#282328');
    for(const a of [-6,5])box(g,x+a,y+3,2,2,brass);
    line(g,x,y,x-51,y+98,'#0710208c',4);line(g,x-51,y+98,x-30,y+98,'#05081973',5);
    continue
   }
   if(b.solid===false)continue;
   const dy=min(167,h*.92),dx=(x>W*.7?1:-1)*dy*aim;
   pts(g,[[x,y],[x+w,y],[x+w+dx,y+dy*.8],[x+w*.72+dx,y+dy],[x+dx,y+dy*.88],[x+min(0,dx),y-b.d+dy*.88]],'#04071650');
   glow(g,x+w*.5,y,w*.77+16,min(28,b.d+8),'#010313',.83);
   if(h<51||b.cover)continue;
   const light=b.kind==='radio'||b.kind==='pump'?fill:hot;
   spill(x+w*.43,y+4,w*.42,42,light,.54);
   for(let j=0;j<53;j++){
    const a=j%2?x:x+w,px=a+(hash(j,44)-.5)*36,py=y+hash(j,56)*27;
    box(g,px,py,1+hash(j,3)*4,j%2?3:1.6,[dark+'b0','#d6815277','#cfb57859','#0a0b179f'][j%4])
   }
  }
  for(let x=52,j=0;x<W;x+=256,j++){
   spill(x,H-2,38,19,j%2?hot:cold?fill:hot,.45);
   glow(g,x,H,14,9,'#070916',.78)
  }
  // The guardrail and the plane trees break up the wash at the near bank.
  for(let x=0;x<W;x+=62)line(g,x,H-1,x+11,H-47,'#04081867',4);
  for(let y of [H-18,H-32])line(g,0,y,W,y,'#0208175f',3);
  for(let i=-1;i<5;i++){
   const X=27+i*271,Y=H-9;
   glow(g,X,Y,120,134,'#020415',.51);
   for(let j=0;j<114;j++){
    const f=hash(j,i),x=X+sin(j*9)*82*f,y=Y-146*hash(33*j+i,17);
    if(j%5===0)line(g,X,Y,x,y,'#00081924',1.5);
    for(let a=0;a<4;a++)box(g,x+hash(j,a)*18,y+hash(i+j,a)*13,4+hash(j,a)*9,7,'#020b163f')
   }
  }
  g.restore()
 }
 const frames=new WeakMap();
 function foundation(b){
  if(!active()||!b.kind||b.lw||b.sgActor||b.solid===false||b.cover||b.h<46||b.w<65||b.d<48||b.kind==='sg')return;
  const [u,v]=pr(b.x,b.y+b.d);
  let frame=frames.get(b);
  if(!frame){
   const w=b.w,d=b.d,top=ceil(w*B*ID+d*A*ID+91),left=ceil(B*d)+38;
   const n=canvas(w*A+left+55,top+38),g=n.getContext('2d'),{block,v:pt,panel}=mesh(g,[left,top]);
   const [hot,fill]=palette(),cold=row()===1;
   const stone=clad(6,'#1716224e','#080a15c9');
   block(-5,-d-3,-1,4,d+10,3,ink,stone,stone);
   block(-4,-2,-1,w+8,10,3,ink,stone,stone);
   block(-2,-4,1,w+4,9,5,ink,'#2a2120','#836247');
   for(let i=0;i<w;i+=24)block(i,5,0,min(w-i,23),6,2,ink,'#231c1d',i%3?'#5c4b3f':'#73564a');
   for(const x of [-4,w-11]){
    block(x,-3,2,14,12,10,ink,stone,'#5c5141');
    block(x-1,-3,12,16,13,2,ink,'#765340','#b88752');
    if(cold){
     block(x+2,0,14,9,6,9,ink,'#1a1824','#6e6450');
     const p=pt(x+6,7,20);box(g,p[0]-3,p[1],6,2,fill);shine(g,...p,22,25,fill,.47)
    }else{
     const [a,c]=pt(x,3,13);planter(g,a-2,c+1,15,fl(x+b.x),false)
    }
   }
   // An iron water pipe under the eaves gives the flat return wall a readable edge.
   const height=min(87,b.h*.7);
   block(-3,-d*.48,1,4,4,height,'#141521','#594333','#ba8955');
   for(let i=6;i<height;i+=24)block(-4,-d*.48-1,i,6,6,2,ink,'#7a5d46',brass);
   for(let j=0;j<10;j++){
    const [x,y]=pt(w*hash(j,b.x),10+hash(j,3)*12,0);
    box(g,x,y,2,2,j%2?'#b5773166':'#df65406b')
   }
   frame={n,left,top};frames.set(b,frame)
  }
  ctx.drawImage(frame.n,round(u-frame.left),round(v-frame.top))
 }
 // A nearby row of mooring lights and foliage, defocused in its own plane.
 // Clip it against the canal so a target or pickup is never obscured.
 let close=null,closeRoom;
 function quay(R){
  const [hot,fill]=palette(),W=R.x1-R.x0,ww=ceil(W*A+590),hh=ceil(W*B*ID+200),ox=267,oy=ceil(W*B*ID+46);
  const n=canvas(ww,hh),g=n.getContext('2d'),{v,block}=mesh(g,[ox,oy]);
  const col=row()===1?fill:hot;
  const start=Q4.spec.theme.length%2?29:101;
  for(let i=start-283,j=0;i<W+248;i+=283,j++){
   const x=i,y=139,z=62+(j%3)*13;
   const p=v(x,y,z);
   block(x-4,y-11,-30,13,14,z+32,ink,'#251e21','#92664e');
   for(const s of [z-11,z-17,z-38])block(x-7,y-12,s,19,16,4,ink,'#533927','#745036');
   if(j){
    const [a,b]=v(x-283,y,62+((j-1)%3)*13-14);
    cord(g,[a,b],v(x,y,z-14),24,col,8);
   }
   lamp(g,...p,col,1.34);
   if(!stage&&j%3!==2)G.Q90Tree?.paint(g,p[0]-64,p[1]+130,126,j%2)
  }
  const blur=canvas(ww*.36,hh*.36);
  blur.getContext('2d').drawImage(n,0,0,blur.width,blur.height);G.Q37Nha?.(n);
  return {blur,ww,hh,ox,oy}
 }
 function near(){
  if(!active()||['mai81','lo81'].includes(Q4.spec.theme))return;
  const R=Q4.R,[x,y]=pr(R.x0,R.y1,-24);
  if(y-(R.x1-R.x0)*B*ID>VH+48)return;
  if(!close||closeRoom!==R){G.Q37Nha?.(close?.blur);close=quay(R);closeRoom=R}
  const {blur,ww,hh,ox,oy}=close;
  ctx.save();ctx.imageSmoothingEnabled=true;
  // On a tall screen the soft foreground occupies much more of the view.
  if(VH>VW){
   const a=pr(R.x0,R.y1),b=pr(R.x1,R.y1),m=(b[1]-a[1])/(b[0]-a[0]);
   ctx.beginPath();ctx.moveTo(-4,a[1]+m*(-4-a[0])+5);ctx.lineTo(VW+4,a[1]+m*(VW+4-a[0])+5);ctx.lineTo(VW+4,VH+4);ctx.lineTo(-4,VH+4);ctx.closePath();ctx.clip()
  }
  ctx.globalAlpha*=VH>VW?.26:.82;ctx.drawImage(blur,round(x-ox),round(y-oy+32),ww,hh);ctx.restore();
 }
 // One tiny threshold pyramid. Raising the downsampled light to the fourth
 // power suppresses the asphalt; the sprite itself is never downsampled.
 let bloom,small,ready=0;
 function meter(sample,weight){
  if(!active()||mode!=='play'||G.Q4J?.state?.reduce)return;
  const w=ceil(VW/9),h=ceil(VH/9);
  if(bloom?.width!==w||bloom?.height!==h){
   bloom=canvas(w,h);small=canvas(w*.36,h*.36)
  }
  const a=bloom.getContext('2d'),b=small.getContext('2d');
  a.globalCompositeOperation='copy';a.imageSmoothingEnabled=true;
  a.drawImage(sample,0,0,w,h);
  a.globalCompositeOperation='multiply';a.drawImage(bloom,0,0);a.drawImage(bloom,0,0);
  b.globalCompositeOperation='copy';b.drawImage(bloom,0,0,small.width,small.height);
  a.globalCompositeOperation='lighter';a.globalAlpha=.83;
  a.drawImage(small,0,0,w,h);a.globalAlpha=1;
  ready=weight;
 }
 function grade(){
  if(!ready)return;
  ctx.save();ctx.imageSmoothingEnabled=true;
  ctx.globalCompositeOperation='lighter';ctx.globalAlpha*=.34*ready;ready=0;
  ctx.drawImage(bloom,0,0,VW,VH);ctx.restore()
 }
 G.Q94Ward=Object.freeze({raised,street,floor,foundation,abutment,near,meter,grade});
 sheet();
})();
